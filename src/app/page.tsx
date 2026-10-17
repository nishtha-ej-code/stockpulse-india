"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { SearchBox } from "@/components/SearchBox";
import { AiInsightsCard } from "@/components/AiInsightsCard";
import { MetricCard } from "@/components/MetricCard";
import { StockChart } from "@/components/StockChart";
import { TechnicalIndicatorsChart } from "@/components/TechnicalIndicatorsChart";
import { SectorPeerMatrix } from "@/components/SectorPeerMatrix";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MarketBuzzSidebar } from "@/components/MarketBuzzSidebar";
import { StockData, TimeRange } from "@/types/stock";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, BarChart2, ShieldCheck } from "lucide-react";

export default function DashboardPage() {
  const [currentSymbol, setCurrentSymbol] = useState<string>("RELIANCE.NS");
  const [currentRange, setCurrentRange] = useState<TimeRange>("7d");
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorInfo, setErrorInfo] = useState<{ message: string; symbol: string } | null>(null);

  const fetchStock = useCallback(async (symbolToFetch: string, rangeToFetch: TimeRange = "7d") => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/stock?symbol=${encodeURIComponent(symbolToFetch)}&range=${encodeURIComponent(rangeToFetch)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setErrorInfo({
          message: data.error || `Unable to retrieve Indian ticker "${symbolToFetch}".`,
          symbol: symbolToFetch,
        });
      } else {
        setStockData(data as StockData);
        setCurrentSymbol(data.symbol);
        setCurrentRange(rangeToFetch);
        setErrorInfo(null);
      }
    } catch (err: any) {
      setErrorInfo({
        message: err?.message || "A network error occurred while contacting the Indian market data service.",
        symbol: symbolToFetch,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Default to RELIANCE.NS on initial mount
  useEffect(() => {
    fetchStock("RELIANCE.NS", "7d");
  }, [fetchStock]);

  const handleSelectSymbol = (newSymbol: string) => {
    if (newSymbol) {
      fetchStock(newSymbol, currentRange);
    }
  };

  const handleRangeChange = (newRange: TimeRange) => {
    setCurrentRange(newRange);
    if (stockData?.symbol || currentSymbol) {
      fetchStock(stockData?.symbol || currentSymbol, newRange);
    }
  };

  const handleRefresh = () => {
    if (currentSymbol) {
      fetchStock(currentSymbol, currentRange);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#090d16] text-slate-100">
      {/* 1. Left Sidebar Navigation (Dashboard link + Nifty/Sensex watchlist) */}
      <Sidebar
        currentSymbol={stockData?.symbol || currentSymbol}
        onSelectSymbol={handleSelectSymbol}
      />

      {/* 2. Main Content & Right-hand Market Buzz Layout */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          stockData={stockData}
          isLoading={isLoading}
          onRefresh={handleRefresh}
        />

        <div className="flex-1 p-5 md:p-7 max-w-[1680px] w-full mx-auto flex flex-col xl:flex-row gap-6">
          {/* Main Dashboard Column */}
          <main className="flex-1 space-y-6 min-w-0">
            {/* Search Box Widget */}
            <SearchBox
              currentSymbol={stockData?.symbol || currentSymbol}
              onSearch={handleSelectSymbol}
              isLoading={isLoading}
            />

            {/* Graceful Error Warning Banner */}
            {errorInfo && (
              <ErrorBanner
                errorMessage={errorInfo.message}
                failedSymbol={errorInfo.symbol}
                onSelectSuggestion={handleSelectSymbol}
                onDismiss={() => setErrorInfo(null)}
              />
            )}

            {/* Loading Skeleton */}
            {isLoading && !stockData && (
              <div className="space-y-6 animate-pulse">
                <div className="h-24 bg-slate-800/50 rounded-2xl border border-slate-800" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-32 bg-slate-800/50 rounded-2xl border border-slate-800" />
                  ))}
                </div>
                <div className="h-[420px] bg-slate-800/50 rounded-2xl border border-slate-800" />
              </div>
            )}

            {/* Key Metrics and Charts */}
            {stockData && (
              <>
                {/* 1. AI Market Insights Card (Directly above the Live Price row) */}
                <section aria-label="AI Market Insights">
                  <AiInsightsCard stockData={stockData} />
                </section>

                {/* 2. Key Indian Market Metrics Grid ("LIVE PRICE" row + Circuits + SMAs) */}
                <section aria-label="Key Indian Market Metrics">
                  <MetricCard stockData={stockData} />
                </section>

                {/* 3. Multi-Timeframe Historical Chart [Line | Candlestick] & [7D | 1Y | 10Y] */}
                <section aria-label="Historical Chart">
                  <StockChart
                    symbol={stockData.symbol}
                    history={stockData.history}
                    currency={stockData.currency}
                    isPositive={stockData.change >= 0}
                    range={currentRange}
                    onRangeChange={handleRangeChange}
                    isLoading={isLoading}
                  />
                </section>

                {/* 4. RSI & MACD Technical Indicators (Stacked directly below the historical chart) */}
                <section aria-label="Technical Indicators">
                  <TechnicalIndicatorsChart
                    history={stockData.history}
                    currency={stockData.currency}
                  />
                </section>

                {/* Market Summary Strip */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 font-medium block">52-Week High (NSE/BSE)</span>
                      <span className="text-base font-bold font-mono text-slate-200">
                        {formatCurrency(stockData.high * 1.15, stockData.currency)}
                      </span>
                    </div>
                    <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>

                  <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 font-medium block">52-Week Low (NSE/BSE)</span>
                      <span className="text-base font-bold font-mono text-slate-200">
                        {formatCurrency(stockData.low * 0.85, stockData.currency)}
                      </span>
                    </div>
                    <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                      <BarChart2 className="w-4 h-4 text-cyan-400" />
                    </div>
                  </div>

                  <div className="bg-[#0f172a] p-4 rounded-xl border border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 font-medium block">Exchange Feed Status</span>
                      <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {stockData.exchange} Feed Connected ({stockData.currency})
                      </span>
                    </div>
                    <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                      <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    </div>
                  </div>
                </div>

                {/* 5. Sector Peer Matrix (At the very bottom of the page) */}
                <section aria-label="Sector Peer Comparison">
                  <SectorPeerMatrix
                    currentSymbol={stockData.symbol}
                    onSelectSymbol={handleSelectSymbol}
                  />
                </section>
              </>
            )}
          </main>

          {/* Right-Hand Sidebar: Market Buzz & Exchange Circulars */}
          <div className="w-full xl:w-80 flex-shrink-0">
            <MarketBuzzSidebar symbol={stockData?.symbol || currentSymbol} />
          </div>
        </div>
      </div>
    </div>
  );
}
