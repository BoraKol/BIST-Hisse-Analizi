
'use client';

import { Globe, Loader2 } from 'lucide-react';

interface TechnicalSnapshotProps {
  isDataFetching: boolean;
  technicalData: string;
}

export function TechnicalSnapshot({ isDataFetching, technicalData }: TechnicalSnapshotProps) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden transition-all hover:border-white/10">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2">
          <Globe className="w-4 h-4 text-accent" /> Teknik Görünüm
        </h3>
        {!isDataFetching && technicalData && (
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
        )}
      </div>
      <div className="bg-slate-950/40 rounded-2xl p-5 border border-white/[0.05] font-mono text-[11px] text-blue-200/80 leading-relaxed whitespace-pre-wrap min-h-[100px] flex items-center justify-center">
        {isDataFetching ? (
          <div className="flex flex-col items-center gap-3 opacity-50">
            <Loader2 className="w-5 h-5 animate-spin text-accent" />
            <span className="text-[10px] font-bold tracking-widest">HESAPLANIYOR</span>
          </div>
        ) : (
          <span className="w-full h-full">{technicalData || 'Teknik verileri görmek için hisse seçin.'}</span>
        )}
      </div>
    </div>
  );
}
