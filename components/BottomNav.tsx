
import React from 'react';
import { ViewType } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  onToggleTheme: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, onToggleTheme }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 pt-3 pb-8 flex justify-between items-center z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => setActiveView(ViewType.PANEL)}
        className={`flex flex-col items-center transition-all duration-200 ${activeView === ViewType.PANEL ? 'text-accent' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeView === ViewType.PANEL ? 'font-bold' : ''}`}>dashboard</span>
        <span className="text-[10px] mt-1 font-black uppercase tracking-tighter">Panel</span>
      </button>

      <button 
        onClick={() => setActiveView(ViewType.FLOTA)}
        className={`flex flex-col items-center transition-all duration-200 ${activeView === ViewType.FLOTA ? 'text-accent' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeView === ViewType.FLOTA ? 'font-bold' : ''}`}>local_shipping</span>
        <span className="text-[10px] mt-1 font-black uppercase tracking-tighter">Flota</span>
      </button>

      <button 
        onClick={() => setActiveView(ViewType.METRICAS)}
        className={`flex flex-col items-center transition-all duration-200 ${activeView === ViewType.METRICAS ? 'text-accent' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeView === ViewType.METRICAS ? 'font-bold' : ''}`}>analytics</span>
        <span className="text-[10px] mt-1 font-black uppercase tracking-tighter">Métricas</span>
      </button>

      <button 
        onClick={onToggleTheme}
        className="flex flex-col items-center text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-white transition-all duration-200"
      >
        <span className="material-symbols-outlined">contrast</span>
        <span className="text-[10px] mt-1 font-black uppercase tracking-tighter">Modo</span>
      </button>
    </nav>
  );
};

export default BottomNav;
