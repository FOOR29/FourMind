'use client';

import dynamic from 'next/dynamic';

// ===== IMPORTACIÓN DINÁMICA =====
// Carga DeepChat SOLO en el navegador para evitar errores de SSR
const DeepChat = dynamic(
    () => import('deep-chat-react').then((mod) => mod.DeepChat),
    {
        ssr: false,
        loading: () => (
            <div className="flex justify-center items-center h-[600px] bg-gray-50 rounded-2xl">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-3 border-blue-500 border-t-transparent mx-auto mb-3"></div>
                    <p className="text-gray-500 text-sm">Cargando chat...</p>
                </div>
            </div>
        )
    }
);

export default function ChatBot() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 py-8 px-4">
            <div className="w-full max-w-4xl mx-auto">

                {/* ===== HEADER MINIMALISTA ===== */}
                <div className="mb-6 text-center">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">
                        🌴 FourMind
                    </h1>
                    <p className="text-slate-600 text-sm">
                        Sistema de rotación con 5 IAs • Ahorro del 75%
                    </p>
                </div>

                {/* ===== CONTENEDOR DEL CHAT ===== */}
                <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">
                    <DeepChat
                        // ===== CONEXIÓN CON BACKEND =====
                        // ⚠️ SIN STREAMING porque el backend no lo soporta aún
                        connect={{
                            url: '/api/chat',
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            }
                        }}

                        // ===== MEMORIA COMPLETA DEL CHAT =====
                        requestBodyLimits={{
                            maxMessages: -1  // Envía TODO el historial
                        }}

                        // ===== MENSAJE INICIAL =====
                        initialMessages={[
                            {
                                role: 'ai',
                                text: '¡Qué más parcero! 👋 Soy FourMind. Pregúntame lo que quieras.'
                            }
                        ]}

                        // ===== ESTILOS DEL CONTENEDOR ===== 
                        style={{
                            width: '100%',
                            height: '600px',
                            borderRadius: '0',
                            border: 'none',
                            backgroundColor: '#ffffff'
                        }}

                        // ===== INPUT DE TEXTO ===== 
                        textInput={{
                            placeholder: {
                                text: 'Escribe tu mensaje...',
                                style: {
                                    color: '#94a3b8'
                                }
                            },
                            styles: {
                                container: {
                                    borderTop: '1px solid #e2e8f0',
                                    backgroundColor: '#f8fafc',
                                    padding: '16px'
                                },
                                text: {
                                    padding: '12px 16px',
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0',
                                    fontSize: '14px'
                                }
                            }
                        }}

                        // ===== ESTILOS DE MENSAJES ===== 
                        messageStyles={{
                            default: {
                                shared: {
                                    bubble: {
                                        maxWidth: '80%',
                                        padding: '12px 16px',
                                        fontSize: '14px',
                                        lineHeight: '1.5'
                                    }
                                },
                                user: {
                                    bubble: {
                                        backgroundColor: '#3b82f6',
                                        color: 'white',
                                        borderRadius: '18px 18px 4px 18px',
                                        marginLeft: 'auto'
                                    }
                                },
                                ai: {
                                    bubble: {
                                        backgroundColor: '#f1f5f9',
                                        color: '#1e293b',
                                        borderRadius: '18px 18px 18px 4px',
                                        marginRight: 'auto'
                                    }
                                }
                            }
                        }}

                        // ===== INDICADOR DE CARGA ===== 
                        loadingMessageStyles={{
                            message: {
                                text: 'Pensando...'
                            },
                            bubble: {
                                backgroundColor: '#f1f5f9',
                                padding: '12px 16px',
                                borderRadius: '18px 18px 18px 4px',
                                fontSize: '14px',
                                color: '#64748b'
                            }
                        }}

                        // ===== BOTÓN DE ENVÍO ===== 
                        submitButtonStyles={{
                            submit: {
                                container: {
                                    default: {
                                        backgroundColor: '#3b82f6',
                                        borderRadius: '10px',
                                        padding: '10px'
                                    },
                                    hover: {
                                        backgroundColor: '#2563eb'
                                    }
                                }
                            }
                        }}

                        // ===== MANEJO DE ERRORES ===== 
                        errorMessages={{
                            displayServiceErrorMessages: true
                        }}
                    />
                </div>

                {/* ===== INFO FOOTER (MINIMALISTA) ===== */}
                <div className="mt-6 text-center space-y-2">
                    <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs text-slate-600">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        5 IAs rotando • Fallback automático
                    </div>
                    <div className="flex justify-center gap-3 text-xl">
                        <span title="Llama 3.3">🦙</span>
                        <span title="Gemini">💎</span>
                        <span title="DeepSeek">🔍</span>
                        <span title="Devstral">💻</span>
                        <span title="Xiaomi Mimo">📱</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
