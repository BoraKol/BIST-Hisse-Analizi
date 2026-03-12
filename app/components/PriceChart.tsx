'use client';

import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartPoint } from '@/types';

interface PriceChartProps {
  chartData: ChartPoint[];
}

export function PriceChart({ chartData }: PriceChartProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="glass-card rounded-2xl p-6 border border-white/5 bg-accent/[0.02] h-[350px] animate-pulse"></div>;
  }

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 bg-accent/[0.02] h-[350px] no-print">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-accent" /> Fiyat Hareketleri (Son 30 Gün)
        </h3>
        {chartData.length > 0 && (
          <span className="text-[10px] font-mono text-muted-foreground">Geçmiş Veri Senkronizasyonu: BAŞARILI</span>
        )}
      </div>
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%" debounce={150}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 10 }}
              minTickGap={30}
            />
            <YAxis 
              hide
              domain={['auto', 'auto']}
            />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900/95 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-2xl">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                        {payload[0].payload.date}
                      </p>
                      <p className="text-sm font-bold text-blue-400">
                        fiyat : {Number(payload[0].value).toFixed(2)} ₺
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#3b82f6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
