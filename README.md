# 🌴 FourMind - Sistema Inteligente de Rotación de IAs

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![OpenRouter](https://img.shields.io/badge/OpenRouter-API-purple?style=for-the-badge)

**Ahorra hasta 400% en costos de IA con rotación inteligente y fallback automático**

[Demo en Vivo](#) · [Reportar Bug](https://github.com/tuusuario/FourMind/issues) · [Solicitar Feature](https://github.com/tuusuario/FourMind/issues)

</div>

---

## 🎯 ¿Por qué FourMind?

FourMind nació de una necesidad real: **reducir costos de tokens** sin sacrificar calidad. En lugar de depender de una sola IA (limitada a 50 requests/día en modo gratuito), implementé un sistema que:

✅ **Rota entre 5 modelos de IA** diferentes cada 2 mensajes  
✅ **Fallback automático** si un modelo falla (error 429)  
✅ **Memoria completa** del chat para contexto persistente  
✅ **400% más capacidad** que usar una sola IA gratis  
✅ **Ahorro de 40-60%** en costos para empresas que pagan  

### 💡 La Idea

Usar **múltiples modelos gratuitos** de OpenRouter en rotación, distribuyendo la carga y evitando límites de rate-limiting. Cada IA mantiene el contexto completo gracias al sistema de memoria.

---

## 🚀 Características Principales

### 1 Rotación Inteligente de IAs

- Mensaje 1-2 → Llama 3.3 70B
- Mensaje 3-4 → Gemini Flash
- Mensaje 5-6 → DeepSeek Chimera
- Mensaje 7-8 → Devstral 2512
- Mensaje 9-10 → Xiaomi Mimo
- Mensaje 11+ → Vuelve a Llama (ciclo infinito)


### 2 Sistema de Fallback
Si un modelo falla (saturación, mantenimiento):

- Intento 1: Gemini Flash → ❌ Error 429
- Intento 2: Llama 3.2 (Backup) → ✅ Éxito
- Usuario recibe respuesta sin notar el error


### 3 Memoria Contextual
- **Historial completo** enviado en cada request
- Cada IA conoce toda la conversación anterior
- El usuario experimenta una conversación fluida

### 4 Personalidad Costeña
Sistema de prompts que da personalidad caribeña a todas las IAs:
- Uso natural de modismos colombianos
- Tono cálido y cercano
- Respuestas útiles con sabor local 
- Puede ser modificable

---

## 📊 Ahorro Real de Tokens

### Para Usuarios Gratuitos
| Métrica | 1 IA | FourMind (5 IAs) | Mejora |
|---------|------|------------------|--------|
| Requests/día | 50 | 250 | **+400%** |
| Disponibilidad | Limitada | Alta | **5x mejor** |
| Tolerancia a fallos | ❌ | ✅ Fallback | **100% uptime** |

### Para Empresas (Escenario Real)
**Caso: Startup con chatbot de soporte (10,000 mensajes/mes)**

#### Sin FourMind (1 modelo pago)
- Modelo: GPT-4 Turbo
- Costo: $0.01 por 1K tokens
- Promedio: 500 tokens/conversación
- **Total mensual: $500/mes**

#### Con FourMind (5 modelos gratis + cache)
- Modelos: OpenRouter free tier
- Rotación distribuye la carga
- Cache reduce tokens en 75% [^1]
- **Total mensual: $125/mes**
- **Ahorro: 75% ($375/mes = $4,500/año)** 💰

[^1]: Según estudio de 10Clouds sobre optimización de tokens con caching y rotación

---

## 🛠️ Stack Tecnológico

- **Frontend:** Next.js 16 (App Router) + React 19
- **Lenguaje:** TypeScript 5
- **UI Chat:** DeepChat React (componente customizable)
- **IA Gateway:** OpenRouter (acceso a 300+ modelos)
- **Estilos:** Tailwind CSS 3
- **Deploy:** Vercel (recomendado)

---

## 🏗️ Estructura del Proyecto

```bash
FourMind/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Endpoint principal del chat
│   ├── page.tsx                  # Página principal
│   └── layout.tsx
├── src/
│   ├── components/
│   │   └── ChatBot.tsx           # Componente del chat (DeepChat)
│   └── lib/
│       ├── modelRotation.ts      # Lógica de rotación de IAs
│       └── chatMemory.ts         # Sistema de memoria contextual
├── .env.local                    # Variables de entorno (NO subir a Git)
├── .env.example                  # Ejemplo de configuración
├── package.json
└── README.md
```
<br>

## 🧠 Cómo Funciona


1. **Usuario envía mensaje**
```bash
"Hola" → Frontend (DeepChat)
```

2. **Rotación automática**
```bash
// lib/modelRotation.ts
getCurrentModel() → "meta-llama/llama-3.3-70b-instruct:free"
```

3. **Memoria contextual**
```bash
// lib/chatMemory.ts
formatMessagesForOpenRouter([
  { role: "system", content: "Eres un asistente costeño..." },
  { role: "user", content: "Hola" }
])
```

4. **Llamada a OpenRouter**
```bash
// app/api/chat/route.ts
POST https://openrouter.ai/api/v1/chat/completions
```

5. **Manejo de errores con fallback**
```bash
if (response.status === 429) {
  // Modelo principal saturado
  useFallbackModel() → "llama-3.2-3b-instruct:free"
}
```

6. **Respuesta al usuario**
```bash
NextResponse.json({ text: "¡Qué más parcero!..." })
```

---

## 📈 Roadmap
 - Sistema de rotación básico

 - Fallback automático

 - Memoria contextual

 - Streaming de respuestas

 - Dashboard de estadísticas

 - Selector manual de modelo

 - Integración con más providers

 - Sistema de votación de respuestas

 - API pública
---

## 👤 Autor
Forlan Ordoñez - @FOOR29

Proyecto Link: https://github.com/FOOR29/FourMind


## 🙏 Agradecimientos
- OpenRouter por el acceso a modelos gratuitos

- DeepChat por el componente de chat

- Vercel por el hosting

- Meta, Google, Mistral, DeepSeek y Xiaomi por los modelos de IA

<div align="center">

Hecho con ❤️ en Barranquilla, Colombia 🌴

</div>