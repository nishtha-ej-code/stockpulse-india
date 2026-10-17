"use client";

import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3, 
  Maximize2,
  Lock,
  Activity,
  AlertTriangle,
  Zap,
  Gauge
} from "lucide-react";
import { StockData } from "@/types/stock";
import { formatCurrency, formatPercent, formatCompactNumber } from "@/lib/utils";

interface MetricCardProps {
  stockData: StockData;
}

export const MetricCard: React.FC<MetricCardProps> = ({ stockData }) => {
  const isPositive = stockData.change >= 0;
  const { circuits, movingAverages, abnormalTrigger } = stockData;

  const volumeRatio = stockData.avgVolume10d > 0
    ? (stockData.volume / stockData.avgVolume10d).toFixed(1)
    : "1.0";

  // Calculate circuit limit progress percentage
  const circuitRange = circuits.upper - circuits.lower;
  const currentCircuitProgress = circuitRange > 0
    ? Math.min(100, Math.max(0, ((stockData.currentPrice - circuits.lower) / circuitRange) * 100))
    : 50;

  return (
    <div className="space-y-4">
      {/* Abnormal Trigger Banner (Highlights in Amber/Red when volume spikes > 3x or price moves > 5%) */}
      {abnormalTrigger.triggered && (
        <div
          className={`p-4 rounded-xl border flex items-start sm:items-center gap-3 transition-all ${
            abnormalTrigger.severity === "red"
              ? "bg-rose-950/60 border-rose-500/50 text-rose-200 shadow-lg shadow-rose-950/30"
              : "bg-amber-950/60 border-amber-500/50 text-amber-200 shadow-lg shadow-amber-950/30"
          }`}
        >
          <div
            className={`p-2 rounded-lg flex-shrink-0 ${
              abnormalTrigger.severity === "red" ? "bg-rose-500/20 text-rose-400" : "bg-amber-500/20 text-amber-400"
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wide uppercase">
                Abnormal Market Trigger Detected
              </span>
              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                abnormalTrigger.severity === "red" ? "bg-rose-500/30 text-rose-100" : "bg-amber-500/30 text-amber-100"
              }`}>
                {abnormalTrigger.type.replace("_", " ")}
              </span>
            </div>
            <p className="text-xs mt-0.5 opacity-90">{abnormalTrigger.message}</p>
          </div>
        </div>
      )}

      {/* Primary 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Current Price Card & Moving Averages */}
        <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all" />
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider">Live Price</span>
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold font-mono text-sm">
              ₹
            </div>
          </div>
          <div className="text-2xl lg:text-3xl font-bold font-mono text-white tracking-tight">
            {formatCurrency(stockData.currentPrice, stockData.currency)}
          </div>

          {/* 50D & 200D Moving Averages directly next to/under price */}
          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1 text-slate-400" title="50-Day Simple Moving Average">
              <span className="font-semibold text-slate-300">50-SMA:</span>
              <span className="font-mono text-indigo-300">{formatCurrency(movingAverages.sma50, stockData.currency)}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400" title="200-Day Simple Moving Average">
              <span className="font-semibold text-slate-300">200-SMA:</span>
              <span className="font-mono text-cyan-300">{formatCurrency(movingAverages.sma200, stockData.currency)}</span>
            </div>
          </div>
        </div>

        {/* 2. Daily Change & Session Volatility */}
        <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div
            className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl transition-all ${
              isPositive ? "bg-emerald-500/5 group-hover:bg-emerald-500/10" : "bg-rose-500/5 group-hover:bg-rose-500/10"
            }`}
          />
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider">Daily Change</span>
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
              }`}
            >
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            </div>
          </div>
          <div
            className={`text-2xl lg:text-3xl font-bold font-mono tracking-tight flex items-baseline gap-2 ${
              isPositive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            <span>{formatPercent(stockData.changePercent)}</span>
            <span className="text-sm font-medium font-mono text-slate-400">
              ({stockData.change >= 0 ? "+" : ""}{formatCurrency(stockData.change, stockData.currency)})
            </span>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Prev Close:</span>
            <span className="font-mono text-slate-300">
              {formatCurrency(stockData.previousClose, stockData.currency)}
            </span>
          </div>
        </div>

        {/* 3. Trading Volume & 10D Average Ratio */}
        <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all" />
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider">Trading Volume</span>
            <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl lg:text-3xl font-bold font-mono text-white tracking-tight">
            {formatCompactNumber(stockData.volume, stockData.currency)}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">vs 10D Avg:</span>
            <span
              className={`font-mono font-semibold px-1.5 py-0.5 rounded ${
                Number(volumeRatio) >= 3.0
                  ? "bg-rose-500/20 text-rose-400 font-bold"
                  : Number(volumeRatio) >= 1.5
                  ? "bg-amber-500/20 text-amber-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {volumeRatio}x avg
            </span>
          </div>
        </div>

        {/* 4. Market Cap & 24h High/Low */}
        <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all" />
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider">Market Cap</span>
            <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
              <PieChart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl lg:text-3xl font-bold font-mono text-white tracking-tight">
            {stockData.marketCap}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3 h-3 text-slate-500" />
              Day Range:
            </span>
            <span className="font-mono text-slate-300 text-[10px]">
              {formatCurrency(stockData.low, stockData.currency)} - {formatCurrency(stockData.high, stockData.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Advanced Circuits & Technical Bounds Strip */}
      <div className="bg-[#0f172a] p-4 rounded-2xl border border-slate-800/80 shadow-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Upper & Lower Circuit Limits */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Daily Circuit Limits (NSE/BSE ±{circuits.bandPercent}%)
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">
                Current: {formatCurrency(stockData.currentPrice, stockData.currency)}
              </span>
            </div>

            {/* Circuit Progress Bar */}
            <div className="w-full bg-slate-900 rounded-full h-2.5 p-0.5 border border-slate-800 relative">
              <div
                className="bg-gradient-to-r from-rose-500 via-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${currentCircuitProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-between mt-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/20 font-bold">
                  LOWER (-{circuits.bandPercent}%)
                </span>
                <span className="font-semibold">{formatCurrency(circuits.lower, stockData.currency)}</span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="font-semibold">{formatCurrency(circuits.upper, stockData.currency)}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-bold">
                  UPPER (+{circuits.bandPercent}%)
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-[1px] h-12 bg-slate-800" />

          {/* Quick Technical SMA Health */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="bg-[#090d16] p-2.5 rounded-xl border border-slate-800 text-xs">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">Trend Alignment</div>
              <div className="flex items-center gap-1.5 mt-0.5 font-semibold text-xs">
                {stockData.currentPrice >= movingAverages.sma50 ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Above 50-SMA (Bullish)
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5" /> Below 50-SMA (Bearish)
                  </span>
                )}
              </div>
            </div>

            <div className="bg-[#090d16] p-2.5 rounded-xl border border-slate-800 text-xs">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">Long-Term (200D)</div>
              <div className="flex items-center gap-1.5 mt-0.5 font-semibold text-xs font-mono text-cyan-300">
                {stockData.currentPrice >= movingAverages.sma200 ? "+Above Baseline" : "-Below Baseline"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
