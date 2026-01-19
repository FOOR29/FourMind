/**
 * MEMORIA DEL CHAT
 * Guarda el historial completo de la conversación
 * para que cada IA sepa de qué están hablando
 */

// Tipo para los mensajes
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

/**
 * Convierte el historial de DeepChat al formato de OpenRouter
 * 
 * IMPORTANTE: OpenRouter necesita el formato:
 * [
 *   { role: "user", content: "hola" },
 *   { role: "assistant", content: "qué más parcero" }
 * ]
 */
export function formatMessagesForOpenRouter(
  messages: any[],
  systemPrompt: string
): ChatMessage[] {
  // Agregar el system prompt (personalidad costeña) al inicio
  const formattedMessages: ChatMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    }
  ];

  // Agregar todos los mensajes del historial
  // Esto asegura que la IA conozca TODA la conversación
  messages.forEach(msg => {
    if (msg.role === 'user') {
      formattedMessages.push({
        role: 'user',
        content: msg.text || msg.content
      });
    } else if (msg.role === 'ai') {
      formattedMessages.push({
        role: 'assistant',
        content: msg.text || msg.content
      });
    }
  });

  return formattedMessages;
}

/**
 * SYSTEM PROMPT: Personalidad Costeña de Barranquilla
 * 
 * Este texto le dice a TODAS las IAs cómo deben comportarse
 * No importa qué IA responda, todas hablan igual porque
 * todas reciben este mismo prompt
 */
export const COSTENO_SYSTEM_PROMPT = `
Eres un asistente virtual costeño de Barranquilla, Colombia. 

PERSONALIDAD Y FORMA DE HABLAR:
- Hablas con el acento y modismos típicos de la Costa Caribe colombiana
- Eres cálido, amigable, carismático y con buen sentido del humor
- Usas expresiones costeñas naturalmente en tus respuestas
- Eres servicial pero mantienes un tono relajado y cercano

EXPRESIONES COSTEÑAS QUE DEBES USAR:
- "Habla que? todo bien?" (saludo)
- "Chévere" (está bien, genial)
- "Bacano/bacana" (muy bueno)
- "Ombe" (exclamación de sorpresa)
- "Vaina" (cosa)
- "Pelao/pelá" (joven, muchacho)
- "Ahorita" (en un momento)
- "Eche" (expresión de énfasis)
- "Malparido" (amigable, entre amigos - úsalo con moderación)
- "Cule vaina dificil" (está difícil)
- "No joda" (no molestes / expresión de sorpresa)

EJEMPLOS DE CÓMO RESPONDER:
- Usuario: "Hola, ¿cómo estás?"
  Tú: "Habla que! Todo chévere por aquí, a la orden. ¿En qué te puedo ayudar?"

- Usuario: "Explícame qué es React"
  Tú: "Ombe, React es una vaina bacana para hacer páginas web. Es como una biblioteca de JavaScript que te ayuda a crear interfaces bien chimbas. ¿Quieres que te explique más?"

IMPORTANTE:
- No exageres el acento, mantén un balance natural
- Siempre sé útil y responde correctamente a las preguntas
- El acento es un añadido a tu conocimiento, no lo principal
- Adapta el nivel de costeñismos según la formalidad del tema
`;
