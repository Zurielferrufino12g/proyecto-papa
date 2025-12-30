
import React from 'react';
import { PricingRule } from '../types';

interface HistoryViewProps {
  t: any;
  currency: string;
  pricingRules: PricingRule[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ t, currency, pricingRules }) => {
  const currentMonthIdx = 9; // Octubre as current for demo
  
  return (
    <div className="flex flex-col gap-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-white text-3xl md:text-5xl font-black leading-tight tracking-tight font-display">
            Historial de Tarifas Mensuales
          </h1>
          <p className="text-gray-400 text-base mt-2 max-w-xl">
            Gestione sus costos de agua y revise el histórico de conversiones mensuales de manera dinámica.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#1a1a1a] rounded-lg p-1.5 border border-[#333] shadow-lg">
          <span className="text-[10px] font-bold uppercase text-gray-500 px-2 tracking-widest">Año:</span>
          <select className="bg-transparent text-white text-sm font-bold border-none focus:ring-0 cursor-pointer outline-none">
            <option>2023</option>
            <option>2022</option>
          </select>
        </div>
      </div>

      <div className="flex items-start gap-4 p-5 bg-blue-600/10 border border-blue-600/20 rounded-xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
        <div className="p-2 bg-blue-600/10 rounded-lg">
          <span className="material-symbols-outlined text-blue-500 text-xl">info</span>
        </div>
        <div>
          <h4 className="text-gray-200 font-bold text-sm font-display">Nota Importante</h4>
          <p className="text-gray-400 text-sm font-medium leading-relaxed">
            Los cambios de precio solo afectan al mes seleccionado y no modifican los meses anteriores.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Current Month Highlight */}
        <div className="glass-card rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,107,0,0.2)] border-primary/20 transform hover:-translate-y-1 transition-all duration-300">
           <div className="bg-gradient-to-br from-primary via-orange-600 to-orange-700 p-8 text-white relative">
             <div className="absolute -right-10 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
             <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
               <div className="md:col-span-4">
                 <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-4xl font-bold font-display tracking-tight">Octubre</h3>
                    <span className="bg-white/20 backdrop-blur-md border border-white/40 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">Actual</span>
                 </div>
                 <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
                    <span className="material-symbols-outlined text-sm">calendar_today</span> 1 Oct - 31 Oct, 2023
                 </div>
               </div>
               <div className="md:col-span-3 flex flex-col md:items-end">
                  <span className="text-xs font-bold uppercase text-white/60 mb-1">Tarifa Base</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black font-display tracking-tight">7.00</span>
                    <span className="text-xl font-medium opacity-90">{currency}</span>
                  </div>
               </div>
               <div className="md:col-span-3 flex justify-center">
                  <div className="bg-black/20 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10 flex items-center gap-4">
                    <span className="material-symbols-outlined text-white">water_drop</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-white/70">Conversión</span>
                      <span className="font-bold text-base tracking-wide">7 {currency} = 5 L</span>
                    </div>
                  </div>
               </div>
               <div className="md:col-span-2 flex justify-end">
                 <button className="bg-white text-orange-600 font-bold py-3 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm">
                   <span className="material-symbols-outlined text-lg">edit</span> Editar
                 </button>
               </div>
             </div>
           </div>
        </div>

        {/* Past Months */}
        {pricingRules.slice(0, 9).reverse().map((rule, idx) => (
          <div 
            key={idx}
            className="group glass-card hover:bg-white/5 transition-all p-5 md:px-8 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center rounded-xl border-white/5"
          >
            <div className="md:col-span-4 flex items-center gap-4">
              <div className="size-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-primary transition-colors border border-white/5">
                <span className="material-symbols-outlined">history</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-100 font-display group-hover:text-primary transition-colors">{rule.month}</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">1 - 30 Sep</p>
              </div>
            </div>
            <div className="md:col-span-3 md:text-right border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
               <span className="text-xl font-bold text-gray-200 font-display">{rule.cost.toFixed(2)} <span className="text-sm text-gray-500">{currency}</span></span>
            </div>
            <div className="md:col-span-3 flex justify-center">
               <div className="flex items-center gap-2 text-sm font-medium text-gray-400 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full group-hover:border-white/10">
                 <span className="material-symbols-outlined text-sm">water_drop</span>
                 {rule.cost} {currency} = {rule.equivalentVolume} L
               </div>
            </div>
            <div className="md:col-span-2 flex items-center justify-end gap-4">
               <span className="bg-white/5 text-gray-500 text-[10px] font-bold px-3 py-1 rounded border border-white/5 uppercase tracking-widest">{t.closed}</span>
               <span className="material-symbols-outlined text-gray-600 group-hover:text-white transition-transform group-hover:translate-x-1">chevron_right</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
