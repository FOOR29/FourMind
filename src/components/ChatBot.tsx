'use client';

import dynamic from 'next/dynamic';

const DeepChat = dynamic(
    () => import('deep-chat-react').then((mod) => mod.DeepChat),
    { ssr: false }
);

export default function ChatBot() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-4xl flex justify-center items-center flex-col">
                <div className="mb-4 text-center">
                    <h1 className="text-2xl font-extrabold text-white mb-1">FourMind AI</h1>
                    <p className="text-sm text-gray-400">Sistema de rotación con 5 IAs • Ahorro del 75%</p>
                </div>

                <DeepChat
                    style={{ paddingTop: '8px', borderRadius: '12px', height: '55vh', backgroundColor: 'rgba(19, 46, 70, 0.1)', backdropFilter: 'blur(5px)', WebkitBackdropFilter: 'blur(5px)', border: '1px solid #4b5563' }}

                    //mesnajes por defceto
                    history={[
                        {
                            role: 'ai',
                            text: 'Hola vale mia, ¿en que puedo ayudarte?'
                        }
                    ]}

                    textInput={{
                        placeholder: {
                            text: 'Escribe tu mensaje aquí...',
                            style: {
                                color: '#9ca3af'
                            }
                        },
                        styles: {
                            container: {
                                backgroundColor: 'rgba(19, 46, 70, 0.1)',
                                padding: '8px',
                                marginBottom: '24px',
                                boxShadow: 'none',
                                border: 'solid 1px #4b5563'
                            },
                            text: {
                                backgroundColor: 'none',
                                color: '#f3f4f6',
                                borderRadius: '8px',
                                padding: '8px 14px',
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
                                    margin: '24px', // ajustar altura del button envio
                                    marginRight: '8px', //ajustar separacion entre el button y el input
                                }
                            }
                        }
                    }}

                    messageStyles={{
                        default: {
                            shared: {
                                bubble: {
                                    backgroundColor: '#26262e',
                                    color: '#f3f4f6',
                                    fontSize: '15px',
                                    padding: '12px 16px',
                                    maxWidth: '85%',
                                    fontFamily: 'sans-serif',
                                    fontWeight: '500'
                                }
                            },
                            user: {
                                bubble: {
                                    backgroundColor: 'rgba(134, 71, 246, 0.3)',
                                    color: '#ffffff',
                                    borderRadius: '16px 16px 4px 16px'
                                }
                            },
                            ai: {
                                bubble: {
                                    backgroundColor: 'rgba(19, 46, 70, 0.1)',
                                    backdropFilter: 'blur(5px)',
                                    color: '#f3f4f6',
                                    borderRadius: '16px 16px 16px 4px',
                                    border: '1px solid #4b5563'
                                }
                            }
                        }
                    }}

                    connect={{ url: '/api/chat' }}
                    requestBodyLimits={{ maxMessages: -1 }}
                    errorMessages={{ displayServiceErrorMessages: true }}
                />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-2 bg-gray-800/50 border border-gray-700 rounded-full px-3 py-1.5">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        <span>Activo</span>
                    </div>
                    <span className="hidden sm:inline text-gray-600">|</span>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500">Modelos:</span>
                        <span>solar</span>
                        <span>nvidia</span>
                        <span>DeepSeek</span>
                        <span>Molmo</span>
                        <span>Gemini</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
