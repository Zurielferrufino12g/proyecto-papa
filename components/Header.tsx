
import React from 'react';

interface HeaderProps {
  t: any;
}

const Header: React.FC<HeaderProps> = ({ t }) => {
  return (
    <header className="h-20 border-b border-white/5 bg-black/60 backdrop-blur-md flex items-center justify-between px-6 lg:px-10 z-30 sticky top-0">
      <div className="md:hidden flex items-center gap-3 text-white">
        <span className="material-symbols-outlined">menu</span>
        <span className="font-bold text-lg font-display">SmartWater</span>
      </div>
      
      <div className="hidden md:flex flex-col">
        <h1 className="text-white text-xl font-bold font-display tracking-tight">
          {t.welcome} <span className="inline-block animate-bounce">👋</span>
        </h1>
        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {t.sync_now}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="size-10 rounded-full bg-white/5 text-gray-400 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all relative group">
          <span className="material-symbols-outlined text-[20px] group-hover:rotate-12 transition-transform">notifications</span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full ring-2 ring-black animate-pulse"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/5">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white font-display">Alex Morgan</p>
            <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Premium</p>
          </div>
          <div 
            className="size-10 rounded-full bg-cover bg-center ring-2 ring-white/5 hover:ring-primary transition-all cursor-pointer"
            style={{ backgroundImage: `url('https://picsum.photos/id/64/100/100')` }}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
