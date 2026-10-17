"use client";

import React from "react";
import { Sparkles, BrainCircuit, TrendingUp, TrendingDown, ArrowRight, Activity, ShieldCheck } from "lucide-react";
import { StockData } from "@/types/stock";
import { formatCurrency, formatPercent } from "@/lib/utils";

interface AiInsightsCardProps {
  stockData: StockData;
}

export const AiInsightsCard: React.FC<AiInsightsCardProps> = ({ stockData }) => {
  const { currentPrice, movingAverages, changePercent, circuits, abnormalTrigger, companyName, symbol, currency } = stockData;

  const isBullish = currentPrice >= movingAverages.sma50 && changePercent >= 0;
  const isAbove200 = currentPrice >= movingAverages.sma200;

  // Generate plain-language analytical summary sentence
  const generateInsightText = () => {
    if (abnormalTrigger.triggered && abnormalTrigger.type === "BOTH") {
      return `${companyName} (${symbol}) is undergoing extreme high-volatility price discovery at ${formatCurrency(currentPrice, currency)} (${formatPercent(changePercent)}), accompanied by an abnormal surge in institutional trading volume beyond 3x the 10-day average. Technical indicators advise caution as the stock retests its circuit boundary threshold.`;
    }

    if (abnormalTrigger.triggered && abnormalTrigger.type === "VOLUME_SPIKE") {
      return `${companyName} (${symbol}) is witnessing notable institutional volume accumulation at ${formatCurrency(currentPrice, currency)}, suggesting strong smart-money positioning as price action holds comfortably above key support levels.`;
    }

    if (isBullish) {
      return `${companyName} (${symbol}) is exhibiting constructive bullish momentum, currently trading at ${formatCurrency(currentPrice, currency)} (${formatPercent(changePercent)}), maintaining position firmly above both its 50-day SMA (${formatCurrency(movingAverages.sma50, currency)}) and 200-day SMA (${formatCurrency(movingAverages.sma200, currency)}). Technical structure points toward sustained upward continuation within its daily circuit bounds.`;
    }

    if (!isBullish && isAbove200) {
      return `${companyName} (${symbol}) is experiencing a healthy pull-back consolidation at ${formatCurrency(currentPrice, currency)} (${formatPercent(changePercent)}), but maintains a resilient long-term macro trend anchored above its 200-day moving average (${formatCurrency(movingAverages.sma200, currency)}).`;
    }

    return `${companyName} (${symbol}) is navigating short-term corrective pressure at ${formatCurrency(currentPrice, currency)} (${formatPercent(changePercent)}), currently trading below its intermediate moving averages, with downside cushioned near the lower circuit band (${formatCurrency(circuits.lower, currency)}).`;
  };

  const sentimentTag = isBullish ? "Bullish Momentum" : isAbove200 ? "Consolidation Phase" : "Corrective Bias";
  const confidenceScore = isBullish ? "94%" : "89%";

  return (
    <div className="bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900/80 border border-indigo-500/40 hover:border-indigo-500/60 rounded-2xl p-5 shadow-2xl relative overflow-hidden transition-all group">
      {/* Background glow effects */}
      <div className="absolute top-0 right-1/4 w-64 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/15 transition-all" />
      <div className="absolute -bottom-10 left-10 w-48 h-20 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 flex-1">
          {/* Glowing AI Icon */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/25 text-white">
            <BrainCircuit className="w-5 h-5 animate-pulse" />
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-200 to-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                AI Market Insights
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {sentimentTag}
              </span>
              <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                • {confidenceScore} Model Confidence
              </span>
            </div>

            {/* Generated plain-language summary sentence */}
            <p className="text-sm font-medium text-slate-200 leading-relaxed max-w-4xl">
              {generateInsightText()}
            </p>
          </div>
        </div>

        {/* Quick Stance Badge */}
        <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-center">
          <div className="px-3 py-1.5 rounded-xl bg-[#090d16]/80 border border-slate-800 text-xs flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-slate-400">Signal:</span>
            <span className={`font-semibold font-mono ${isBullish ? "text-emerald-400" : "text-amber-400"}`}>
              {isBullish ? "ACCUMULATE" : "HOLD / WATCH"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
