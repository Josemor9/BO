
import React from 'react';
import { DayData } from '../types';

const data: DayData[] = [
  { day: 'D1', value: 25, total: 40 },
  { day: 'D2', value: 55, total: 65 },
  { day: 'D3', value: 92, total: 95 },
  { day: 'D4', value: 30, total: 70 },
  { day: 'D5', value: 85, total: 85 },
  { day: 'D6', value: 92, total: 92 },
  { day: 'D7', value: 100, total: 100 },
];

const BarChartCard: React.FC = () => {
  return (
    <section className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest">Cumplimiento Histórico DLG</h2>
        <div className="flex items-center space-x-3 text-[9px] font-bold uppercase">
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-sm bar-3d-gradient mr-1.5"></span> Logrado
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 rounded-sm bg-slate-100 dark:bg-slate-700 mr-1.5 border border-slate-200 dark:border-slate-600"></span> Pendiente
          </div>
        </div>
      </div>

      <div className="relative h-48 flex items-end justify-between space-x-2 px-2 mb-4">
        {/* Target Line at 90% */}
        <div className="absolute left-0 right-0 h-[2px] border-t-2 border-dashed border-slate-300 dark:border-slate-600 z-10 pointer-events-none" style={{ bottom: '90%' }}>
          <span className="absolute right-0 -top-5 text-[9px] font-black text-slate-400 bg-white dark:bg-slate-800 px-1 rounded">META 90%</span>
        </div>

        {data.map((item, idx) => (
          <div key={idx} className="flex-1 flex flex-col justify-end items-center group h-full">
            <div 
              className="w-full bg-slate-100 dark:bg-slate-700 rounded-full relative overflow-hidden transition-all duration-500" 
              style={{ height: `${item.total}%` }}
            >
              <div 
                className="absolute bottom-0 w-full bar-3d-gradient rounded-full transition-all duration-700" 
                style={{ height: `${(item.value / item.total) * 100}%` }}
              ></div>
              
              {/* Highlight specific values shown in the reference image */}
              {(item.day === 'D3' || item.day === 'D7') && (
                <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-black ${item.day === 'D7' ? 'text-emerald-500' : 'text-accent'}`}>
                  {item.value}%
                </div>
              )}
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-2">{item.day}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 dark:border-slate-700 pt-4 mt-2 grid grid-cols-2 gap-4">
        <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl">
          <span className="text-[9px] text-slate-400 font-bold block uppercase mb-1">Cump. Promedio</span>
          <span className="text-3xl font-black text-slate-800 dark:text-white leading-tight">94.2%</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl">
          <span className="text-[9px] text-slate-400 font-bold block uppercase mb-1">Eficiencia Total</span>
          <span className="text-3xl font-black text-accent leading-tight">100%</span>
        </div>
      </div>
    </section>
  );
};

export default BarChartCard;
