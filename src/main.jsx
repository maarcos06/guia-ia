import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from '../Home.jsx';
import IaLocalSection from './components/Sections/IaLocalSection.jsx';
import HerramientasSection from './components/Sections/HerramientasSection.jsx';
import Prompts from './pages/Prompts.jsx';
import GanarDinero from './pages/GanarDinero.jsx';
import Metodologia from './pages/Metodologia.jsx';
import { Home, Server, MessageSquare, Wrench, TrendingUp } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Barra de navegación global
const Navigation = () => {
  const location = useLocation();
  
  return (
    <>
      {/* Desktop Navigation (Unchanged) */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-black/70 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-white font-semibold tracking-tight text-lg">
            Masteriza la IA
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm text-neutral-400 hover:text-white transition-colors">Inicio</Link>
            <Link to="/ia-local" className="text-sm text-neutral-400 hover:text-white transition-colors">IA Local</Link>
            <Link to="/prompts" className="text-sm text-neutral-400 hover:text-white transition-colors">Prompts</Link>
            <Link to="/herramientas" className="text-sm text-neutral-400 hover:text-white transition-colors">Herramientas</Link>
            <Link to="/ganar-dinero" className="text-sm text-neutral-400 hover:text-white transition-colors">Ganar Dinero</Link>
          </nav>
        </div>
      </header>

      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 px-4 py-4 backdrop-blur-xl bg-black/80 border-b border-white/10 flex justify-center items-center">
        <Link to="/" className="text-white font-semibold tracking-tight text-base">
          Masteriza la IA
        </Link>
      </header>

      {/* Mobile Bottom Navigation (App-like) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-2xl bg-black/85 border-t border-white/10 pb-safe pt-2 px-2 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-around pb-2">
          <Link to="/" className={`flex flex-col items-center p-2 rounded-xl transition-all ${location.pathname === '/' ? 'text-white' : 'text-neutral-500'}`}>
            <Home className="w-6 h-6 mb-1" strokeWidth={location.pathname === '/' ? 2.5 : 2} />
            <span className="text-[10px] font-medium tracking-wide">Inicio</span>
          </Link>
          <Link to="/ia-local" className={`flex flex-col items-center p-2 rounded-xl transition-all ${location.pathname === '/ia-local' ? 'text-sky-400' : 'text-neutral-500'}`}>
            <Server className="w-6 h-6 mb-1" strokeWidth={location.pathname === '/ia-local' ? 2.5 : 2} />
            <span className="text-[10px] font-medium tracking-wide">Local</span>
          </Link>
          <Link to="/prompts" className={`flex flex-col items-center p-2 rounded-xl transition-all ${location.pathname === '/prompts' ? 'text-[#D97757]' : 'text-neutral-500'}`}>
            <MessageSquare className="w-6 h-6 mb-1" strokeWidth={location.pathname === '/prompts' ? 2.5 : 2} />
            <span className="text-[10px] font-medium tracking-wide">Prompts</span>
          </Link>
          <Link to="/herramientas" className={`flex flex-col items-center p-2 rounded-xl transition-all ${location.pathname === '/herramientas' ? 'text-emerald-400' : 'text-neutral-500'}`}>
            <Wrench className="w-6 h-6 mb-1" strokeWidth={location.pathname === '/herramientas' ? 2.5 : 2} />
            <span className="text-[10px] font-medium tracking-wide">Tools</span>
          </Link>
          <Link to="/ganar-dinero" className={`flex flex-col items-center p-2 rounded-xl transition-all ${location.pathname === '/ganar-dinero' ? 'text-amber-400' : 'text-neutral-500'}`}>
            <TrendingUp className="w-6 h-6 mb-1" strokeWidth={location.pathname === '/ganar-dinero' ? 2.5 : 2} />
            <span className="text-[10px] font-medium tracking-wide">Ingresos</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Navigation />
      <div className="pt-16 pb-24 md:pt-0 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ia-local" element={<IaLocalSection />} />
          <Route path="/prompts" element={<Prompts />} />
          <Route path="/herramientas" element={<HerramientasSection />} />
          <Route path="/ganar-dinero" element={<GanarDinero />} />
          <Route path="/metodologia" element={<Metodologia />} />
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
)
