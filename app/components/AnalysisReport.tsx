'use client';

import { useState, useEffect } from 'react';
import { Download, Loader2, Layers, AlertCircle, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AnalysisReportProps {
  analysis: string;
  isLoading: boolean;
  error: string;
  ticker: string;
  price: string;
  handleAnalyze: () => void;
  handleDownloadPDF: () => void;
}

export function AnalysisReport({
  analysis,
  isLoading,
  error,
  ticker,
  price,
  handleAnalyze,
  handleDownloadPDF
}: AnalysisReportProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="glass-card rounded-2xl min-h-[500px] border border-white/5 animate-pulse"></div>;
  }

  return (
    <div className="glass-card rounded-2xl min-h-[500px] flex flex-col relative overflow-hidden border border-white/5">
      <div className="px-8 py-5 border-b border-white/11 flex items-center justify-between bg-white/[0.03] no-print">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${analysis ? 'bg-accent shadow-[0_0_8px_rgba(59,130,246,0.6)]' : 'bg-slate-700'}`}></div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">Genel Analiz Raporu</h2>
        </div>
        {analysis && (
            <button 
            onClick={handleDownloadPDF}
            className="no-print flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-lg text-xs font-bold text-accent hover:bg-accent/20 transition-all">
              <Download className="w-3.5 h-3.5" /> PDF OLARAK İNDİR
            </button>
        )}
      </div>
      
      <div className="p-8 flex-1" id="report-container">
        {/* Print Only Header */}
        {analysis && (
          <div className="hidden print:block border-b-4 border-slate-900 pb-8 mb-10">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-extrabold text-slate-900 m-0 tracking-tight">{ticker}</h1>
                <p className="text-slate-600 font-bold m-0 mt-1 uppercase tracking-widest text-sm">Genel Analiz Raporu</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-slate-900">{price} ₺</div>
                <div className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-tighter">
                  {new Date().toLocaleDateString('tr-TR')} | {new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest no-print">
              <span>BIST Hisse Analiz</span>
              <span>•</span>
              <span>Yapay Zeka Destekli</span>
            </div>
          </div>
        )}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center py-32"
            >
              <div className="relative mb-8">
                <Loader2 className="w-16 h-16 animate-spin text-accent" />
                <Layers className="absolute inset-0 m-auto w-6 h-6 text-white" />
              </div>
              <p className="text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">
                Yapay Zeka Analizi Hazırlanıyor...
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-mono">Kantitatif Modeller Sentezleniyor</p>
            </motion.div>
          ) : error ? (
            <div className="bg-red-500/5 border border-red-500/20 text-red-400 p-8 rounded-2xl flex gap-5 max-w-2xl mx-auto mt-10">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <div>
                <h3 className="text-lg font-bold mb-2">Analiz Başarısız</h3>
                <p className="text-xs font-mono leading-relaxed opacity-80 mb-6">{error}</p>
                <button onClick={handleAnalyze} className="px-6 py-2 bg-red-400 text-slate-950 font-bold rounded-lg text-xs">YENİDEN DENE</button>
              </div>
            </div>
          ) : analysis ? (
            <motion.div 
              key="analysis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="prose prose-invert max-w-none 
                prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-100
                prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-sm
                prose-strong:text-accent
                prose-table:glass prose-table:rounded-xl prose-table:overflow-hidden
                prose-th:bg-white/10 prose-th:p-4 prose-th:text-left prose-th:text-xs
                prose-td:p-4 prose-td:border-t prose-td:border-white/5 prose-td:text-xs"
            >
              <Markdown remarkPlugins={[remarkGfm]}>{analysis}</Markdown>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-32 text-center opacity-50">
              <BarChart3 className="w-12 h-12 text-slate-700 mb-6" />
              <h3 className="text-xl font-bold mb-2">Analiz Motoru Hazır</h3>
              <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">Seçilen hisse için teknik göstergeler ve piyasa verileri yapay zeka tarafından sentezlenerek raporlanacaktır.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
