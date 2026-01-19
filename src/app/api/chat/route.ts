// app/api/chat/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getCurrentModel, getModelDisplayName, getFallbackModel } from '@/src/lib/modelRotation';
import { formatMessagesForOpenRouter, COSTENO_SYSTEM_PROMPT } from '@/src/lib/chatMemory';

/**
 * FUNCIÓN AUXILIAR: Llama a OpenRouter con un modelo específico
 * 
 * VENTAJA DE TENER ESTO SEPARADO:
 * - Podemos reutilizar este código para el intento principal Y el fallback
 * - Evitamos duplicar código
 * - Más fácil de mantener y debuggear
 * 
 * @param model - El modelo de IA a usar (ej: "meta-llama/llama-3.3-70b-instruct:free")
 * @param messages - El historial de mensajes formateado
 * @param apiKey - Tu API Key de OpenRouter
 * @returns Response de la API de OpenRouter
 */
async function callOpenRouter(
  model: string,
  messages: any[],
  apiKey: string
) {
  const response = await fetch(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'ChatBot Costeño'
      },
      body: JSON.stringify({
        model: model,           // Modelo que queremos usar
        messages: messages,     // Historial completo de conversación
        max_tokens: 500,        // Máximo de palabras a generar
        temperature: 0.7        // Creatividad (0=robótico, 1=creativo)
      })
    }
  );

  return response;
}

/**
 * ENDPOINT PRINCIPAL DEL CHAT
 * 
 * Esta función se ejecuta cada vez que el usuario envía un mensaje
 * Es el "cerebro" que:
 * 1. Recibe el mensaje del usuario
 * 2. Elige qué IA usar (rotación)
 * 3. Llama a OpenRouter
 * 4. Si falla, intenta con un modelo de backup
 * 5. Devuelve la respuesta al frontend
 */
export async function POST(req: NextRequest) {
  try {
    // ===== 1. RECIBIR MENSAJES DEL FRONTEND =====
    const body = await req.json();
    const messages = body.messages || [];

    console.log('📨 Mensajes recibidos:', messages.length);

    // Validar que vengan mensajes
    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: 'No hay mensajes' },
        { status: 400 }
      );
    }

    // ===== 2. VERIFICAR API KEY =====
    // La API Key debe estar en .env.local
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      console.error('❌ API Key no encontrada en .env.local');
      return NextResponse.json(
        { error: 'API Key no configurada' },
        { status: 500 }
      );
    }

    console.log('🔑 API Key encontrada:', apiKey.substring(0, 10) + '...');

    // ===== 3. FORMATEAR MENSAJES CON MEMORIA =====
    // Incluye TODO el historial + el system prompt costeño
    // Así cada IA conoce toda la conversación anterior
    const formattedMessages = formatMessagesForOpenRouter(
      messages,
      COSTENO_SYSTEM_PROMPT
    );

    console.log('📝 Mensajes formateados:', formattedMessages.length);

    // ===== 4. ELEGIR MODELO (ROTACIÓN AUTOMÁTICA) =====
    let currentModel = getCurrentModel();
    let modelName = getModelDisplayName(currentModel);
    let usedFallback = false; // Bandera para saber si usamos backup

    console.log(`🤖 Intentando con: ${modelName} (${currentModel})`);

    // ===== 5. PRIMER INTENTO: Modelo según rotación =====
    let response = await callOpenRouter(currentModel, formattedMessages, apiKey);

    console.log('📡 Status del modelo principal:', response.status);

    // ===== 6. SI FALLA, INTENTAR CON FALLBACK =====
    // Códigos de error comunes:
    // 429 = Rate limit (demasiados usuarios usando el modelo)
    // 503 = Servicio temporalmente no disponible
    // 500 = Error interno del proveedor
    if (response.status === 429 || response.status === 503 || response.status >= 500) {
      console.log('⚠️ Modelo principal falló, intentando con backup...');

      // Obtener modelo de fallback
      const fallbackModel = getFallbackModel();
      modelName = getModelDisplayName(fallbackModel);
      usedFallback = true;

      // SEGUNDO INTENTO: Modelo de backup
      response = await callOpenRouter(fallbackModel, formattedMessages, apiKey);

      console.log('📡 Status del modelo de backup:', response.status);
    }

    // ===== 7. VERIFICAR SI FALLÓ COMPLETAMENTE =====
    // Si incluso el backup falla, mostramos mensaje amigable al usuario
    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Error final de OpenRouter:', errorData);

      // En lugar de mostrar error técnico, mostramos mensaje costeño amigable
      return NextResponse.json({
        text: 'Ombe parcero, disculpa pero las IAs están full ocupadas ahorita. Dale un ratico y vuelve a intentar, ¿sí? 😅'
      });
    }

    // ===== 8. EXTRAER RESPUESTA DE LA IA =====
    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content;

    if (!aiResponse) {
      console.error('❌ No hay respuesta del modelo');
      return NextResponse.json({
        text: 'Ombe, no pude generar una respuesta. Intenta de nuevo, porfa.'
      });
    }

    // ===== 9. LOG DE ÉXITO =====
    if (usedFallback) {
      console.log('✅ Respuesta exitosa usando BACKUP');
    } else {
      console.log('✅ Respuesta exitosa del modelo principal');
    }

    // ===== 10. ENVIAR RESPUESTA AL FRONTEND =====
    // Formato que DeepChat entiende
    return NextResponse.json({
      text: aiResponse
    });

  } catch (error) {
    // ===== MANEJO DE ERRORES GENERALES =====
    // Esto atrapa cualquier error inesperado (red, sintaxis, etc.)
    console.error('❌ Error general:', error);

    // Mensaje de error amigable
    return NextResponse.json({
      text: 'Eche, algo salió mal por acá. Intenta de nuevo más tarde, ¿dale?'
    });
  }
}
