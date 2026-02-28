import { Link } from 'react-router-dom';
import { Zap, User } from 'lucide-react';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-gv-dark/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 z-50">
            <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gv-accent to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(255,0,127,0.5)] group-hover:shadow-[0_0_25px_rgba(255,0,127,0.7)] transition-shadow">
                    <Zap size={18} className="text-white fill-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">PromptVision</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
                <Link to="/explore" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Explorar</Link>
                <Link to="/dashboard" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Meus Prompts</Link>
                <Link to="/tutorials" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Tutoriais</Link>
            </nav>

            <div className="flex items-center gap-4">
                <Link to="/create" className="text-sm font-bold bg-gv-accent hover:bg-pink-500 text-white px-5 py-2 rounded-full transition-colors shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_20px_rgba(255,0,127,0.5)]">
                    Novo Prompt
                </Link>
                <button className="w-10 h-10 rounded-full bg-gv-card border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors overflow-hidden">
                    <User size={18} className="text-gray-400" />
                </button>
            </div>
        </header>
    );
}
