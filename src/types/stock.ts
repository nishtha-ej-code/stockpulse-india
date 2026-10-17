export type TimeRange = "7d" | "1y" | "10y";
export type ChartType = "line" | "candlestick";

export interface HistoricalDataPoint {
  date: string;
  timestamp: number;
  price: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface CircuitLimits {
  upper: number;
  lower: number;
  bandPercent: number;
}

export interface MovingAverages {
  sma50: number;
  sma200: number;
}

export interface AbnormalTrigger {
  triggered: boolean;
  type: "VOLUME_SPIKE" | "VOLATILITY_ALERT" | "BOTH" | "NORMAL";
  severity: "amber" | "red" | "normal";
  message: string;
}

export interface StockData {
  symbol: string;
  companyName: string;
  exchange: "NSE" | "BSE";
  currentPrice: number;
  previousClose: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  volume: number;
  avgVolume10d: number;
  marketCap: string;
  currency: string;
  circuits: CircuitLimits;
  movingAverages: MovingAverages;
  abnormalTrigger: AbnormalTrigger;
  history: HistoricalDataPoint[];
  range: TimeRange;
  lastUpdated: string;
  isMockFallback?: boolean;
}

export interface StockApiError {
  error: string;
  symbol: string;
  statusCode: number;
  details?: string;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  category: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  url?: string;
  category: "Circular" | "Earnings" | "Corporate Action" | "Market Buzz" | "Regulatory";
  sentiment: "bullish" | "bearish" | "neutral";
  exchangeTag?: "NSE" | "BSE" | "SEBI";
  relatedSymbol: string;
}

export interface PeerComparisonItem {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  changePercent: number;
  marketCap: string;
  peRatio: number;
  return1Y: number;
  isCurrent: boolean;
}

export interface TechnicalIndicatorPoint {
  date: string;
  rsi: number;
  macd: number;
  signal: number;
  histogram: number;
}
