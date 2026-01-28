import { FREE_MODELS } from "./config/models";

let messageCount = 0;

// Obtiene el modelo actual basado en rotación cada 2 mensajes
export function getCurrentModel(): string {
    messageCount++;
    const modelIndex = Math.floor((messageCount - 1) / 2) % FREE_MODELS.length;
    const currentModel = FREE_MODELS[modelIndex];
    console.log(`📨 Mensaje #${messageCount} → Modelo rotado: ${currentModel}`);
    return currentModel;
}

// Obtiene el índice actual del modelo en rotación
export function getCurrentModelIndex(): number {
    return Math.floor((messageCount - 1) / 2) % FREE_MODELS.length;
}

// Obtiene los próximos N modelos para intentar como fallback (circular)
export function getNextModels(maxAttempts: number = 2): string[] {
    const currentIndex = getCurrentModelIndex();
    const nextModels: string[] = [];

    for (let i = 1; i <= maxAttempts; i++) {
        const nextIndex = (currentIndex + i) % FREE_MODELS.length;
        nextModels.push(FREE_MODELS[nextIndex]);
    }


    console.log(`🔄 Fallbacks circulares desde índice ${currentIndex}:`, nextModels);
    return nextModels;
}


// Nombres amigables para mostrar al usuario
export function getModelDisplayName(model: string): string {
    if (model.includes("arcee-ai/trinity-large-preview:free")) return "🧠 Trinity Large";
    if (model.includes("arcee-ai/trinity-mini:free")) return "💻 Trinity MIni";
    if (model.includes("nvidia/nemotron-nano-12b-v2-vl:free")) return "📱 NVIDIA";
    return "🤖 IA";
}

// Resetea el contador de mensajes
export function resetCounter() {
    messageCount = 0;
    console.log("🔄 Contador reseteado");
}
