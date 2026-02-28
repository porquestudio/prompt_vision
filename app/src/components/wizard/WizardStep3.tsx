import { ArrowRight, Check } from 'lucide-react';

interface Props {
    data: any;
    updateData: (key: string, value: string) => void;
    onNext: () => void;
    onPrev: () => void;
    stepNum: number;
    totalSteps: number;
}

const lightingOptions = [
    { id: 'Luz Natural', desc: 'Luz suave do dia para resultados realistas e orgânicos.', icon: 'bg-gradient-to-br from-blue-100 to-yellow-100' },
    { id: 'Cinematográfico', desc: 'Contraste dramático com sombras marcadas e clima épico.', icon: 'bg-gradient-to-br from-gray-900 to-yellow-600' },
    { id: 'Golden Hour', desc: 'Tons quentes e luz suave de pôr do sol para um toque mágico.', icon: 'bg-gradient-to-br from-orange-300 to-yellow-500' },
    { id: 'Neon / Cyberpunk', desc: 'Cores vibrantes e iluminação artificial intensa.', icon: 'bg-gradient-to-br from-purple-500 to-pink-500' },
    { id: 'Estúdio', desc: 'Iluminação controlada, foco no objeto e fundo limpo.', icon: 'bg-gradient-to-br from-gray-300 to-gray-500' },
    { id: 'Sombrio', desc: 'Baixa luminosidade, mistério e tons frios predominantes.', icon: 'bg-gradient-to-br from-gray-900 to-slate-800' },
    { id: 'Volumétrico', desc: 'Raios de luz visíveis atravessando fumaça ou neblina.', icon: 'bg-gradient-to-t from-gray-700 to-transparent' },
    { id: 'Minimalista', desc: 'Luz difusa, sem sombras duras, foco na pureza das cores.', icon: 'bg-gradient-to-br from-gray-100 to-white' },
];

export function WizardStep3({ data, updateData, onNext, onPrev, stepNum, totalSteps }: Props) {
    const intensities = ['Suave', 'Média', 'Dura', 'Super Exposta', 'Sub Exposta'];

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="mb-2">
                <span className="text-xs font-bold text-gv-accent tracking-widest uppercase">
                    Passo {stepNum} de {totalSteps}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-black text-white tracking-tight">Iluminação</h2>
                <span className="text-gray-400 font-medium text-sm">
                    {Math.round((stepNum / totalSteps) * 100)}% concluído
                </span>
            </div>

            <p className="text-gray-400 mb-10 max-w-3xl text-lg">
                Escolha como a luz deve interagir com a cena para definir o clima da imagem. A iluminação é o fator principal para criar atmosfera e profundidade.
            </p>

            <div className="space-y-12 flex-1">
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Tipo de Luz</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {lightingOptions.map((opt) => {
                            const isSelected = data.lighting === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => updateData('lighting', opt.id)}
                                    className={`group relative text-left flex flex-col p-4 rounded-3xl border-2 transition-all duration-300 ${isSelected
                                        ? 'border-gv-accent bg-gv-card shadow-[0_0_30px_rgba(255,0,127,0.15)]'
                                        : 'border-white/5 bg-gv-card hover:border-white/20 hover:bg-gv-card-hover'
                                        }`}
                                >
                                    {isSelected && (
                                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gv-accent flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                                            <Check size={16} className="text-white" strokeWidth={3} />
                                        </div>
                                    )}
                                    <div className={`w-full h-24 rounded-2xl mb-5 opacity-90 group-hover:opacity-100 transition-opacity ${opt.icon}`}></div>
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
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Intensidade</h3>
                    <div className="flex flex-wrap gap-3">
                        {intensities.map((i) => (
                            <button
                                key={i}
                                onClick={() => updateData('lightingIntensity', i)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.lightingIntensity === i
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {i}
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
                        <span className="text-white font-medium">Direção Fotográfica</span>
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
