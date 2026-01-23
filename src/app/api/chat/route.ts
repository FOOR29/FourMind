import { NextRequest, NextResponse } from 'next/server';
import { getCurrentModel, getNextModels, getModelDisplayName } from '@/src/lib/modelRotation';
import { formatMessagesForOpenRouter, COSTENO_SYSTEM_PROMPT } from '@/src/lib/chatMemory';

/**
 * Llama a OpenRouter con un modelo específico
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
        'X-Title': 'FourMind ChatBot'
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        max_tokens: 400,
        temperature: 0.7
      })
    }
  );

  return response;
}

/**
 * Valida que la respuesta tenga contenido REAL
 */
function validateResponse(content: any): boolean {
  return typeof content === 'string' && content.trim().length > 0;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = body.messages || [];

    console.log('Mensajes recibidos:', messages.length);

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: 'No hay mensajes' },
        { status: 400 }
      );
    }

    // ==== VERIFICAR API KEY =====
    const openRouterKey = process.env.OPENROUTER_API_KEY;

    if (!openRouterKey) {
      console.error('No hay API key de OpenRouter');
      return NextResponse.json(
        { error: 'No API key configured' },
        { status: 500 }
      );
    }

    // ===== FORMATEAR MENSAJES =====
    const formattedMessages = formatMessagesForOpenRouter(
      messages,
      COSTENO_SYSTEM_PROMPT
    );

    console.log('Mensajes formateados:', formattedMessages.length);

    let aiResponse: string | null = null;
    let successModel = '';

    // ===== ESTRATEGIA DE FALLBACK CIRCULAR INTELIGENTE =====

    // Modelo rotado actual
    const currentModel = getCurrentModel();
    const currentModelName = getModelDisplayName(currentModel);

    console.log(`Intento 1 - Modelo rotado: ${currentModelName}`);

    try {
      const response = await callOpenRouter(currentModel, formattedMessages, openRouterKey);

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;

        if (validateResponse(content)) {
          aiResponse = content;
          successModel = currentModelName;
          console.log(`✅ Éxito con modelo rotado: ${currentModelName}`);
        } else {
          console.log(`⚠️ Modelo rotado retornó respuesta vacía`);
        }
      } else {
        console.log(`⚠️ Modelo rotado falló (${response.status})`);
      }
    } catch (error) {
      console.log('⚠️ Error en modelo rotado:', error);
    }

    // Siguientes modelos en orden circular
    if (!aiResponse) {
      const nextModels = getNextModels(3); // Máximo 3 fallbacks

      for (let i = 0; i < nextModels.length; i++) {
        const fallbackModel = nextModels[i];
        const fallbackName = getModelDisplayName(fallbackModel);
        const attemptNumber = i + 2; // Empieza en 2 porque 1 fue el modelo rotado

        console.log(`🔄 Intento ${attemptNumber} - Siguiente en lista: ${fallbackName}`);

        try {
          const response = await callOpenRouter(fallbackModel, formattedMessages, openRouterKey);

          if (response.ok) {
            const data = await response.json();
            const content = data.choices?.[0]?.message?.content;

            if (validateResponse(content)) {
              aiResponse = content;
              successModel = `${fallbackName} (Fallback ${i + 1})`;
              console.log(`✅ Éxito con fallback ${i + 1}: ${fallbackName}`);
              break;
            } else {
              console.log(`⚠️ Fallback ${i + 1} retornó respuesta vacía`);
            }
          } else {
            console.log(`⚠️ Fallback ${i + 1} falló (${response.status})`);
          }
        } catch (error) {
          console.log(`⚠️ Error en fallback ${i + 1}:`, error);
        }
      }
    }

    // =====  SI TODO FALLÓ (intentó 4 modelos) =====
    if (!aiResponse) {
      console.error('❌ Todos los modelos fallaron (4 intentos)');
      return NextResponse.json({
        text: 'Ombe mijo, una disculpa pero las IAs están saturadas ahorita. Dale un ratico y vuelve a intentar, va pa esa'
      });
    }

    // =====  RESPUESTA EXITOSA =====
    console.log(`🎯 Respuesta final de: ${successModel}`);

    return NextResponse.json({
      text: aiResponse
    });

  } catch (error) {
    console.error('❌ Error general:', error);

    return NextResponse.json({
      text: 'Eche, algo salió mal por acá. Intenta de nuevo, ¿dale?'
    });
  }
}
