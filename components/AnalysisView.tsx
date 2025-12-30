
import React, { useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AnalysisViewProps {
  t: any;
  currency: string;
}

type Period = 'diario' | 'semanal' | 'mensual';

const AnalysisView: React.FC<AnalysisViewProps> = ({ t, currency }) => {
  const [period, setPeriod] = useState<Period>('semanal');

  // Datos reiniciados a 0
  const dailyData = [
    { name: '00:00', value: 0, prev: 0 }, { name: '04:00', value: 0, prev: 0 },
    { name: '08:00', value: 0, prev: 0 }, { name: '12:00', value: 0, prev: 0 },
    { name: '16:00', value: 0, prev: 0 }, { name: '20:00', value: 0, prev: 0 },
    { name: '23:00', value: 0, prev: 0 },
  ];

  const weeklyData = [
    { name: 'Sem 1', current: 0, previous: 0 },
    { name: 'Sem 2', current: 0, previous: 0 },
    { name: 'Sem 3', current: 0, previous: 0 },
    { name: 'Sem 4', current: 0, previous: 0 },
  ];

  const monthlyData = [
    { name: 'Ene', value: 0 }, { name: 'Feb', value: 0 },
    { name: 'Mar', value: 0 }, { name: 'Abr', value: 0 },
    { name: 'May', value: 0 }, { name: 'Jun', value: 0 },
    { name: 'Jul', value: 0 }, { name: 'Ago', value: 0 },
    { name: 'Sep', value: 0 }, { name: 'Oct', value: 0, current: true },
    { name: 'Nov', value: 0 }, { name: 'Dic', value: 0 },
  ];

  const renderContent = () => {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] glass-card rounded-[2rem] border-white/5 border-2 border-dashed opacity-40">
        <span className="material-symbols-outlined text-6xl text-gray-700 mb-4">analytics</span>
        <h3 className="text-xl font-bold text-white font-display">Sin datos de análisis</h3>
        <p className="text-gray-500 mt-2">Los gráficos se generarán automáticamente cuando el sensor detecte flujo.</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-white text-3xl md:text-5xl font-bold font-display tracking-tight">Análisis Dinámico</h2>
          <div className="flex items-center gap-3 text-slate-400 mt-2">
             <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary border border-primary/20 uppercase tracking-wider">Modo Escucha</span>
             <p className="text-sm font-medium">Esperando primer pulso del flujómetro...</p>
          </div>
        </div>
        <div className="bg-surface p-1 rounded-xl border border-white/10 flex shadow-lg">
          <button onClick={() => setPeriod('diario')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${period === 'diario' ? 'bg-white/10 text-white font-bold' : 'text-slate-400'}`}>Diario</button>
          <button onClick={() => setPeriod('semanal')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${period === 'semanal' ? 'bg-white/10 text-white font-bold' : 'text-slate-400'}`}>Semanal</button>
          <button onClick={() => setPeriod('mensual')} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${period === 'mensual' ? 'bg-white/10 text-white font-bold' : 'text-slate-400'}`}>Mensual</button>
        </div>
      </div>
      {renderContent()}
    </div>
  );
};

export default AnalysisView;
