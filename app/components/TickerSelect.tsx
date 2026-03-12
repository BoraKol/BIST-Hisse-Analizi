
'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';
import { BIST_STOCKS } from '@/lib/bist-data';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TickerSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export default function TickerSelect({ value, onChange }: TickerSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredStocks = BIST_STOCKS.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
      stock.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedStock = BIST_STOCKS.find((s) => s.symbol === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-11 px-4 flex items-center justify-between glass-card rounded-xl text-sm transition-all hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent/50"
      >
        <div className="flex items-center gap-2">
          {selectedStock ? (
            <>
              <span className="font-bold text-accent">{selectedStock.symbol}</span>
              <span className="text-muted-foreground hidden sm:inline">— {selectedStock.name}</span>
            </>
          ) : (
            <span className="text-muted-foreground">Bir hisse seçin...</span>
          )}
        </div>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 glass-dropdown border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 border-b border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                type="text"
                placeholder="Sembol veya şirket ara..."
                className="w-full bg-white/5 border-none rounded-lg py-2 pl-9 pr-4 text-sm focus:ring-0 focus:outline-none placeholder:text-muted-foreground/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="max-h-[300px] overflow-y-auto p-1 custom-scrollbar">
            {filteredStocks.length > 0 ? (
              filteredStocks.map((stock) => (
                <button
                  key={stock.symbol}
                  type="button"
                  onClick={() => {
                    onChange(stock.symbol);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={cn(
                    "w-full px-3 py-2.5 flex items-center justify-between rounded-lg text-sm transition-colors hover:bg-white/5",
                    value === stock.symbol && "bg-accent/10 text-accent font-medium"
                  )}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-bold tracking-tight">{stock.symbol}</span>
                    <span className="text-[11px] text-muted-foreground">{stock.name}</span>
                  </div>
                  {value === stock.symbol && <Check className="w-4 h-4" />}
                </button>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-muted-foreground">No stocks found.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
