import { ArrowRight, Copy, Download, RefreshCw, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
// import { supabase } from '../../lib/supabase';

interface Props {
    data: any;
    onPrev: () => void;
    stepNum: number;
    totalSteps: number;
}

export function WizardStep8({ data, onPrev, stepNum, totalSteps }: Props) {
    const [copied, setCopied] = useState(false);
    const [targetAi, setTargetAi] = useState('Midjourney');
    const [generatedPrompt, setGeneratedPrompt] = useState('');
    // const [isLoading, setIsLoading] = useState(false);
    // const [error, setError] = useState('');

    const generateAIMagicPrompt = (aiTool: string) => {
        // IA DESATIVADA TEMPORARIAMENTE
        // Antes chamava a Edge Function 'generate-prompt' com a IA.
        // Agora apenas concatena as respostas para montar o prompt.
        /*
        setIsLoading(true);
        setError('');
        try {
            const { data: result, error: fnError } = await supabase.functions.invoke('generate-prompt', {
                body: { promptData: data, targetAi: aiTool }
            });

            if (fnError) throw fnError;
            if (result?.error) throw new Error(result.error);

            setGeneratedPrompt(result.generatedPrompt);
        } catch (err: any) {
            console.error('Error generating prompt:', err);
            setError(err.message || 'Erro ao gerar o prompt. Verifique suas chaves no .env.local');
        } finally {
            setIsLoading(false);
        }
        */

        // Gera o prompt juntando todas as respostas do wizard
        const parts = Object.values(data)
            .filter((val) => val !== undefined && val !== null && val !== '')
            .join(', ');
        setGeneratedPrompt(`[${aiTool}] ${parts}`);
    };

    // Gera o prompt ao carregar e quando o targetAi mudar
    useEffect(() => {
        generateAIMagicPrompt(targetAi);
    }, [targetAi]);

    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-500">

            <div className="mb-2">
                <span className="text-xs font-bold text-gv-accent tracking-widest uppercase">
                    Passo {stepNum} de {totalSteps}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-4xl font-black text-white tracking-tight">Exportar Prompt</h2>
                <span className="text-gv-accent font-bold text-sm bg-gv-accent/10 px-3 py-1 rounded-full border border-gv-accent/20">
                    100% concluído
                </span>
            </div>

            <p className="text-gray-400 mb-10 max-w-3xl text-lg">
                Seu prompt está pronto! As 8 etapas foram processadas e otimizadas para garantir a melhor renderização possível.
            </p>

            <div className="flex gap-4 mb-8">
                {['Midjourney', 'DALL-E 3', 'Stable Diffusion', 'Gemini'].map((tool) => (
                    <button
                        key={tool}
                        onClick={() => setTargetAi(tool)}
                        className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${targetAi === tool
                            ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                            : 'bg-gv-card text-gray-400 border border-white/5 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        {tool}
                    </button>
                ))}
            </div>

            <div className="relative bg-gv-card border border-white/10 rounded-3xl p-8 flex-1 group shadow-xl flex flex-col justify-center min-h-[200px]">
                {/* isLoading e error desativados enquanto IA está comentada */}
                {(
                    <>
                        <p className="text-xl text-gray-200 leading-relaxed font-mono whitespace-pre-wrap">
                            {generatedPrompt}
                        </p>

                        <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => generateAIMagicPrompt(targetAi)}
                                className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors"
                                title="Gerar Variação Magica"
                            >
                                <RefreshCw size={20} />
                            </button>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(generatedPrompt);
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 2000);
                                }}
                                className={`p-3 rounded-full text-white transition-all shadow-lg ${copied ? 'bg-green-500 scale-110' : 'bg-gv-accent hover:bg-pink-500'}`}
                                title="Copiar Prompt"
                            >
                                {copied ? <Check size={20} /> : <Copy size={20} />}
                            </button>
                        </div>

                        {copied && (
                            <div className="absolute -top-12 right-0 bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-lg animate-in slide-in-from-bottom-2 fade-in duration-200">
                                Prompt copiado!
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Footer Actions */}
            <div className="mt-16 pt-8 border-t border-white/10 flex items-center justify-between">
                <button
                    onClick={onPrev}
                    className="text-white font-bold hover:text-gray-300 transition-colors flex items-center gap-2 px-6 py-3 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10"
                >
                    &larr; Voltar
                </button>

                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-transparent border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold transition-all">
                        Salvar no Histórico <Download size={20} />
                    </button>
                    <button onClick={() => window.location.reload()} className="flex items-center gap-2 bg-gv-accent hover:bg-pink-500 text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,127,0.4)]">
                        Novo Prompt <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
