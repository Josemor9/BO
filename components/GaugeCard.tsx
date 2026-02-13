
import React from 'react';

interface Metric {
  label: string;
  value: string | number;
  unit?: string;
  highlight?: boolean;
}

interface GaugeCardProps {
  title: string;
  metrics: Metric[];
  percentage: number;
  gaugeLabel: string;
  objective: string;
}

const GaugeCard: React.FC<GaugeCardProps> = ({ title, metrics, percentage, gaugeLabel, objective }) => {
  // SVG Calculations for a semi-circle gauge
  const radius = 35;
  const circumference = Math.PI * radius; // Half circle
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
      <div className="flex justify-between items-center">
        <div className="space-y-4">
          {metrics.map((m, i) => (
            <div key={i}>
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</h3>
              <p className={`text-3xl font-black ${m.highlight ? 'text-accent' : 'text-primary dark:text-white'}`}>
                {m.value} {m.unit && <span className="text-xs font-medium text-slate-400">{m.unit}</span>}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <div className="relative w-32 h-20 flex justify-center items-end overflow-hidden">
            <svg className="w-24 h-24 transform -rotate-180 -translate-y-4">
              {/* Background Arc */}
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={circumference}
                className="text-slate-100 dark:text-slate-700"
              />
              {/* Progress Arc */}
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="text-accent transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
              <span className="text-3xl font-black text-primary dark:text-white leading-none">{percentage}%</span>
            </div>
          </div>
          
          <span className="text-[10px] font-black text-slate-400 uppercase mt-2 mb-1">{gaugeLabel}</span>
          <div className="bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300">Objetivo: {objective}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaugeCard;
