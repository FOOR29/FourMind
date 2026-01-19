// lib/modelRotation.ts

// ===== MODELOS GRATIS =====
// Estos 5 modelos son completamente GRATIS en OpenRouter
// Agregar :free al final para usar la versión gratuita
export const FREE_MODELS = [
    "meta-llama/llama-3.3-70b-instruct:free",      // Modelo 1: Llama (conversación)
    "google/gemini-2.0-flash-exp:free",            // Modelo 2: Gemini (rápido)
    "tngtech/deepseek-r1t2-chimera:free",          // Modelo 3: DeepSeek (razonamiento)
    "mistralai/devstral-2512:free",                // Modelo 4: Devstral (código)
    "xiaomi/mimo-v2-flash:free"                    // Modelo 5: Xiaomi Mimo (nuevo)
] as const;

// ===== MODELO DE BACKUP =====
// Si un modelo falla (error 429), intentamos con este
// Llama 3.2 es pequeño pero MUY estable y casi nunca falla
export const FALLBACK_MODEL = "meta-llama/llama-3.2-3b-instruct:free";

// ===== CONTADOR DE MENSAJES =====
// Variable que cuenta cuántos mensajes se han enviado
// Se resetea cada vez que recargues la página
let messageCount = 0;

/**
 * Obtiene el modelo actual basado en rotación cada 2 mensajes
 * 
 * CÓMO FUNCIONA:
 * - Mensaje 1-2: Usa Llama 3.3 (modelo 0)
 * - Mensaje 3-4: Usa Gemini (modelo 1)
 * - Mensaje 5-6: Usa DeepSeek (modelo 2)
 * - Mensaje 7-8: Usa Devstral (modelo 3)
 * - Mensaje 9-10: Usa Xiaomi Mimo (modelo 4)
 * - Mensaje 11-12: Vuelve a Llama 3.3 (modelo 0) ♻️
 * 
 * EJEMPLO:
 * messageCount = 1 → modelIndex = 0 → Llama
 * messageCount = 2 → modelIndex = 0 → Llama
 * messageCount = 3 → modelIndex = 1 → Gemini
 * messageCount = 4 → modelIndex = 1 → Gemini
 * etc...
 */
export function getCurrentModel(): string {
    // Incrementar contador cada vez que se envía un mensaje
    messageCount++;

    // Calcular qué modelo usar
    // Math.floor((messageCount - 1) / 2) divide los mensajes en pares
    // % FREE_MODELS.length hace que vuelva al inicio cuando llega al final
    const modelIndex = Math.floor((messageCount - 1) / 2) % FREE_MODELS.length;

    const currentModel = FREE_MODELS[modelIndex];

    // Para debugging - ver en consola del servidor
    console.log(`Mensaje #${messageCount} → Usando: ${currentModel}`);

    return currentModel;
}

/**
 * Obtiene un modelo de fallback (backup) cuando el principal falla
 * 
 * CUÁNDO SE USA:
 * - Si un modelo da error 429 (rate limit - demasiados usuarios)
 * - Si un modelo da error 503 (servicio temporalmente no disponible)
 * - Si hay cualquier otro error de disponibilidad
 * 
 * POR QUÉ LLAMA 3.2:
 * - Es pequeño (3B parámetros) pero funcional
 * - Tiene menos tráfico que los modelos grandes
 * - Casi NUNCA da error 429
 * - Responde rápido
 */
export function getFallbackModel(): string {
    console.log(`⚠️ Modelo principal falló, usando backup: ${FALLBACK_MODEL}`);
    return FALLBACK_MODEL;
}

/**
 * Obtiene el nombre amigable del modelo para mostrar al usuario
 * 
 * PARA QUÉ SIRVE:
 * En lugar de mostrar "meta-llama/llama-3.3-70b-instruct:free"
 * Mostramos "🦙 Llama 3.3" que es más bonito y entendible
 */
export function getModelDisplayName(model: string): string {
    if (model.includes('llama-3.3')) return '🦙 Llama 3.3';
    if (model.includes('llama-3.2')) return '🦙 Llama 3.2 (Backup)';
    if (model.includes('gemini')) return '💎 Gemini Flash';
    if (model.includes('deepseek')) return '🔍 DeepSeek Chimera';
    if (model.includes('devstral')) return '💻 Devstral';
    if (model.includes('mimo')) return '📱 Xiaomi Mimo';
    if (model.includes('mistral-7b')) return '🌬️ Mistral 7B';
    return '🤖 IA';
}

/**
 * Resetea el contador de mensajes
 * 
 * ÚTIL PARA:
 * - Testing
 * - Comenzar una nueva sesión
 * - Reiniciar la rotación desde el principio
 */
export function resetCounter() {
    messageCount = 0;
    console.log('🔄 Contador reseteado');
}
