import { ArrowRight, Check } from 'lucide-react';

interface Props {
    data: any;
    updateData: (key: string, value: string) => void;
    onNext: () => void;
    onPrev: () => void;
    stepNum: number;
    totalSteps: number;
}

const cameraLenses = [
    { id: 'Lente 24mm', desc: 'Ultra-grande angular. Expande o cenário.' },
    { id: 'Lente 35mm', desc: 'Grande angular padrão, próxima ao olho humano.' },
    { id: 'Lente 50mm', desc: 'Padrão realista. A clássica "nifty fifty".' },
    { id: 'Lente 85mm', desc: 'Perfeita para retratos, desfoque fundo.' },
    { id: 'Lente 200mm', desc: 'Teleobjetiva comprime profundidade.' },
    { id: 'Macro', desc: 'Detalhes extremos muito próximos.' },
];

export function WizardStep7({ data, updateData, onNext, onPrev, stepNum, totalSteps }: Props) {
    const cameraModels = ['Sony A7R IV', 'Canon EOS R5', 'ARRI Alexa 65', 'RED Monstro 8K', 'Hasselblad H6D', 'Polaroid SX-70', 'GoPro', 'Drone DJI'];

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="mb-2">
                <span className="text-xs font-bold text-gv-accent tracking-widest uppercase">
                    Passo {stepNum} de {totalSteps}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-black text-white tracking-tight">Câmera e Técnica</h2>
                <span className="text-gray-400 font-medium text-sm">
                    {Math.round((stepNum / totalSteps) * 100)}% concluído
                </span>
            </div>

            <p className="text-gray-400 mb-10 max-w-3xl text-lg">
                Finalize combinando equipamentos fotográficos reais que as IAs conhecem perfeitamente.
            </p>

            <div className="space-y-12 flex-1">
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Lente</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cameraLenses.map((opt) => {
                            const isSelected = data.camera === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => updateData('camera', opt.id)}
                                    className={`group relative text-left p-5 rounded-3xl border-2 transition-all duration-300 ${isSelected
                                        ? 'border-gv-accent bg-gv-accent/5 shadow-[0_0_30px_rgba(255,0,127,0.15)]'
                                        : 'border-white/5 bg-gv-card hover:border-white/20 hover:bg-gv-card-hover'
                                        }`}
                                >
                                    {isSelected && (
                                        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gv-accent flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                                            <Check size={12} className="text-white" strokeWidth={3} />
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-white mb-2">{opt.id}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed font-medium">
                                        {opt.desc}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <hr className="border-white/10" />

                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Câmera / Filme</h3>
                    <div className="flex flex-wrap gap-3">
                        {cameraModels.map((m) => (
                            <button
                                key={m}
                                onClick={() => updateData('cameraModel', m)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.cameraModel === m
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {m}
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
                        <span className="text-white font-medium">Exportar Prompt</span>
                    </div>
                    <button
                        onClick={onNext}
                        className="flex items-center gap-2 bg-gv-accent hover:bg-pink-500 text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                    >
                        Gerar Prompt <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
