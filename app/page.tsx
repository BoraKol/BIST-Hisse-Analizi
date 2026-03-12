'use client';

import { useMarketIntelligence } from '@/hooks/use-market-intelligence';
import { useApiKey } from '@/lib/context/ApiKeyContext';
import { BYOKAuth } from './components/BYOKAuth';
import { AppHeader } from './components/AppHeader';
import { MarketControl } from './components/MarketControl';
import { TechnicalSnapshot } from './components/TechnicalSnapshot';
import { MarketSentiment } from './components/MarketSentiment';
import { PriceChart } from './components/PriceChart';
import { AnalysisReport } from './components/AnalysisReport';

export default function Home() {
  const { isKeyValid } = useApiKey();
  const {
    ticker,
    setTicker,
    price,
    isDataFetching,
    tickerStats,
    technicalData,
    chartData,
    news,
    analysis,
    isLoading,
    error,
    handleAnalyze
  } = useMarketIntelligence();

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-accent/30 selection:text-white relative">
      <AppHeader />
      
      {!isKeyValid && <BYOKAuth />}

      <main className={`max-w-[1600px] mx-auto px-6 py-12 relative z-10 transition-all duration-700 ${!isKeyValid ? 'blur-2xl pointer-events-none opacity-20 scale-[0.98]' : 'blur-0 opacity-100 scale-100'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sol Kolon: Kontroller ve Özet Bilgiler */}
          <div className="lg:col-span-4 space-y-8 no-print">
            <MarketControl 
              ticker={ticker}
              setTicker={setTicker}
              price={price}
              tickerStats={tickerStats}
              isDataFetching={isDataFetching}
              isLoading={isLoading}
              handleAnalyze={handleAnalyze}
            />

            <TechnicalSnapshot 
              isDataFetching={isDataFetching}
              technicalData={technicalData}
            />

            <MarketSentiment 
              isDataFetching={isDataFetching}
              news={news}
            />
          </div>

          {/* Sağ Kolon: Grafik ve Analiz Raporu */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 gap-8">
              <PriceChart chartData={chartData} />

              <AnalysisReport 
                analysis={analysis}
                isLoading={isLoading}
                error={error}
                ticker={ticker}
                price={price}
                handleAnalyze={handleAnalyze}
                handleDownloadPDF={handleDownloadPDF}
              />
            </div>
          </div>
          
        </div>
      </main>

      {/* Footer Disclaimer */}
      <footer className="max-w-[1600px] mx-auto px-6 py-12 border-t border-white/5 text-center relative z-10 no-print">
         <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-slate-500 mb-2">
           BIST HİSSE ANALİZ • YAPAY ZEKA DESTEKLİ RAPORLAMA
         </p>
         <div className="flex items-center justify-center gap-6 opacity-30 grayscale uppercase text-[9px] font-bold tracking-[0.2em]">
            <span>&bull; Güvenli</span>
            <span>&bull; Analiz</span>
            <span>&bull; Hassas</span>
         </div>
      </footer>
      
      {/* Visual background elements - Fixed Mesh Gradient */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[#020617]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>
    </div>
  );
}
