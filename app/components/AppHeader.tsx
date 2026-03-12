'use client';

import { Activity, BarChart3 } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-white/5 no-print">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-accent to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center glow shadow-lg shadow-accent/20 shrink-0">
            <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-base sm:text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 whitespace-nowrap">
              BIST Hisse Analiz
            </h1>
          </div>
        </div>
        <div className="hidden xs:flex items-center gap-2 sm:gap-4 text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">
           <span className="hidden sm:inline">Yapay Zeka Destekli</span>
           <span className="sm:hidden">YZ Destekli</span>
           <span className="w-1 h-1 rounded-full bg-accent/50"></span>
           <span className="hidden sm:inline">Kantitatif Analiz</span>
           <span className="sm:hidden">Kantitatif</span>
        </div>
      </div>
    </header>
  );
}
