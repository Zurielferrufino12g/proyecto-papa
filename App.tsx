
import React, { useState } from 'react';
import { View, Language, Currency, PricingRule } from './types';
import { translations } from './translations';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import AnalysisView from './components/AnalysisView';
import SettingsView from './components/SettingsView';
import HistoryView from './components/HistoryView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Dashboard);
  const [lang, setLang] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('Bs');
  const [sensorIP, setSensorIP] = useState<string>('192.168.1.100');
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([
    { month: 'Enero', cost: 6.5, equivalentVolume: 5 },
    { month: 'Febrero', cost: 6.0, equivalentVolume: 5 },
    { month: 'Marzo', cost: 6.5, equivalentVolume: 5 },
    { month: 'Abril', cost: 7.0, equivalentVolume: 5 },
    { month: 'Mayo', cost: 7.0, equivalentVolume: 5 },
    { month: 'Junio', cost: 6.0, equivalentVolume: 5 },
    { month: 'Julio', cost: 6.5, equivalentVolume: 5 },
    { month: 'Agosto', cost: 6.5, equivalentVolume: 5 },
    { month: 'Septiembre', cost: 7.0, equivalentVolume: 5 },
    { month: 'Octubre', cost: 7.0, equivalentVolume: 5 },
    { month: 'Noviembre', cost: 6.5, equivalentVolume: 5 },
    { month: 'Diciembre', cost: 6.5, equivalentVolume: 5 },
  ]);

  const t = translations[lang];

  const renderView = () => {
    switch (currentView) {
      case View.Dashboard:
        return <DashboardView t={t} currency={currency} sensorIP={sensorIP} />;
      case View.Analysis:
        return <AnalysisView t={t} currency={currency} />;
      case View.Settings:
        return (
          <SettingsView 
            t={t} 
            lang={lang} 
            setLang={setLang} 
            currency={currency} 
            setCurrency={setCurrency} 
            pricingRules={pricingRules}
            setPricingRules={setPricingRules}
            sensorIP={sensorIP}
            setSensorIP={setSensorIP}
          />
        );
      case View.History:
        return <HistoryView t={t} currency={currency} pricingRules={pricingRules} />;
      default:
        return <DashboardView t={t} currency={currency} sensorIP={sensorIP} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-dark text-slate-200">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        t={t} 
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden z-10">
        <Header t={t} />
        <div className="flex-1 overflow-y-auto p-4 lg:p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
