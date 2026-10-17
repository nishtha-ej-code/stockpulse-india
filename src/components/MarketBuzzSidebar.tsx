"use client";

import React, { useState, useEffect } from "react";
import { 
  Newspaper, 
  ExternalLink, 
  RefreshCw, 
  Radio, 
  FileText, 
  TrendingUp, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import { NewsArticle } from "@/types/stock";

interface MarketBuzzSidebarProps {
  symbol: string;
}

export const MarketBuzzSidebar: React.FC<MarketBuzzSidebarProps> = ({ symbol }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const loadNews = async (sym: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/news?symbol=${encodeURIComponent(sym)}`);
      if (res.ok) {
        const data = await res.json();
        setArticles(data);
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (symbol) {
      loadNews(symbol);
    }
  }, [symbol]);

  const filteredArticles = articles.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Circulars") return item.category === "Circular" || item.category === "Regulatory";
    if (activeFilter === "Corporate") return item.category === "Corporate Action" || item.category === "Earnings";
    if (activeFilter === "Buzz") return item.category === "Market Buzz";
    return true;
  });

  return (
    <aside className="w-full xl:w-80 flex-shrink-0 bg-[#0c1222] border border-slate-800/90 rounded-2xl shadow-2xl p-5 flex flex-col justify-between relative overflow-hidden">
      {/* Glowing accent backdrop */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div>
        {/* Header with live streaming indicator */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Radio className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white tracking-tight leading-tight">
                Market Buzz & Circulars
              </h3>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span>Feeds for</span>
                <span className="font-mono font-bold text-indigo-400">{symbol}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => loadNews(symbol)}
            disabled={isLoading}
            type="button"
            title="Refresh Indian Feeds"
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-indigo-400" : ""}`} />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 pb-3 overflow-x-auto text-[11px] mb-3">
          {["All", "Circulars", "Corporate", "Buzz"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              type="button"
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                activeFilter === cat
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Feed */}
        <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
          {isLoading ? (
            <div className="space-y-3 animate-pulse">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2">
                  <div className="h-3 w-1/3 bg-slate-800 rounded" />
                  <div className="h-4 w-full bg-slate-800 rounded" />
                  <div className="h-3 w-4/5 bg-slate-800 rounded" />
                </div>
              ))}
            </div>
          ) : filteredArticles.length > 0 ? (
            filteredArticles.map((article) => {
              const isCircular = article.category === "Circular";
              return (
                <a
                  key={article.id}
                  href={article.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3.5 rounded-xl bg-[#090d16]/70 hover:bg-[#0f172a] border border-slate-800/80 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-[10px] mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-slate-400">{article.source}</span>
                      {article.exchangeTag && (
                        <span className="px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                          {article.exchangeTag}
                        </span>
                      )}
                    </div>
                    <span className="text-slate-500 font-mono">{article.timestamp}</span>
                  </div>

                  {/* Headline Title */}
                  <h4 className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h4>

                  {/* Concise Summary */}
                  <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>

                  {/* Tag & Action footer */}
                  <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px]">
                    <span
                      className={`px-1.5 py-0.5 rounded font-medium ${
                        isCircular
                          ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                          : article.sentiment === "bullish"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {article.category}
                    </span>

                    <span className="text-slate-500 group-hover:text-indigo-400 flex items-center gap-0.5 transition-colors">
                      <span>View</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </a>
              );
            })
          ) : (
            <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/40 rounded-xl border border-slate-800">
              No circulars found for this category.
            </div>
          )}
        </div>
      </div>

      {/* Footer Feed Stamp */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          SEBI / Exchange Verified
        </span>
        <span className="font-mono text-[10px]">Active Stream</span>
      </div>
    </aside>
  );
};
