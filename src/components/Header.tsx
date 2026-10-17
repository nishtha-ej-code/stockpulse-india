"use client";

import React from "react";
import { RefreshCw, Clock, AlertTriangle, ShieldCheck } from "lucide-react";
import { StockData } from "@/types/stock";

interface HeaderProps {
  stockData: StockData | null;
  isLoading: boolean;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({ stockData, isLoading, onRefresh }) => {
  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        {stockData ? (
          <>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-mono tracking-tight text-white">
                {stockData.symbol}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${
                stockData.exchange === "BSE"
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                  : "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
              }`}>
                {stockData.exchange}
              </span>
            </div>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-sm text-slate-400 font-medium hidden sm:inline truncate max-w-xs">
              {stockData.companyName}
            </span>

            {/* Abnormal Trigger Badge if active */}
            {stockData.abnormalTrigger.triggered && (
              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border flex items-center gap-1 animate-pulse ${
                stockData.abnormalTrigger.severity === "red"
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                  : "bg-amber-500/20 text-amber-300 border-amber-500/40"
              }`}>
                <AlertTriangle className="w-3 h-3" />
                <span className="hidden md:inline">Alert:</span> {stockData.abnormalTrigger.type.replace("_", " ")}
              </span>
            )}
          </>
        ) : (
          <div className="text-slate-400 text-sm font-medium">Indian Stock Market (NSE/BSE)</div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {stockData && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>IST: {stockData.lastUpdated}</span>
          </div>
        )}

        <button
          onClick={onRefresh}
          disabled={isLoading}
          type="button"
          title="Refresh Indian Stock Quote"
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white transition-all disabled:opacity-50 border border-slate-700/60"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-indigo-400" : ""}`} />
        </button>

        <div className="h-4 w-[1px] bg-slate-800" />

        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="hidden md:inline">Live NSE/BSE</span>
        </div>
      </div>
    </header>
  );
};
