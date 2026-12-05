import { NextRequest, NextResponse } from "next/server";
import { getModelOrder } from "@/src/lib/modelRotation";
import { formatMessagesForOpenRouter, COSTENO_SYSTEM_PROMPT } from "@/src/lib/chatMemory";
import type { FreeModel } from "@/src/lib/config/models";
import type { ChatMessage, IncomingMessage } from "@/src/types";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

/** Tiempo máximo de espera por modelo antes de pasar al siguiente. */
const REQUEST_TIMEOUT_MS = 20_000;

const SATURATED_MESSAGE =
  "Ombe, una disculpa pero las IAs están saturadas ahorita. Dale un ratico y vuelve a intentar.";
const GENERIC_ERROR_MESSAGE = "Eche, algo salió mal por acá. Intenta de nuevo, ¿dale?";

type AttemptResult =
  | { ok: true; content: string }
  | { ok: false; status?: number; reason: string };

/** Llama a OpenRouter con un modelo y devuelve el texto o el motivo del fallo. */
async function callOpenRouter(
  model: FreeModel,
  messages: ChatMessage[],
  apiKey: string
): Promise<AttemptResult> {
  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "FourMind ChatBot",
      },
      body: JSON.stringify({
        model: model.id,
        messages,
        max_tokens: 400,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      return { ok: false, status: response.status, reason: `HTTP ${response.status}` };
    }

    const data = await response.json();
    const content: unknown = data?.choices?.[0]?.message?.content;

    if (typeof content !== "string" || content.trim().length === 0) {
      return { ok: false, reason: "respuesta vacía" };
    }

    return { ok: true, content };
  } catch (error) {
    const reason = error instanceof Error ? error.name : "error desconocido";
    return { ok: false, reason };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const messages: IncomingMessage[] = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json({ error: "No hay mensajes" }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      console.error("Falta la variable OPENROUTER_API_KEY");
      return NextResponse.json({ error: "No API key configured" }, { status: 500 });
    }

    const formattedMessages = formatMessagesForOpenRouter(messages, COSTENO_SYSTEM_PROMPT);
    const userMessageCount = formattedMessages.filter((m) => m.role === "user").length;

    if (userMessageCount === 0) {
      return NextResponse.json({ error: "No hay mensajes del usuario" }, { status: 400 });
    }

    // Primero el modelo que toca por rotación; luego los demás como fallback.
    for (const [attempt, model] of getModelOrder(userMessageCount).entries()) {
      const result = await callOpenRouter(model, formattedMessages, apiKey);

      if (result.ok) {
        console.info(`Respuesta de ${model.name} (intento ${attempt + 1})`);
        return NextResponse.json({ text: result.content });
      }

      console.warn(`${model.name} falló: ${result.reason}`);

      // 401/402: la API key es inválida o la cuenta no tiene saldo.
      // Ningún otro modelo va a funcionar, así que no se gastan más intentos.
      if (result.status === 401 || result.status === 402) {
        console.error("Revisa la API key o el saldo de OpenRouter");
        return NextResponse.json({ text: GENERIC_ERROR_MESSAGE });
      }
    }

    console.error("Todos los modelos fallaron");
    return NextResponse.json({ text: SATURATED_MESSAGE });
  } catch (error) {
    console.error("Error general en /api/chat:", error);
    return NextResponse.json({ text: GENERIC_ERROR_MESSAGE });
  }
}
