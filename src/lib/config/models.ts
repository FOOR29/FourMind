/**
 * Modelos gratuitos de OpenRouter usados en la rotación.
 * Para cambiar de modelos, edita solo esta lista: la rotación,
 * los fallbacks y la interfaz se actualizan solos.
 * Modelos disponibles: https://openrouter.ai/models?q=free
 */
export const FREE_MODELS = [
  { id: "arcee-ai/trinity-large-preview:free", name: "Trinity Large" },
  { id: "arcee-ai/trinity-mini:free", name: "Trinity Mini" },
  { id: "nvidia/nemotron-nano-12b-v2-vl:free", name: "NVIDIA Nemotron Nano" },
] as const;

export type FreeModel = (typeof FREE_MODELS)[number];

/** Cuántos mensajes del usuario responde cada modelo antes de rotar. */
export const MESSAGES_PER_MODEL = 2;
