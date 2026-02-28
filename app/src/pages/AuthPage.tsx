import { supabase } from '../lib/supabase';
import { Mail, Chrome } from 'lucide-react';
import { useState } from 'react';

export function AuthPage() {
    const [email, setEmail] = useState('');

    const signInWithGoogle = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
        });
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gv-dark/95 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-gv-card p-10 rounded-3xl border border-white/10 shadow-2xl animate-in zoom-in-95 duration-500">

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Bem-vindo(a)</h2>
                    <p className="text-gray-400">Entre na sua conta para salvar seus prompts na nuvem.</p>
                </div>

                <button
                    onClick={signInWithGoogle}
                    className="w-full mb-6 flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-900 font-bold py-3.5 px-6 rounded-full transition-all hover:scale-[1.02] shadow-lg"
                >
                    <Chrome size={20} className="text-blue-500" /> Continuar com Google
                </button>

                <div className="relative flex py-5 items-center">
                    <div className="flex-grow border-t border-white/10"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-500 text-sm font-medium">Ou email invisível</span>
                    <div className="flex-grow border-t border-white/10"></div>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="relative">
                        <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gv-dark border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gv-accent focus:ring-1 focus:ring-gv-accent transition-all"
                        />
                    </div>
                    <button className="w-full bg-gv-accent/10 border border-gv-accent/30 hover:bg-gv-accent/20 text-gv-accent font-bold py-3.5 px-6 rounded-xl transition-all">
                        Enviar link mágico
                    </button>
                </div>

            </div>
        </div>
    );
}
