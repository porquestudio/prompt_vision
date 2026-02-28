import { ArrowRight } from 'lucide-react';

interface Props {
    data: any;
    updateData: (key: string, value: string) => void;
    onNext: () => void;
    onPrev: () => void;
    stepNum: number;
    totalSteps: number;
}

export function WizardStep4({ data, updateData, onNext, onPrev, stepNum, totalSteps }: Props) {
    const framings = ['Close-up Extremo', 'Close-up', 'Plano Médio', 'Plano Americano', 'Corpo Inteiro', 'Plano Geral', 'Grande Plano Geral'];
    const angles = ['Nível do Olho', 'Plongée (De cima)', 'Contra-plongée (De baixo)', 'Zenital (Topo)', 'Nadir (Chão)', 'Holandês (Inclinado)'];

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="mb-2">
                <span className="text-xs font-bold text-gv-accent tracking-widest uppercase">
                    Passo {stepNum} de {totalSteps}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-black text-white tracking-tight">Direção Fotográfica</h2>
                <span className="text-gray-400 font-medium text-sm">
                    {Math.round((stepNum / totalSteps) * 100)}% concluído
                </span>
            </div>

            <p className="text-gray-400 mb-10 max-w-3xl text-lg">
                Determine o enquadramento e o ângulo da composição.
            </p>

            <div className="space-y-12 flex-1">
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Enquadramento</h3>
                    <div className="flex flex-wrap gap-3">
                        {framings.map((f) => (
                            <button
                                key={f}
                                onClick={() => updateData('framing', f)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.framing === f
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </section>

                <hr className="border-white/10" />

                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Ângulo da Câmera</h3>
                    <div className="flex flex-wrap gap-3">
                        {angles.map((a) => (
                            <button
                                key={a}
                                onClick={() => updateData('angle', a)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.angle === a
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {a}
                            </button>
                        ))}
                    </div>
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
                        <span className="text-white font-medium">Cenário / Fundo</span>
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
