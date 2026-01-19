// components/ChatBot.tsx
'use client';

import dynamic from 'next/dynamic';

// ===== IMPORTACIÓN DINÁMICA =====
const DeepChat = dynamic(
    () => import('deep-chat-react').then((mod) => mod.DeepChat),
    {
        ssr: false,
        loading: () => (
            <div className="flex justify-center items-center h-[600px] bg-gray-100 rounded-xl">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Cargando chat costeño...</p>
                </div>
            </div>
        )
    }
);

export default function ChatBot() {
    return (
        <div className="w-full max-w-5xl mx-auto p-6">
            {/* Header mejorado */}
            <div className="mb-6 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-3">
                    🌴 ChatBot Costeño
                </h1>
                <p className="text-gray-600 text-lg">
                    Hablando con 4 IAs que se van rotando cada 2 mensajes
                </p>
            </div>

            {/* Contenedor del chat */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                <DeepChat
                    // ⚠️ CORRECCIÓN: Es "connect" NO "request"
                    connect={{
                        url: '/api/chat',
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    }}

                    // Envía TODO el historial (memoria completa)
                    requestBodyLimits={{
                        maxMessages: -1
                    }}

                    // Mensaje inicial costeño
                    initialMessages={[
                        {
                            role: 'ai',
                            text: '¡Qué más parcero! 👋 Soy tu asistente costeño. Pregúntame lo que quieras, estoy aquí pa\' servirte.'
                        }
                    ]}

                    // Estilos del chat
                    style={{
                        width: '100%',
                        height: '650px',
                        borderRadius: '0',
                        border: 'none'
                    }}

                    // Placeholder del input
                    textInput={{
                        placeholder: {
                            text: 'Escribe tu mensaje aquí, parcero...',
                            style: {
                                color: '#9ca3af',
                                fontSize: '15px'
                            }
                        },
                        styles: {
                            container: {
                                borderTop: '2px solid #e5e7eb',
                                backgroundColor: '#ffffff',
                                padding: '16px'
                            },
                            text: {
                                fontSize: '15px',
                                padding: '12px'
                            }
                        }
                    }}

                    // Estilos de las burbujas de mensajes
                    messageStyles={{
                        default: {
                            shared: {
                                bubble: {
                                    maxWidth: '85%',
                                    padding: '14px 18px',
                                    borderRadius: '16px',
                                    fontSize: '15px',
                                    lineHeight: '1.6',
                                    wordBreak: 'break-word'
                                }
                            },
                            user: {
                                bubble: {
                                    backgroundColor: '#2563eb',
                                    color: 'white',
                                    marginLeft: 'auto',
                                    boxShadow: '0 2px 8px rgba(37, 99, 235, 0.3)'
                                }
                            },
                            ai: {
                                bubble: {
                                    backgroundColor: '#f3f4f6',
                                    color: '#1f2937',
                                    marginRight: 'auto',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                                }
                            }
                        }
                    }}

                    // Botón de envío
                    submitButtonStyles={{
                        submit: {
                            container: {
                                default: {
                                    backgroundColor: '#2563eb',
                                    padding: '8px 16px',
                                    borderRadius: '8px'
                                },
                                hover: {
                                    backgroundColor: '#1d4ed8'
                                }
                            },
                            svg: {
                                content: '<?xml version="1.0" encoding="utf-8"?><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m21.426 11.095-17-8A1 1 0 0 0 3.03 4.242l1.212 4.849L12 12l-7.758 2.909-1.212 4.849a.998.998 0 0 0 1.396 1.147l17-8a1 1 0 0 0 0-1.81z" fill="white"/></svg>',
                                styles: {
                                    default: {
                                        width: '1.3em',
                                        filter: 'brightness(0) invert(1)'
                                    }
                                }
                            }
                        }
                    }}
                />
            </div>

            {/* Info de rotación */}
            <div className="mt-6 text-center">
                <div className="inline-block bg-blue-50 border border-blue-200 rounded-xl px-6 py-4">
                    <p className="text-sm text-blue-800 font-medium mb-2">
                        💡 Sistema de rotación inteligente con 5 IAs
                    </p>
                    <p className="text-xs text-blue-600">
                        🦙 Llama → 💎 Gemini → 🔍 DeepSeek → 💻 Devstral → 📱 Mimo
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                        Si una falla, automáticamente usamos otra 🔄
                    </p>
                </div>
            </div>
        </div>
    );
}
