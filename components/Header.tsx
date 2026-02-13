
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-5 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-1">
        <h1 className="text-xl font-extrabold tracking-tight dark:text-white">Advanced Fleet Dashboard</h1>
        <span className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors">notifications</span>
      </div>
      <div className="flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">En Tiempo Real • Cumplimiento DLG</p>
      </div>
    </header>
  );
};

export default Header;
