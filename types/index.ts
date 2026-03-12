
export interface AnalysisParams {
  ticker: string;
  price: string;
  technicalData: string;
  news: string;
  userApiKey?: string;
}

export interface StockStats {
  high52: string;
  low52: string;
  volume: string;
  marketCap: string;
  change: string;
}

export interface MarketData {
  news: string;
  kap: string;
  technical: string;
  chartData: ChartPoint[];
  error?: string | null;
}

export interface ChartPoint {
  date: string;
  price: number | string;
}

export interface AnalysisResult {
  text: string | null;
  error: string | null;
}

export interface TickerData {
  price: string;
  stats?: StockStats;
  error?: string | null;
}
