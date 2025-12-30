
import React, { useState, useEffect } from 'react';

interface DashboardViewProps {
  t: any;
  currency: string;
  sensorIP: string;
}

const DashboardView: React.FC<DashboardViewProps> = ({ t, currency, sensorIP }) => {
  const [realData, setRealData] = useState({ flowRate: 0, totalLiters: 0 });
  const [status, setStatus] = useState<'online' | 'offline'>('offline');

  useEffect(() => {
    if (!sensorIP) return;

    const fetchData = async () => {
      try {
        const response = await fetch(`http://${sensorIP}/data`, { 
          mode: 'cors',
          signal: AbortSignal.timeout(1500) 
        });
        const data = await response.json();
        setRealData(data);
        setStatus('online');
      } catch (error) {
        setStatus('offline');
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, [sensorIP]);

  // REGLA VISUAL: Naranja para mes activo, Azul Marino para otros
  const stats = [
    { label: t.today, val: (realData.totalLiters * 0.1).toFixed(2), unit: 'L', cost: (realData.totalLiters * 0.1 * 0.5).toFixed(2), icon: 'today', color: 'navy' },
    { label: t.week, val: (realData.totalLiters * 0.7).toFixed(2), unit: 'L', cost: (realData.totalLiters * 0.7 * 0.5).toFixed(2), icon: 'date_range', color: 'navy' },
    { label: t.current_month, val: realData.totalLiters.toFixed(2), unit: 'L', cost: (realData.totalLiters * 0.5).toFixed(2), icon: 'calendar_today', active: true, color: 'orange' },
    { label: t.year, val: (realData.totalLiters * 12).toFixed(2), unit: 'L', cost: (realData.totalLiters * 12 * 0.5).toFixed(2), icon: 'event_note', color: 'navy' },
  ];

  return (
    <div className="flex flex-col gap-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight mb-2 font-display">{t.consumption_board}</h2>
          <p className="text-gray-400 font-light">
            {status === 'online' ? '📡 Monitoreo en tiempo real activo' : '⚠️ Buscando conexión con ESP32...'}
          </p>
        </div>
        <div className={`px-5 py-2 rounded-full border flex items-center gap-3 ${status === 'online' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-red-500/10 border-red-500/30 text-red-500'}`}>
           <span className="material-symbols-outlined">{status === 'online' ? 'sensors' : 'sensors_off'}</span>
           <span className="text-sm font-bold uppercase tracking-widest">{status === 'online' ? 'Conectado' : 'Sin Señal'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div 
            key={idx}
            className={`glass-card rounded-[2rem] p-8 flex flex-col justify-between transition-all duration-500 border ${
              s.active 
                ? 'bg-gradient-to-br from-primary to-primary-dark shadow-[0_20px_50px_rgba(255,107,0,0.25)] -translate-y-4 border-white/20' 
                : 'bg-navy-dark/40 border-white/5 hover:bg-navy-dark/60'
            }`}
          >
            <div className="flex justify-between items-start mb-8">
              <div className={`p-3 rounded-2xl ${s.active ? 'bg-white/20 text-white' : 'bg-blue-900/40 text-blue-400 border border-blue-800/50'}`}>
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-white' : 'text-slate-500'}`}>
                {s.label}
              </span>
            </div>
            <div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-black font-display text-white">{s.val}</span>
                <span className={`text-sm font-bold ${s.active ? 'text-white/70' : 'text-slate-500'}`}>{s.unit}</span>
              </div>
              <div className={`flex justify-between items-center px-4 py-2 rounded-xl ${s.active ? 'bg-black/20' : 'bg-black/40'}`}>
                <span className="text-[10px] font-bold text-slate-500">COSTO</span>
                <span className={`font-bold ${s.active ? 'text-white' : 'text-primary'}`}>{currency} {s.cost}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-[2.5rem] p-10 border border-white/5 bg-gradient-to-r from-blue-900/10 to-transparent">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <div className="p-6 bg-primary/10 rounded-3xl border border-primary/20">
               <span className="material-symbols-outlined text-primary text-6xl animate-pulse">water_drop</span>
            </div>
            <div>
              <h3 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-2">Flujo Actual (Sensor YF-B3)</h3>
              <div className="flex items-baseline gap-2">
                 <span className="text-7xl font-black text-white font-display leading-none">{realData.flowRate.toFixed(1)}</span>
                 <span className="text-xl font-bold text-primary uppercase">L/min</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/3 space-y-2">
             <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-primary transition-all duration-1000"
                  style={{ width: `${Math.min((realData.flowRate / 15) * 100, 100)}%` }}
                ></div>
             </div>
             <p className="text-[10px] text-slate-500 font-bold text-center uppercase tracking-widest">Capacidad de flujo del sensor</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
