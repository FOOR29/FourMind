import { FREE_MODELS, MESSAGES_PER_MODEL, type FreeModel } from "./config/models";

/**
 * Devuelve el orden en que se intentarán los modelos para un turno.
 *
 * El primer modelo es el que toca según la rotación (cambia cada
 * MESSAGES_PER_MODEL mensajes del usuario). Los demás son los fallbacks,
 * en orden circular y sin repetir ninguno.
 *
 * Se calcula a partir del número de mensajes de la conversación, no de un
 * contador global: así cada usuario tiene su propia rotación y funciona
 * igual en serverless (Vercel), donde la memoria del servidor no persiste.
 */
export function getModelOrder(userMessageCount: number): FreeModel[] {
  const turn = Math.max(userMessageCount - 1, 0);
  const start = Math.floor(turn / MESSAGES_PER_MODEL) % FREE_MODELS.length;

  return FREE_MODELS.map((_, i) => FREE_MODELS[(start + i) % FREE_MODELS.length]);
}
