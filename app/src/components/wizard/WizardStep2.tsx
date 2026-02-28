import { ArrowRight } from 'lucide-react';

interface Props {
    data: any;
    updateData: (key: string, value: string) => void;
    onNext: () => void;
    onPrev: () => void;
    stepNum: number;
    totalSteps: number;
}

export function WizardStep2({ data, updateData, onNext, onPrev, stepNum, totalSteps }: Props) {
    const postures = ['Em pé', 'Sentado', 'Deitado', 'Agachado', 'Correndo', 'Caminhando', 'Apoiado', 'Saltando'];
    const expressions = ['Neutra', 'Séria', 'Sorridente', 'Rindo', 'Triste', 'Zangada', 'Melancólica', 'Eufórica', 'Surpresa'];
    const gazes = ['Para a câmera', 'Desviado para o lado', 'Olhando para cima', 'Olhando para baixo', 'Fechados', 'Por cima do ombro'];

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="mb-2">
                <span className="text-xs font-bold text-gv-accent tracking-widest uppercase">
                    Passo {stepNum} de {totalSteps}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-black text-white tracking-tight">Direção de Modelo</h2>
                <span className="text-gray-400 font-medium text-sm">
                    {Math.round((stepNum / totalSteps) * 100)}% concluído
                </span>
            </div>

            <p className="text-gray-400 mb-10 max-w-3xl text-lg">
                Defina como o personagem ou objeto central deve se posicionar, agir e expressar.
            </p>

            <div className="space-y-12 flex-1">
                {/* Postura */}
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Postura Corporal</h3>
                    <div className="flex flex-wrap gap-3">
                        {postures.map((p) => (
                            <button
                                key={p}
                                onClick={() => updateData('posture', p)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.posture === p
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Direção do Olhar */}
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Direção do Olhar</h3>
                    <div className="flex flex-wrap gap-3">
                        {gazes.map((g) => (
                            <button
                                key={g}
                                onClick={() => updateData('gaze', g)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.gaze === g
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Expressão Facial */}
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Expressão Facial</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {expressions.map((e) => (
                            <button
                                key={e}
                                onClick={() => updateData('expression', e)}
                                className={`px-4 py-4 rounded-2xl font-medium transition-all text-center ${data.expression === e
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)] scale-105 border-transparent'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </section>

                <hr className="border-white/10" />

                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Estilo de Vestimenta (Opcional)</h3>
                    <input
                        type="text"
                        value={data.customClothing || ''}
                        onChange={(e) => updateData('customClothing', e.target.value)}
                        placeholder="Ex: Jaqueta cyberpunk, vestido de gala, armadura medieval..."
                        className="w-full bg-gv-card border border-white/5 rounded-2xl p-4 text-white focus:outline-none focus:border-gv-accent focus:ring-1 focus:ring-gv-accent transition-all placeholder-gray-600 shadow-inner"
                    />
                </section>
            </div>

            {/* Footer Progress & Actions */}
            <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
                <button
                    onClick={onPrev}
                    className="text-white font-bold hover:text-gray-300 transition-colors flex items-center gap-2 px-6 py-3 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10"
                >
                    &larr; Voltar
                </button>

                <div className="flex items-center gap-6">
                    <div className="text-right hidden md:block">
                        <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Próximo Passo</span>
                        <span className="text-white font-medium">Iluminação</span>
                    </div>
                    <button
                        onClick={onNext}
                        className="flex items-center gap-2 bg-gv-accent hover:bg-pink-500 text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                    >
                        Próximo <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
