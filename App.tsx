
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import { ViewType } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>(ViewType.PANEL);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const renderContent = () => {
    switch (activeView) {
      case ViewType.PANEL:
        return <Dashboard />;
      case ViewType.FLOTA:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-slate-400">
            <span className="material-symbols-outlined text-6xl mb-4">local_shipping</span>
            <p className="font-bold uppercase tracking-widest text-sm text-center px-8">Módulo de Gestión de Flota</p>
            <p className="text-xs mt-2">Próximamente disponible</p>
          </div>
        );
      case ViewType.METRICAS:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-slate-400">
            <span className="material-symbols-outlined text-6xl mb-4">analytics</span>
            <p className="font-bold uppercase tracking-widest text-sm text-center px-8">Módulo de Analítica Avanzada</p>
            <p className="text-xs mt-2">Próximamente disponible</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative flex flex-col pb-24 shadow-2xl bg-[#f4f6f8] dark:bg-[#0f172a]">
      <Header />
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        {renderContent()}
      </main>
      <BottomNav 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onToggleTheme={toggleTheme} 
      />
    </div>
  );
};

export default App;
