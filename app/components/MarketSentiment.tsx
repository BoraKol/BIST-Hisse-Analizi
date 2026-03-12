
'use client';

import { Newspaper, Loader2 } from 'lucide-react';

interface MarketSentimentProps {
  isDataFetching: boolean;
  news: string | null;
}

export function MarketSentiment({ isDataFetching, news }: MarketSentimentProps) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden transition-all hover:border-white/10">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-accent" /> Piyasa Duyarlılığı & KAP
        </h3>
      </div>
      <div className="space-y-4 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
        {isDataFetching ? (
          <div className="flex flex-col items-center gap-3 py-8 opacity-50">
            <Loader2 className="w-5 h-5 animate-spin text-accent" />
            <span className="text-[10px] font-bold tracking-widest">HABERLER ÇEKİLİYOR</span>
          </div>
        ) : news ? (
          news.split('\n\n').map((item, i) => (
            <div key={i} className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 text-[11px] text-slate-300 leading-relaxed relative overflow-hidden group hover:bg-white/[0.05] transition-colors">
              <div className={`absolute top-0 left-0 bottom-0 w-1 ${item.includes('[KAP]') ? 'bg-accent' : 'bg-blue-600'} opacity-70`}></div>
              <span className="relative z-10">{item}</span>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-500 text-[10px] font-bold uppercase tracking-widest italic opacity-50">
            Aktivite tespit edilmedi.
          </div>
        )}
      </div>
    </div>
  );
}
