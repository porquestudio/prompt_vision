import { Link } from 'react-router-dom';

export function LandingPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gv-accent/10 border border-gv-accent/20 mb-8">
                <div className="w-2 h-2 rounded-full bg-gv-accent animate-pulse"></div>
                <span className="text-xs font-semibold text-gv-accent uppercase tracking-wider">IA Engine V4.0 Ativada</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-tight">
                Crie prompts perfeitos para <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-gv-accent to-purple-500">qualquer IA</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                A ferramenta definitiva para otimizar seus comandos e obter resultados surpreendentes em segundos. Transforme ideias simples em obras primas.
            </p>

            <div className="flex items-center gap-6">
                <Link to="/create" className="px-8 py-4 rounded-full bg-gv-accent hover:bg-pink-500 text-white font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(255,0,127,0.4)]">
                    Começar Agora
                </Link>
                <Link to="/explore" className="px-8 py-4 rounded-full bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold text-lg transition-all">
                    Ver Exemplos
                </Link>
            </div>

            <div className="mt-32 w-full text-left">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white">Prompts Recentes</h2>
                    <Link to="/explore" className="text-sm font-medium text-gv-accent hover:text-pink-400 flex items-center gap-1">
                        Ver Todos &rarr;
                    </Link>
                </div>
                <p className="text-gray-500 mb-8">Suas criações mais recentes otimizadas pela PromptVision</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mocked Cards */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="group rounded-2xl bg-gv-card border border-white/5 overflow-hidden hover:border-white/10 transition-colors">
                            <div className="aspect-[4/3] bg-gradient-to-br from-gray-800 to-gray-900 w-full relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                                {/* Placeholder for images */}
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold px-2 py-1 bg-blue-500/20 text-blue-400 rounded">MIDJOURNEY</span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Cyberpunk Portrait</h3>
                                <p className="text-sm text-gray-400 line-clamp-2">Professional lighting, 8k, highly detailed, anamorphic lens, ray tracing, moody atmosphere.</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
