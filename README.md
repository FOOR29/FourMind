# 🌴 FourMind - Rotación inteligente de modelos de IA gratuitos
 
<div align="center">
 
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![OpenRouter](https://img.shields.io/badge/OpenRouter-API-purple?style=for-the-badge)
![License](https://img.shields.io/github/license/FOOR29/FourMind?style=for-the-badge)
 
**Un chat de IA que reparte las conversaciones entre varios modelos gratuitos de OpenRouter y cambia a un modelo de respaldo cuando uno está saturado.**
 
[Demo en vivo](https://four-mind.vercel.app) · [Reportar bug](https://github.com/FOOR29/FourMind/issues) · [Solicitar feature](https://github.com/FOOR29/FourMind/issues)
 
</div>
 
> **English summary:** FourMind is an open-source Next.js chat app that rotates requests across several free OpenRouter models and automatically falls back to a backup model when one returns HTTP 429, so the chat keeps answering even when a popular free model is overloaded.
 
---
 
## 🎯 ¿Por qué FourMind?
 
Los modelos gratuitos de OpenRouter son una gran opción para prototipos y proyectos personales, pero los más populares se saturan con frecuencia y responden con error **429 (Too Many Requests)**. Si tu app depende de un solo modelo, el chat deja de responder.
 
FourMind resuelve eso:
 
- ✅ **Rota entre 5 modelos** gratuitos cada 2 mensajes, repartiendo la carga
- ✅ **Fallback automático**: si un modelo responde 429, la petición se reintenta con un modelo de respaldo
- ✅ **Memoria completa** de la conversación, así cada modelo conoce el contexto anterior
- ✅ **Personalidad configurable** mediante el prompt del sistema
 
### ⚠️ Sobre los límites de OpenRouter
 
La rotación **no aumenta tu cuota diaria**. El límite de modelos `:free` es por cuenta y es compartido entre todos los modelos:
 
| Cuenta de OpenRouter | Peticiones por minuto | Peticiones por día |
|---|---|---|
| Sin créditos comprados (menos de 10 USD) | 20 | 50 |
| Con 10 USD o más en créditos comprados | 20 | 1.000 |
 
Lo que sí mejora FourMind es la **disponibilidad**: cuando un modelo concreto está saturado, el usuario igual recibe respuesta. Consulta los límites vigentes en la [documentación de OpenRouter](https://openrouter.ai/docs/api-reference/limits).
 
---
 
## 🚀 Características
 
### 1. Rotación de modelos
 
| Mensajes | Modelo |
|---|---|
| 1–2 | Llama 3.3 70B |
| 3–4 | Gemini Flash |
| 5–6 | DeepSeek Chimera |
| 7–8 | Devstral 2512 |
| 9–10 | Xiaomi Mimo |
| 11+ | Vuelve a empezar el ciclo |
 
> Los modelos gratuitos de OpenRouter cambian con el tiempo. Revisa la lista en `src/lib/modelRotation.ts` y actualízala con los modelos `:free` disponibles en [openrouter.ai/models](https://openrouter.ai/models?q=free).
 
### 2. Fallback automático
 
```text
Intento 1: Gemini Flash      → ❌ 429 Too Many Requests
Intento 2: Llama 3.2 3B      → ✅ Respuesta
El usuario recibe la respuesta sin ver el error.
```
 
### 3. Memoria contextual
 
En cada petición se envía el historial completo, así cualquier modelo de la rotación puede continuar la conversación.
 
### 4. Personalidad costeña 🌴
 
El prompt del sistema le da a todos los modelos un tono cálido y caribeño, con modismos colombianos. Puedes cambiarlo por la personalidad que necesites.
 
---
 
## 🛠️ Stack
 
- **Framework:** Next.js 16 (App Router) + React 19
- **Lenguaje:** TypeScript 5
- **UI del chat:** [DeepChat React](https://deepchat.dev/)
- **Gateway de IA:** [OpenRouter](https://openrouter.ai/)
- **Estilos:** Tailwind CSS
- **Deploy:** Vercel
 
---
 
## ⚡ Instalación
 
**Requisitos:** Node.js 20 o superior, [pnpm](https://pnpm.io/) y una API key de [OpenRouter](https://openrouter.ai/keys).
 
```bash
git clone https://github.com/FOOR29/FourMind.git
cd FourMind
pnpm install
cp .env.example .env.local
```
 
Edita `.env.local` y agrega tu API key:
 
```env
OPENROUTER_API_KEY=tu_api_key_aqui
```
 
Inicia el servidor de desarrollo:
 
```bash
pnpm dev
```
 
Abre [http://localhost:3000](http://localhost:3000).
 
---
 
## 🏗️ Estructura del proyecto
 
```text
FourMind/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts       # Endpoint del chat (rotación + fallback)
│   │   ├── page.tsx               # Página principal
│   │   └── layout.tsx
│   ├── components/
│   │   └── ChatBot.tsx            # Componente del chat (DeepChat)
│   └── lib/
│       ├── modelRotation.ts       # Lógica de rotación de modelos
│       └── chatMemory.ts          # Formato del historial para OpenRouter
├── .env.example                   # Plantilla de variables de entorno
├── LICENSE
├── package.json
└── README.md
```
 
---
 
## 🧠 Cómo funciona
 
1. El usuario envía un mensaje desde el componente de DeepChat.
2. `getCurrentModel()` elige el modelo según el turno de la conversación.
3. `formatMessagesForOpenRouter()` arma el historial con el prompt del sistema.
4. `src/app/api/chat/route.ts` llama a `https://openrouter.ai/api/v1/chat/completions`.
5. Si la respuesta es `429`, se reintenta con el modelo de respaldo.
6. La respuesta vuelve al chat.
 
```ts
if (response.status === 429) {
  // Modelo principal saturado: usar el de respaldo
  return callModel(FALLBACK_MODEL, messages);
}
```
 
---
 
## 📈 Roadmap
 
- [x] Rotación básica de modelos
- [x] Fallback automático ante errores 429
- [x] Memoria contextual
- [ ] Streaming de respuestas
- [ ] Reintentos con backoff exponencial y respeto del header `Retry-After`
- [ ] Selector manual de modelo
- [ ] Dashboard de estadísticas de uso
- [ ] Soporte para más proveedores
- [ ] Sistema de votación de respuestas
- [ ] Publicar la lógica de rotación como paquete npm reutilizable
 
---
 
## 🤝 Contribuir
 
¡Las contribuciones son bienvenidas!
 
1. Haz un fork del repositorio
2. Crea una rama: `git switch -c feat/mi-mejora`
3. Haz commit de tus cambios: `git commit -m "feat: mi mejora"`
4. Sube la rama: `git push origin feat/mi-mejora`
5. Abre un Pull Request
 
---
 
## 📄 Licencia
 
Distribuido bajo la licencia incluida en el archivo [LICENSE](LICENSE).
 
---
 
## 👤 Autor
 
**Forlán Ordoñez** - [@FOOR29](https://github.com/FOOR29)
 
## 🙏 Agradecimientos
 
- [OpenRouter](https://openrouter.ai/) por el acceso a modelos gratuitos
- [DeepChat](https://deepchat.dev/) por el componente de chat
- [Vercel](https://vercel.com/) por el hosting
- Meta, Google, Mistral, DeepSeek y Xiaomi por los modelos
 
<div align="center">
 
Hecho con ❤️ en Barranquilla, Colombia 🌴
 
</div>
 
