"use client";

import React from "react";
import { 
  TrendingUp, 
  LayoutDashboard, 
  Activity, 
  Sparkles,
  Settings
} from "lucide-react";
import { WatchlistItem } from "@/types/stock";

interface SidebarProps {
  currentSymbol: string;
  onSelectSymbol: (symbol: string) => void;
}

const INDIAN_WATCHLIST: WatchlistItem[] = [
  { symbol: "RELIANCE.NS", name: "Reliance Industries", category: "NSE" },
  { symbol: "TCS.NS", name: "Tata Consultancy Services", category: "NSE" },
  { symbol: "INFY.NS", name: "Infosys Limited", category: "NSE" },
  { symbol: "HDFCBANK.NS", name: "HDFC Bank Limited", category: "NSE" },
  { symbol: "ICICIBANK.NS", name: "ICICI Bank Limited", category: "NSE" },
  { symbol: "TATAMOTORS.NS", name: "Tata Motors Limited", category: "NSE" },
  { symbol: "SBIN.NS", name: "State Bank of India", category: "NSE" },
  { symbol: "BHARTIARTL.NS", name: "Bharti Airtel Limited", category: "NSE" },
  { symbol: "ITC.NS", name: "ITC Limited", category: "NSE" },
  { symbol: "TCS.BO", name: "TCS (BSE Listing)", category: "BSE" },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentSymbol, onSelectSymbol }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-[#0c1222] border-r border-slate-800/80 flex flex-col justify-between h-screen sticky top-0">
      {/* Brand & Clean Navigation */}
      <div>
        {/* Logo / Header */}
        <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800/80">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 via-indigo-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              StockPulse
            </span>
            <span className="ml-1.5 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
              India
            </span>
          </div>
        </div>

        {/* Clean Single Navigation: Dashboard Only */}
        <div className="px-3 py-4">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Navigation
          </div>
          <nav className="space-y-1">
            <button
              type="button"
              className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm transition-colors"
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-400" />
              <span>Dashboard</span>
            </button>
          </nav>
        </div>

        {/* Indian Market Nifty / Sensex Watchlist */}
        <div className="px-3 py-2">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Nifty & Sensex Watchlist
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="space-y-1 overflow-y-auto max-h-[46vh] pr-1">
            {INDIAN_WATCHLIST.map((item) => {
              const isActive = item.symbol === currentSymbol;
              return (
                <button
                  key={item.symbol}
                  onClick={() => onSelectSymbol(item.symbol)}
                  type="button"
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-sm transition-all ${
                    isActive
                      ? "bg-slate-800 text-white font-semibold border-l-2 border-indigo-500 shadow-sm"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <div className="truncate">
                    <span className="font-mono font-medium block leading-none">{item.symbol}</span>
                    <span className="text-[11px] text-slate-400 truncate block mt-0.5">{item.name}</span>
                  </div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${
                    item.category === "BSE"
                      ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      : "bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                  }`}>
                    {item.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="p-4 border-t border-slate-800/80 bg-[#0a0f1d]/50">
        <div className="flex items-center gap-2 mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
            <Activity className="w-3 h-3" /> NSE & BSE Active
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Real-Time Indian Data</span>
          <Settings className="w-4 h-4 cursor-pointer hover:text-slate-200 transition-colors" />
        </div>
      </div>
    </aside>
  );
};
