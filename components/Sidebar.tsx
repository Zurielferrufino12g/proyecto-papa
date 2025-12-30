
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  t: any;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, t }) => {
  const navItems = [
    { id: View.Dashboard, icon: 'dashboard', label: t.dashboard },
    { id: View.History, icon: 'history', label: t.history },
    { id: View.Analysis, icon: 'analytics', label: t.analysis },
    { id: View.Settings, icon: 'settings', label: t.settings },
  ];

  return (
    <aside className="hidden md:flex w-24 lg:w-72 flex-col border-r border-white/5 bg-black/40 backdrop-blur-md relative z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-4 justify-center lg:justify-start border-b border-white/5">
        <div className="size-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0">
          <span className="material-symbols-outlined text-[24px]">water_drop</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-white hidden lg:block font-display">SmartWater</h2>
      </div>
      
      <nav className="flex-1 flex flex-col gap-3 p-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex items-center gap-4 px-3 lg:px-4 py-3 rounded-xl transition-all group ${
              currentView === item.id 
                ? 'bg-white/5 text-primary border border-primary/20 shadow-[0_0_15px_rgba(255,107,0,0.2)]' 
                : 'text-gray-500 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className={`material-symbols-outlined transition-transform ${currentView === item.id ? 'animate-pulse' : 'group-hover:scale-110'}`}>
              {item.icon}
            </span>
            <span className={`text-sm hidden lg:block ${currentView === item.id ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 hidden lg:block">
        <div className="flex items-center gap-4 px-4 py-3 rounded-xl bg-white/5 border border-white/5">
          <div className="relative">
            <span className="material-symbols-outlined text-emerald-500">router</span>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Estado del Medidor</p>
            <p className="text-sm text-white font-bold">En Línea</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
