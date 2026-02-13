
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  showTrend?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, showTrend }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <div>
          <span className="text-3xl font-black dark:text-white">{value}</span>
          {unit && <span className="text-xs text-slate-500 font-bold ml-1 uppercase">{unit}</span>}
        </div>
        {showTrend && (
          <div className="bg-emerald-100 dark:bg-emerald-900/30 p-1.5 rounded-lg">
            <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-lg leading-none">trending_up</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
