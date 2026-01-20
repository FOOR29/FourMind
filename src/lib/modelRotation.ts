// lib/modelRotation.ts

// ===== MODELOS GRATIS VERIFICADOS =====
export const FREE_MODELS = [
    "mistralai/devstral-2512:free",                // Modelo 1: Devstral (código)
    "xiaomi/mimo-v2-flash:free",                   // Modelo 2: Xiaomi Mimo
    "tngtech/deepseek-r1t2-chimera:free",          // Modelo 3: DeepSeek Chimera
    "allenai/molmo-2-8b:free",                     // Modelo 4: Molmo (visión) ✅ NUEVO
    "qwen/qwen3-coder:free"                        // Modelo 5: Qwen3
] as const;

// ===== CONTADOR DE MENSAJES =====
let messageCount = 0;

/**
 * Obtiene el modelo actual basado en rotación cada 2 mensajes
 */
export function getCurrentModel(): string {
    messageCount++;
    const modelIndex = Math.floor((messageCount - 1) / 2) % FREE_MODELS.length;
    const currentModel = FREE_MODELS[modelIndex];
    
    console.log(`📨 Mensaje #${messageCount} → Modelo rotado: ${currentModel}`);
    
    return currentModel;
}

/**
 * Obtiene el índice actual del modelo en rotación
 */
export function getCurrentModelIndex(): number {
    return Math.floor((messageCount - 1) / 2) % FREE_MODELS.length;
}

/**
 * Obtiene los próximos N modelos para intentar como fallback (circular)
 */
export function getNextModels(maxAttempts: number = 3): string[] {
    const currentIndex = getCurrentModelIndex();
    const nextModels: string[] = [];
    
    for (let i = 1; i <= maxAttempts; i++) {
        const nextIndex = (currentIndex + i) % FREE_MODELS.length;
        nextModels.push(FREE_MODELS[nextIndex]);
    }
    
    console.log(`🔄 Fallbacks circulares desde índice ${currentIndex}:`, nextModels);
    
    return nextModels;
}

/**
 * Nombres amigables para mostrar al usuario
 */
export function getModelDisplayName(model: string): string {
    if (model.includes('devstral')) return '💻 Devstral';
    if (model.includes('mimo')) return '📱 Xiaomi Mimo';
    if (model.includes('deepseek')) return '🔍 DeepSeek Chimera';
    if (model.includes('molmo')) return '👁️ Molmo Vision';
    if (model.includes('Qwen3')) return '👑 Qwen';
    return '🤖 IA';
}

/**
 * Resetea el contador de mensajes
 */
export function resetCounter() {
    messageCount = 0;
    console.log('🔄 Contador reseteado');
}
