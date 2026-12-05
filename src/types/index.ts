/** Mensaje en el formato que espera OpenRouter. */
export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

/** Mensaje tal como lo envía DeepChat desde el navegador. */
export interface IncomingMessage {
  role?: string;
  text?: string;
  content?: string;
}
