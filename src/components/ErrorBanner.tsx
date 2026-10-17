"use client";

import React from "react";
import { AlertTriangle, X, ArrowRight } from "lucide-react";

interface ErrorBannerProps {
  errorMessage: string;
  failedSymbol?: string;
  onSelectSuggestion: (symbol: string) => void;
  onDismiss: () => void;
}

const INDIAN_SUGGESTIONS = ["RELIANCE.NS", "TCS.NS", "INFY.NS", "HDFCBANK.NS", "TATAMOTORS.NS"];

export const ErrorBanner: React.FC<ErrorBannerProps> = ({
  errorMessage,
  failedSymbol,
  onSelectSuggestion,
  onDismiss,
}) => {
  return (
    <div className="bg-gradient-to-r from-rose-950/60 via-rose-900/40 to-slate-900/60 border border-rose-500/40 rounded-2xl p-5 shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-top duration-300">
      <div className="absolute top-0 right-0 p-4">
        <button
          onClick={onDismiss}
          type="button"
          aria-label="Dismiss error banner"
          className="text-rose-400/80 hover:text-rose-200 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center flex-shrink-0 text-rose-400">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div className="flex-1 pr-6">
          <div className="flex items-center gap-2">
            <h4 className="text-base font-bold text-white">
              Unable to locate Indian ticker {failedSymbol ? `"${failedSymbol}"` : ""}
            </h4>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
              NSE / BSE Notice
            </span>
          </div>
          <p className="text-sm text-rose-200/80 mt-1">
            {errorMessage || "This app exclusively tracks the Indian Stock Market. Please verify that the symbol has a .NS or .BO suffix."}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-300 font-medium">Try these premier Indian stocks:</span>
            {INDIAN_SUGGESTIONS.map((sym) => (
              <button
                key={sym}
                onClick={() => onSelectSuggestion(sym)}
                type="button"
                className="px-2.5 py-1 text-xs font-mono font-semibold rounded-lg bg-rose-900/40 hover:bg-rose-800/60 text-rose-200 border border-rose-500/30 transition-all flex items-center gap-1"
              >
                {sym}
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
