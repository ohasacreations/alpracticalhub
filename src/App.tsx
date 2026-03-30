import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from '../src/components/Dashboard';
import LanguagePage from "../src/components/LanguagePage";
import PaperPage from "../src/components/PaperPage";
import { BookOpen } from 'lucide-react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans relative selection:bg-emerald-500/30">
        {/* Global background gradient */}
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-zinc-950 -z-10" />

        <header className="border-b border-zinc-800/50 bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-emerald-400 hover:text-emerald-300 transition-colors group">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="tracking-tight">ALPracticalHub</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-zinc-400">
              <Link to="/" className="hover:text-emerald-400 transition-colors">Dashboard</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full relative z-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/:langId" element={<LanguagePage />} />
            <Route path="/:langId/:yearId" element={<PaperPage />} />
          </Routes>
        </main>

        <footer className="border-t border-zinc-800/50 py-8 text-center text-zinc-500 text-sm relative z-10 bg-zinc-950/50 backdrop-blur-sm">
          <p className="flex items-center justify-center gap-2">
            &copy; Hasindu Ohasa 2026
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </p>
        </footer>
      </div>
    </Router>
  );
}
