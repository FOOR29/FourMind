// components/ChatBot.tsx
'use client';

import dynamic from 'next/dynamic';

const DeepChat = dynamic(
    () => import('deep-chat-react').then((mod) => mod.DeepChat),
    { ssr: false }
);

export default function ChatBot() {
    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl flex justify-center items-center flex-col">
                <div className="mb-4 text-center">
                    <h1 className="text-2xl font-bold text-white mb-1">🌴 FourMind AI</h1>
                    <p className="text-sm text-gray-400">Sistema de rotación con 5 IAs • Ahorro del 75%</p>
                </div>

                <DeepChat
                    style={{borderRadius: '12px', height: '50vh', backgroundColor: '#132E46'}}

                    textInput={{
                        placeholder: {
                            text: 'Escribe tu mensaje aquí...',
                            style: {
                                color: '#9ca3af'
                            }
                        },
                        styles: {
                            container: {
                                backgroundColor: '#132E46',
                                padding: '8px'
                            },
                            text: {
                                backgroundColor: '#0A233C',
                                color: '#f3f4f6',
                                borderRadius: '8px',
                                padding: '12px 14px',
                                fontSize: '14px'
                            }
                        }
                    }}

                    submitButtonStyles={{
                        submit: {
                            container: {
                                default: {
                                    color: '#28A856',
                                    marginBottom: '0',
                                    margin: '15px'
                                }
                            }
                        }
                    }}

                    messageStyles={{
                        default: {
                            shared: {
                                bubble: {
                                    backgroundColor: '#374151',
                                    color: '#f3f4f6',
                                    fontSize: '15px',
                                    padding: '12px 16px',
                                    maxWidth: '85%'
                                }
                            },
                            user: {
                                bubble: {
                                    backgroundColor: '#4f46e5',
                                    color: '#ffffff',
                                    borderRadius: '16px 16px 4px 16px'
                                }
                            },
                            ai: {
                                bubble: {
                                    backgroundColor: '#374151',
                                    color: '#f3f4f6',
                                    borderRadius: '16px 16px 16px 4px',
                                    border: '1px solid #4b5563'
                                }
                            }
                        }
                    }}
                    connect={{url: '/api/chat'}}
                    requestBodyLimits={{maxMessages: -1}}
                    errorMessages={{displayServiceErrorMessages: true}}
                />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-2 bg-gray-800/50 border border-gray-700 rounded-full px-3 py-1.5">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        <span>Activo</span>
                    </div>
                    <span className="hidden sm:inline text-gray-600">|</span>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500">Modelos:</span>
                        <span>💻 Devstral</span>
                        <span>📱 Mimo</span>
                        <span>🔍 DeepSeek</span>
                        <span>👁️ Molmo</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
