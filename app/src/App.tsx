import { Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { LandingPage } from './pages/LandingPage';
import { WizardPage } from './pages/WizardPage';
import { AuthPage } from './pages/AuthPage';

function App() {
    return (
        <div className="min-h-screen bg-gv-dark text-white font-sans selection:bg-gv-accent selection:text-white">
            <Header />
            <main className="pt-16">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/create" element={<WizardPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
                </Routes>
            </main>
        </div>
    );
}

export default App;
