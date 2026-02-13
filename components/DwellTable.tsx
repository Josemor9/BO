
import React from 'react';
import { TableRow } from '../types';

const rows: TableRow[] = [
  { range: '+24 hrs', ftvm: 0, dlg: 0, status: 'red' },
  { range: '12 - 24 hrs', ftvm: 0, dlg: 0, status: 'amber' },
  { range: '-12 hrs', ftvm: 11, dlg: 7, status: 'emerald' },
];

const DwellTable: React.FC = () => {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
        <h3 className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest">Estatus por Tiempo (Dwell)</h3>
        <span className="text-[10px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded border border-slate-100 dark:border-slate-800">OBJETIVO 12:00</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-900/50">
              <th className="px-5 py-3 font-bold text-slate-500 uppercase tracking-wider">Rango Tiempo</th>
              <th className="px-5 py-3 font-bold text-slate-500 uppercase tracking-wider text-center">FTVM</th>
              <th className="px-5 py-3 font-bold text-slate-500 uppercase tracking-wider text-center">DLG</th>
              <th className="px-5 py-3 font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-5 py-4 font-black text-slate-700 dark:text-slate-300">{row.range}</td>
                <td className="px-5 py-4 text-center font-bold dark:text-slate-200">{row.ftvm}</td>
                <td className="px-5 py-4 text-center font-bold dark:text-slate-200">{row.dlg}</td>
                <td className="px-5 py-4 text-center">
                  <span className={`inline-block w-3 h-3 rounded-full shadow-lg ${
                    row.status === 'red' ? 'bg-red-500 shadow-red-200 dark:shadow-red-900/20' :
                    row.status === 'amber' ? 'bg-amber-400 shadow-amber-200 dark:shadow-amber-900/20' :
                    'bg-emerald-500 shadow-emerald-200 dark:shadow-emerald-900/20'
                  }`}></span>
                </td>
              </tr>
            ))}
            <tr className="bg-slate-50/80 dark:bg-slate-900/40">
              <td className="px-5 py-4 font-black text-slate-400 uppercase italic">Fuera de tiempo</td>
              <td className="px-5 py-4 text-center font-black text-xl dark:text-white">0%</td>
              <td className="px-5 py-4 text-center font-black text-xl dark:text-white">0%</td>
              <td className="px-5 py-4"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DwellTable;
