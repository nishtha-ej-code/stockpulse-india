import { HistoricalDataPoint, TechnicalIndicatorPoint } from "@/types/stock";

function calculateEMA(prices: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const emaArray: number[] = [];
  if (prices.length === 0) return emaArray;

  let ema = prices[0];
  emaArray.push(ema);

  for (let i = 1; i < prices.length; i++) {
    ema = prices[i] * k + ema * (1 - k);
    emaArray.push(ema);
  }
  return emaArray;
}

export function computeTechnicalIndicators(history: HistoricalDataPoint[]): TechnicalIndicatorPoint[] {
  if (!history || history.length === 0) return [];

  const prices = history.map((h) => h.close ?? h.price);
  const n = prices.length;

  // 1. Compute RSI (adapt period to 14 or smaller for short series)
  const rsiPeriod = Math.min(14, Math.max(3, Math.floor(n / 2)));
  const rsiValues: number[] = [];

  let gains = 0;
  let losses = 0;

  for (let i = 0; i < n; i++) {
    if (i === 0) {
      rsiValues.push(50);
      continue;
    }

    const diff = prices[i] - prices[i - 1];
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;

    if (i <= rsiPeriod) {
      gains += gain;
      losses += loss;
      const avgGain = gains / i || 0.001;
      const avgLoss = losses / i || 0.001;
      const rs = avgGain / avgLoss;
      const rsi = 100 - 100 / (1 + rs);
      rsiValues.push(Number(Math.min(95, Math.max(5, rsi)).toFixed(1)));
    } else {
      const prevRSI = rsiValues[i - 1];
      const alpha = 1 / rsiPeriod;
      const smoothedGain = (gain * alpha) + ((gains / rsiPeriod) * (1 - alpha));
      const smoothedLoss = (loss * alpha) + ((losses / rsiPeriod) * (1 - alpha));
      const rs = (smoothedGain || 0.001) / (smoothedLoss || 0.001);
      const rsi = 100 - 100 / (1 + rs);
      rsiValues.push(Number(Math.min(95, Math.max(5, rsi)).toFixed(1)));
    }
  }

  // 2. Compute MACD (12 Fast EMA, 26 Slow EMA, 9 Signal EMA)
  const fastPeriod = Math.max(3, Math.min(12, Math.floor(n * 0.4)));
  const slowPeriod = Math.max(5, Math.min(26, Math.floor(n * 0.8)));
  const signalPeriod = Math.max(3, Math.min(9, Math.floor(n * 0.3)));

  const fastEMA = calculateEMA(prices, fastPeriod);
  const slowEMA = calculateEMA(prices, slowPeriod);

  const macdLine = fastEMA.map((f, idx) => Number((f - slowEMA[idx]).toFixed(2)));
  const signalLine = calculateEMA(macdLine, signalPeriod).map((s) => Number(s.toFixed(2)));

  return history.map((item, idx) => {
    const macd = macdLine[idx] ?? 0;
    const signal = signalLine[idx] ?? 0;
    const histogram = Number((macd - signal).toFixed(2));
    const rsi = rsiValues[idx] ?? 50;

    return {
      date: item.date,
      rsi,
      macd,
      signal,
      histogram,
    };
  });
}
