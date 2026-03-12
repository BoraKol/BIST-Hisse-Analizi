'use client';

import { useState, useEffect, useCallback } from 'react';
import { StockStats, MarketData, ChartPoint, AnalysisResult } from '@/types';
import { fetchStockPriceServer, fetchMarketDataServer } from '@/app/actions/market';
import { analyzeStockData } from '@/app/actions/analyze';
import { useApiKey } from '@/lib/context/ApiKeyContext';

export function useMarketIntelligence() {
  const { apiKey } = useApiKey();
  const [ticker, setTicker] = useState('THYAO.IS');
  const [price, setPrice] = useState('');
  const [isDataFetching, setIsDataFetching] = useState(false);
  const [tickerStats, setTickerStats] = useState<StockStats | null>(null);
  const [technicalData, setTechnicalData] = useState('');
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [news, setNews] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAutoFetch = useCallback(async (symbol: string) => {
    if (!symbol) return;
    setIsDataFetching(true);
    setError('');
    try {
      const [priceResult, marketDataResult] = await Promise.all([
        fetchStockPriceServer(symbol),
        fetchMarketDataServer(symbol)
      ]);
      
      if (priceResult.price) setPrice(priceResult.price);
      if (priceResult.stats) setTickerStats(priceResult.stats);
      
      if (marketDataResult.news || marketDataResult.kap) {
        setNews(`${marketDataResult.news}\n\n${marketDataResult.kap}`);
      }
      
      if (marketDataResult.technical) {
        setTechnicalData(marketDataResult.technical);
      }
      
      if (marketDataResult.chartData) {
        setChartData(marketDataResult.chartData);
      }
    } catch (err: any) {
      console.error('Data fetch error:', err);
      setError('Veri çekilirken bir hata oluştu.');
    } finally {
      setIsDataFetching(false);
    }
  }, []);

  useEffect(() => {
    if (ticker) {
      handleAutoFetch(ticker);
    }
  }, [ticker, handleAutoFetch]);

  const handleAnalyze = useCallback(async () => {
    if (!ticker) return;

    setIsLoading(true);
    setError('');
    setAnalysis('');

    try {
      const result = await analyzeStockData({ 
        ticker, 
        price, 
        technicalData, 
        news,
        userApiKey: apiKey || undefined
      });
      
      if (result.error) throw new Error(result.error);
      if (result.text) setAnalysis(result.text);
    } catch (err: any) {
      setError(err.message || 'Analiz sırasında bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  }, [ticker, price, technicalData, news, apiKey]);

  return {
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
  };
}
