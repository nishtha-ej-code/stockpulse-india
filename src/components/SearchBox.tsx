"use client";

import React, { useState } from "react";
import { Search, ArrowRight, TrendingUp, Info } from "lucide-react";

interface SearchBoxProps {
  currentSymbol: string;
  onSearch: (symbol: string) => void;
  isLoading: boolean;
}

const INDIAN_TRENDING_CHIPS = [
  "RELIANCE.NS",
  "TCS.NS",
  "INFY.NS",
  "HDFCBANK.NS",
  "TATAMOTORS.NS",
  "ICICIBANK.NS",
  "SBIN.NS",
  "BHARTIARTL.NS",
  "TCS.BO",
];

export const SearchBox: React.FC<SearchBoxProps> = ({
  currentSymbol,
  onSearch,
  isLoading,
}) => {
  const [inputVal, setInputVal] = useState(currentSymbol);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let trimmed = inputVal.trim().toUpperCase();
    if (!trimmed) return;

    // Natively auto-append .NS if user types a raw ticker like RELIANCE, TCS, INFY
    if (!trimmed.includes(".")) {
      trimmed = `${trimmed}.NS`;
      setInputVal(trimmed);
    }

    onSearch(trimmed);
  };

  const handleChipClick = (sym: string) => {
    setInputVal(sym);
    onSearch(sym);
  };

  return (
    <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-xl shadow-black/20">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value.toUpperCase())}
            placeholder="Enter NSE or BSE ticker (e.g. RELIANCE.NS, TCS.NS, INFY.BO)..."
            maxLength={18}
            className="w-full pl-11 pr-4 py-3 bg-[#090d16] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all uppercase tracking-wider"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !inputVal.trim()}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
        >
          {isLoading ? (
            <span>Fetching...</span>
          ) : (
            <>
              <span>Track Indian Stock</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Subtitle helper for Indian Stocks */}
      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-400 font-medium">
        <Info className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
        <span>For Indian stocks, add .NS (NSE) or .BO (BSE)</span>
      </div>

      {/* Indian Market Trending Chips */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400 flex items-center gap-1 font-medium mr-1">
          <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
          Nifty Trending:
        </span>
        {INDIAN_TRENDING_CHIPS.map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => handleChipClick(sym)}
            className={`px-2.5 py-1 rounded-lg font-mono font-medium transition-all ${
              sym === currentSymbol
                ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/40"
                : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700/60"
            }`}
          >
            {sym}
          </button>
        ))}
      </div>
    </div>
  );
};
