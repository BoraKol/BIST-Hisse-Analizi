
'use client';

import React, { useState } from 'react';
import { useApiKey } from '@/lib/context/ApiKeyContext';
import { Key, ShieldCheck, ArrowRight, ExternalLink, Info } from 'lucide-react';

export function BYOKAuth() {
  const { setApiKey } = useApiKey();
  const [inputValue, setInputValue] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.length > 20) {
      setApiKey(inputValue);
      setIsError(false);
    } else {
      setIsError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      {/* Background Blur Overlay */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"></div>
      
      <div className="w-full max-w-md relative animate-in fade-in zoom-in duration-500">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-slate-900/90 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-2xl">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-2">
              <Key className="w-8 h-8 text-accent animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight text-white uppercase">Sistem Kilidi</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Analiz özelliklerini aktifleştirmek için geçerli bir <span className="text-accent font-bold">Google Gemini API</span> anahtarı girmeniz gerekmektedir.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="relative group">
                <input
                  type="password"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="AI API Anahtarınızı Yapıştırın"
                  className={`w-full bg-slate-950/50 border ${isError ? 'border-red-500/50' : 'border-white/10 group-hover:border-accent/50'} rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-slate-600`}
                />
              </div>
              
              {isError && (
                <p className="text-red-400 text-[10px] uppercase font-bold tracking-widest text-left pl-1">
                  &bull; Geçersiz veya çok msa API anahtarı
                </p>
              )}

              <button
                type="submit"
                className="w-full h-14 bg-gradient-to-r from-accent to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-black rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-xl shadow-accent/20 text-xs tracking-[0.2em] group"
              >
                SİSTEMİ AKTİFLEŞTİR
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <div className="w-full pt-4 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl text-left">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-normal">
                  Anahtarınız yerel olarak saklanır ve asla sunucularımıza gönderilmez. Doğrudan Gemini API ile güvenli iletişim için kullanılır.
                </p>
              </div>

              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-[10px] font-bold text-slate-500 hover:text-accent transition-colors uppercase tracking-[0.1em]"
              >
                API Anahtarım Yok, Ücretsiz Almak İstiyorum
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Brand identity footer inside auth */}
        <div className="mt-8 text-center">
           <div className="flex items-center justify-center gap-2 opacity-50">
             <ShieldCheck className="w-4 h-4 text-accent" />
             <span className="text-[9px] font-bold tracking-[0.3em] text-slate-500 uppercase">Uçtan Uca Güvenli Analiz</span>
           </div>
        </div>
      </div>
    </div>
  );
}
