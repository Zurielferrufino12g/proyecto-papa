
import React from 'react';
import { Language, Currency, PricingRule } from '../types';

interface SettingsViewProps {
  t: any;
  lang: Language;
  setLang: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  pricingRules: PricingRule[];
  setPricingRules: (rules: PricingRule[]) => void;
  sensorIP: string;
  setSensorIP: (ip: string) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ 
  t, lang, setLang, currency, setCurrency, pricingRules, setPricingRules, sensorIP, setSensorIP 
}) => {
  return (
    <div className="flex flex-col gap-8 animate-fadeIn">
      <h1 className="text-white text-3xl md:text-5xl font-black tracking-tight font-display">Configuración</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Conexión Hardware */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5">
          <div className="flex items-center gap-4 mb-8">
             <div className="p-3 bg-primary/10 text-primary rounded-2xl">
               <span className="material-symbols-outlined">router</span>
             </div>
             <h2 className="text-xl font-bold text-white font-display">Vínculo con ESP32</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Dirección IP Local</label>
              <input 
                type="text" 
                value={sensorIP}
                onChange={(e) => setSensorIP(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono"
                placeholder="Ej: 192.168.1.50"
              />
            </div>
            <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
               <p className="text-sm text-blue-400">Verifica la IP en el monitor serie de Arduino IDE al conectar el ESP32.</p>
            </div>
          </div>
        </div>

        {/* Idioma y Moneda */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5">
          <div className="flex items-center gap-4 mb-8">
             <div className="p-3 bg-white/5 text-slate-400 rounded-2xl">
               <span className="material-symbols-outlined">language</span>
             </div>
             <h2 className="text-xl font-bold text-white font-display">Preferencias</h2>
          </div>
          <div className="flex gap-4">
             <button onClick={() => setLang('es')} className={`flex-1 py-4 rounded-xl border font-bold ${lang === 'es' ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}>Español</button>
             <button onClick={() => setLang('en')} className={`flex-1 py-4 rounded-xl border font-bold ${lang === 'en' ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}>English</button>
             <button onClick={() => setLang('pt')} className={`flex-1 py-4 rounded-xl border font-bold ${lang === 'pt' ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}>Português</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
