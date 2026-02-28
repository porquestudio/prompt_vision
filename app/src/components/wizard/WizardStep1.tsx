import { ArrowRight, Image as ImageIcon } from 'lucide-react';

interface Props {
    data: any;
    updateData: (key: string, value: string) => void;
    onNext: () => void;
    stepNum: number;
    totalSteps: number;
}

export function WizardStep1({ data, updateData, onNext, stepNum, totalSteps }: Props) {
    const genders = [
        { id: 'Feminino', icon: '♀️' },
        { id: 'Masculino', icon: '♂️' },
        { id: 'Andrógino', icon: '⚧' }
    ];

    const ages = ['Bebê', 'Criança', 'Adolescente', 'Jovem Adulto', 'Adulto', 'Meia-idade', 'Idoso'];
    const ethnicities = ['Caucasiano', 'Afrodescendente', 'Asiático', 'Latino', 'Indígena', 'Pardo', 'Médio-Oriental', 'Polinésio'];
    const hairTypes = ['Curto', 'Longo e Liso', 'Ondulado', 'Cacheado', 'Crespo', 'Careca', 'Colorido'];
    const eyeColors = ['Castanhos', 'Azuis', 'Verdes', 'Meli', 'Pretos', 'Heterocromia'];
    const bodyTypes = ['Magro', 'Atlético', 'Curvilíneo', 'Plus Size', 'Musculoso'];

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-bold text-white tracking-tight">Personagem</h2>
                <span className="text-gv-accent font-bold tracking-widest text-lg">
                    0{stepNum} <span className="text-gray-500">/ 0{totalSteps}</span>
                </span>
            </div>

            <div className="space-y-12 flex-1">
                {/* Gênero */}
                <section>
                    <h3 className="text-gray-300 font-medium mb-4 text-lg">Gênero</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {genders.map((g) => (
                            <button
                                key={g.id}
                                onClick={() => updateData('gender', g.id)}
                                className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all ${data.gender === g.id
                                    ? 'border-gv-accent bg-gv-accent/5 shadow-[0_0_20px_rgba(255,0,127,0.15)] text-white'
                                    : 'border-white/5 bg-gv-card text-gray-400 hover:border-white/20 hover:bg-gv-card-hover'
                                    }`}
                            >
                                <span className={`text-4xl mb-4 ${data.gender === g.id ? 'text-gv-accent' : 'text-gray-500'}`}>{g.icon}</span>
                                <span className="font-bold text-lg">{g.id}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Idade */}
                <section className={`transition-all duration-300 ${data.useReferenceImage ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
                    <div className="flex items-center gap-4 mb-4">
                        <h3 className="text-gray-300 font-medium text-lg">Idade</h3>
                        {data.useReferenceImage && <span className="text-xs text-gv-accent font-bold px-2 py-1 rounded bg-gv-accent/10">Desativado com Imagem de Referência</span>}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {ages.map((a) => (
                            <button
                                key={a}
                                onClick={() => updateData('age', a)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.age === a
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {a}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Etnia */}
                <section className={`transition-all duration-300 ${data.useReferenceImage ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
                    <div className="flex items-center gap-4 mb-4">
                        <h3 className="text-gray-300 font-medium text-lg">Etnia</h3>
                        {data.useReferenceImage && <span className="text-xs text-gv-accent font-bold px-2 py-1 rounded bg-gv-accent/10">Desativado com Imagem de Referência</span>}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {ethnicities.map((e) => (
                            <button
                                key={e}
                                onClick={() => updateData('ethnicity', e)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.ethnicity === e
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {e}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Cabelo */}
                <section className={`transition-all duration-300 ${data.useReferenceImage ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
                    <div className="flex items-center gap-4 mb-4">
                        <h3 className="text-gray-300 font-medium text-lg">Cabelo</h3>
                        {data.useReferenceImage && <span className="text-xs text-gv-accent font-bold px-2 py-1 rounded bg-gv-accent/10">Desativado</span>}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {hairTypes.map((h) => (
                            <button
                                key={h}
                                onClick={() => updateData('hair', h)}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${data.hair === h
                                    ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                    : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                    }`}
                            >
                                {h}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Olhos e Biotipo  */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 transition-all duration-300 ${data.useReferenceImage ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
                    <section>
                        <h3 className="text-gray-300 font-medium mb-4 text-lg">Cor dos Olhos</h3>
                        <div className="flex flex-wrap gap-3">
                            {eyeColors.map((o) => (
                                <button
                                    key={o}
                                    onClick={() => updateData('eyes', o)}
                                    className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${data.eyes === o
                                        ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                        : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                        }`}
                                >
                                    {o}
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h3 className="text-gray-300 font-medium mb-4 text-lg">Tipo Físico</h3>
                        <div className="flex flex-wrap gap-3">
                            {bodyTypes.map((b) => (
                                <button
                                    key={b}
                                    onClick={() => updateData('bodyType', b)}
                                    className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${data.bodyType === b
                                        ? 'bg-gv-accent text-white shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                                        : 'bg-gv-card text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                                        }`}
                                >
                                    {b}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                <hr className="border-white/10" />

                {/* Imagem de Referência Toggle */}
                <section className="flex items-center justify-between bg-gv-card p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all">
                    <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-full ${data.useReferenceImage ? 'bg-gv-accent/20 text-gv-accent' : 'bg-white/5 text-gray-500'}`}>
                            <ImageIcon size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg mb-1">Usar Imagem de Referência</h3>
                            <p className="text-gray-400 text-sm max-w-md">Ao marcar esta opção, o prompt gerado incluirá instruções para que a IA preserve o formato e a fisionomia de uma foto que você fará upload na ferramenta final.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => updateData('useReferenceImage', (!data.useReferenceImage) as unknown as string)}
                        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${data.useReferenceImage ? 'bg-gv-accent' : 'bg-white/10'}`}
                    >
                        <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${data.useReferenceImage ? 'translate-x-7' : 'translate-x-1'}`} />
                    </button>
                </section>
            </div>

            {/* Footer Progress & Actions */}
            <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-1">Progresso</span>
                    <span className="text-white font-bold text-xl">25%</span>
                </div>

                <div className="flex items-center gap-6">
                    <button className="text-white font-bold hover:text-gray-300 transition-colors">
                        Voltar
                    </button>
                    <button
                        onClick={onNext}
                        className="flex items-center gap-2 bg-gv-accent hover:bg-pink-500 text-white px-8 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                    >
                        Próximo <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
