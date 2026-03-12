
'use client';

import { Calculator, TrendingUp, Loader2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import TickerSelect from './TickerSelect';
import { StockStats } from '@/types';

interface MarketControlProps {
  ticker: string;
  setTicker: (ticker: string) => void;
  price: string;
  isDataFetching: boolean;
  tickerStats: StockStats | null;
  isLoading: boolean;
  handleAnalyze: () => void;
}

export function MarketControl({
  ticker,
  setTicker,
  price,
  isDataFetching,
  tickerStats,
  isLoading,
  handleAnalyze
}: MarketControlProps) {
  return (
    <div className="glass-card rounded-2xl p-8 border border-white/5 h-full relative overflow-hidden active-glow">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 via-blue-500/50 to-transparent"></div>
      
      <div className="relative space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-1 flex items-center gap-2 text-white">
            <Calculator className="w-5 h-5 text-accent" />
            Piyasa Paneli
          </h2>
          <p className="text-xs text-slate-400 font-medium tracking-tight">Canlı verileri senkronize etmek için hisse seçin.</p>
        </div>
        
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Hisse Seçimi</label>
            <TickerSelect value={ticker} onChange={setTicker} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Güncel Fiyat</label>
              <div className="h-14 px-5 bg-white/[0.03] border border-white/10 rounded-2xl text-xl font-black flex items-center font-mono text-white shadow-inner">
                {isDataFetching ? (
                  <div className="w-16 h-4 bg-white/5 animate-pulse rounded"></div>
                ) : (
                  <span className="flex items-baseline gap-1">
                    {price} <span className="text-xs font-bold text-slate-500">₺</span>
                  </span>
                )}
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Günlük Değişim</label>
              <div className={`h-14 px-5 bg-white/[0.03] border border-white/10 rounded-2xl text-xl font-black flex items-center font-mono shadow-inner ${Number(tickerStats?.change) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isDataFetching ? (
                  <div className="w-16 h-4 bg-white/5 animate-pulse rounded"></div>
                ) : (
                  <span className="flex items-center gap-1">
                    {tickerStats?.change || '0.00'}%
                    {tickerStats?.change && (
                      Number(tickerStats.change) >= 0 ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: '52H En Yüksek', value: tickerStats?.high52 },
              { label: '52H En Düşük', value: tickerStats?.low52 },
              { label: 'Hacim', value: tickerStats?.volume },
              { label: 'Piyasa Değeri', value: tickerStats?.marketCap }
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-white/[0.02] rounded-2xl border border-white/5 transition-colors hover:bg-white/[0.04]">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-1">{stat.label}</span>
                <span className="text-xs font-bold font-mono text-slate-200 truncate block">
                  {isDataFetching ? '---' : stat.value || '---'}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isLoading || !ticker || isDataFetching}
            className="w-full h-16 bg-gradient-to-r from-accent to-blue-600 hover:from-blue-500 hover:to-blue-700 disabled:opacity-30 disabled:cursor-not-allowed text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.97] shadow-xl shadow-accent/30 text-sm tracking-[0.15em] glow mt-4 group"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                SENTEZLENİYOR
              </>
            ) : (
              <>
                <TrendingUp className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                ANALİZİ BAŞLAT
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
