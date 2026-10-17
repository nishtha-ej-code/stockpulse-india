"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { HistoricalDataPoint, TimeRange, ChartType } from "@/types/stock";
import { Calendar, TrendingUp, BarChart2 } from "lucide-react";
import { formatCurrency, getCurrencySymbol, formatPercent } from "@/lib/utils";

interface StockChartProps {
  symbol: string;
  history: HistoricalDataPoint[];
  currency: string;
  isPositive: boolean;
  range: TimeRange;
  onRangeChange: (newRange: TimeRange) => void;
  isLoading?: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  currency: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  currency,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] border border-slate-700/80 p-3 rounded-xl shadow-xl">
        <p className="text-xs text-slate-400 font-medium mb-1">{label}</p>
        <p className="text-base font-bold font-mono text-white">
          {formatCurrency(payload[0].value, currency)}
        </p>
      </div>
    );
  }
  return null;
};

const RANGES: { label: string; value: TimeRange; description: string }[] = [
  { label: "7 Days", value: "7d", description: "Daily Close" },
  { label: "1 Year", value: "1y", description: "Weekly Trend" },
  { label: "10 Years", value: "10y", description: "Long-Term Monthly" },
];

export const StockChart: React.FC<StockChartProps> = ({
  symbol,
  history,
  currency,
  isPositive,
  range,
  onRangeChange,
  isLoading = false,
}) => {
  const [mounted, setMounted] = useState(false);
  const [chartType, setChartType] = useState<ChartType>("line");
  const [hoveredCandle, setHoveredCandle] = useState<HistoricalDataPoint | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !history || history.length === 0) {
    return (
      <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 h-[420px] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
          <span className="text-xs text-slate-400 font-medium">Loading Indian Historical Chart...</span>
        </div>
      </div>
    );
  }

  // Calculate min and max for fine-tuned Y-axis padding
  const highs = history.map((item) => item.high ?? item.price);
  const lows = history.map((item) => item.low ?? item.price);
  const minPrice = Math.min(...lows);
  const maxPrice = Math.max(...highs);
  const yPadding = (maxPrice - minPrice) * 0.12 || 5;
  const domainMin = Math.max(0, Math.floor(minPrice - yPadding));
  const domainMax = Math.ceil(maxPrice + yPadding);

  // Overall timeframe trend color
  const firstPrice = history[0]?.price ?? 0;
  const lastPrice = history[history.length - 1]?.price ?? 0;
  const timeframePositive = lastPrice >= firstPrice;
  const strokeColor = timeframePositive ? "#10b981" : "#f43f5e";
  const gradientId = `chartGradient_${symbol.replace(/[^a-zA-Z0-9]/g, "_")}_${range}`;
  const currSymbol = getCurrencySymbol(currency);

  // Candlestick rendering parameters
  const svgWidth = 760;
  const svgHeight = 280;
  const marginLeft = 55;
  const marginRight = 15;
  const marginTop = 20;
  const marginBottom = 30;
  const plotWidth = svgWidth - marginLeft - marginRight;
  const plotHeight = svgHeight - marginTop - marginBottom;

  const candleCount = history.length;
  const candleSlot = plotWidth / candleCount;
  const candleWidth = Math.max(2, Math.min(18, candleSlot * 0.65));

  const getYCoord = (val: number) => {
    return marginTop + plotHeight - ((val - domainMin) / (domainMax - domainMin)) * plotHeight;
  };

  const gridSteps = 4;
  const gridLines = Array.from({ length: gridSteps + 1 }, (_, i) => {
    const val = domainMin + (i * (domainMax - domainMin)) / gridSteps;
    return { val: Math.round(val), y: getYCoord(val) };
  });

  return (
    <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 shadow-xl relative">
      {/* Top Bar: Title, Chart Type Toggle [Line | Candlestick], and Timeframe Toggle [7D | 1Y | 10Y] */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white tracking-tight">
              Historical Price Action
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
              {symbol}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {chartType === "candlestick"
              ? "OHLC Japanese Candlestick Chart (Open, High, Low, Close)"
              : range === "10y"
              ? "10-Year Macro Trend (Indian Stock Market Compound Journey)"
              : range === "1y"
              ? "52-Week Historical Performance"
              : "Past 7 Trading Sessions Closing Prices"}
          </p>
        </div>

        {/* Dual Controls: [Line | Candlestick] and [7 Days | 1 Year | 10 Years] */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Chart View Toggle Switch */}
          <div className="flex items-center bg-[#090d16] p-1 rounded-xl border border-slate-800 shadow-inner">
            <button
              onClick={() => setChartType("line")}
              type="button"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                chartType === "line"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Line</span>
            </button>
            <button
              onClick={() => setChartType("candlestick")}
              type="button"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                chartType === "candlestick"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Candlestick</span>
            </button>
          </div>

          {/* Timeframe Toggle Switch */}
          <div className="flex items-center bg-[#090d16] p-1 rounded-xl border border-slate-800 shadow-inner">
            {RANGES.map((r) => {
              const isActive = r.value === range;
              return (
                <button
                  key={r.value}
                  onClick={() => onRangeChange(r.value)}
                  disabled={isLoading}
                  type="button"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Candle Inspection HUD if Candlestick mode */}
      {chartType === "candlestick" && (
        <div className="mb-3 px-3 py-2 bg-[#090d16]/90 rounded-xl border border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          {hoveredCandle ? (
            <>
              <div className="text-slate-400">
                <span>Date: </span>
                <span className="text-white font-semibold">{hoveredCandle.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400">
                  O: <span className="text-slate-200">{formatCurrency(hoveredCandle.open, currency)}</span>
                </span>
                <span className="text-slate-400">
                  H: <span className="text-emerald-400">{formatCurrency(hoveredCandle.high, currency)}</span>
                </span>
                <span className="text-slate-400">
                  L: <span className="text-rose-400">{formatCurrency(hoveredCandle.low, currency)}</span>
                </span>
                <span className="text-slate-400">
                  C: <span className="text-white font-bold">{formatCurrency(hoveredCandle.close, currency)}</span>
                </span>
                <span
                  className={`font-bold px-1.5 py-0.5 rounded ${
                    hoveredCandle.close >= hoveredCandle.open
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-rose-500/10 text-rose-400"
                  }`}
                >
                  {hoveredCandle.close >= hoveredCandle.open ? "+" : ""}
                  {(((hoveredCandle.close - hoveredCandle.open) / hoveredCandle.open) * 100).toFixed(2)}%
                </span>
              </div>
            </>
          ) : (
            <div className="text-slate-400 text-[11px] flex items-center justify-between w-full">
              <span>Hover over any candle to inspect Open, High, Low, Close (OHLC) values</span>
              <span className="text-slate-500 font-sans">Bullish: Green | Bearish: Red</span>
            </div>
          )}
        </div>
      )}

      {/* Main Chart Body */}
      <div className="h-[310px] w-full">
        {chartType === "line" ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={strokeColor} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: "#334155" }}
                interval={range === "10y" ? 18 : range === "1y" ? 8 : 0}
              />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                domain={[domainMin, domainMax]}
                tickLine={false}
                axisLine={{ stroke: "#334155" }}
                tickFormatter={(val) => `${currSymbol}${val.toLocaleString()}`}
              />
              <Tooltip content={<CustomTooltip currency={currency} />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={strokeColor}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={`url(#${gradientId})`}
                dot={range === "7d" ? { r: 3, fill: strokeColor, strokeWidth: 1 } : false}
                activeDot={{ r: 5, fill: "#ffffff", stroke: strokeColor, strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          /* High-precision Japanese Candlestick View */
          <div className="w-full h-full relative">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Horizontal Gridlines & Y-Axis Labels */}
              {gridLines.map((gl, idx) => (
                <g key={idx}>
                  <line
                    x1={marginLeft}
                    y1={gl.y}
                    x2={svgWidth - marginRight}
                    y2={gl.y}
                    stroke="#1e293b"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={marginLeft - 8}
                    y={gl.y + 3.5}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {currSymbol}{gl.val.toLocaleString()}
                  </text>
                </g>
              ))}

              {/* Candles */}
              {history.map((candle, idx) => {
                const cx = marginLeft + idx * candleSlot + candleSlot / 2;
                const isBullish = candle.close >= candle.open;
                const candleColor = isBullish ? "#10b981" : "#f43f5e";

                const yHigh = getYCoord(candle.high);
                const yLow = getYCoord(candle.low);
                const yOpen = getYCoord(candle.open);
                const yClose = getYCoord(candle.close);

                const bodyTop = Math.min(yOpen, yClose);
                const bodyHeight = Math.max(2.5, Math.abs(yClose - yOpen));

                const isHovered = hoveredCandle?.timestamp === candle.timestamp;

                return (
                  <g
                    key={candle.timestamp || idx}
                    onMouseEnter={() => setHoveredCandle(candle)}
                    onMouseLeave={() => setHoveredCandle(null)}
                    className="cursor-pointer transition-opacity"
                    opacity={hoveredCandle && !isHovered ? 0.6 : 1}
                  >
                    {/* Wick Line */}
                    <line
                      x1={cx}
                      y1={yHigh}
                      x2={cx}
                      y2={yLow}
                      stroke={candleColor}
                      strokeWidth={isHovered ? 2.5 : 1.2}
                    />

                    {/* Real Body Rect */}
                    <rect
                      x={cx - candleWidth / 2}
                      y={bodyTop}
                      width={candleWidth}
                      height={bodyHeight}
                      fill={candleColor}
                      rx={0.8}
                    />

                    {/* Invisible wider hit area for easy hover on mobile/desktop */}
                    <rect
                      x={cx - candleSlot / 2}
                      y={marginTop}
                      width={candleSlot}
                      height={plotHeight}
                      fill="transparent"
                    />
                  </g>
                );
              })}

              {/* Bottom Axis Line */}
              <line
                x1={marginLeft}
                y1={marginTop + plotHeight}
                x2={svgWidth - marginRight}
                y2={marginTop + plotHeight}
                stroke="#334155"
              />

              {/* X-Axis Date Ticks */}
              {history
                .filter((_, idx) => {
                  if (range === "10y") return idx % 18 === 0;
                  if (range === "1y") return idx % 8 === 0;
                  return true;
                })
                .map((candle, idx) => {
                  const origIdx = history.findIndex((h) => h.timestamp === candle.timestamp);
                  const cx = marginLeft + origIdx * candleSlot + candleSlot / 2;
                  return (
                    <text
                      key={idx}
                      x={cx}
                      y={svgHeight - 10}
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="10"
                    >
                      {candle.date}
                    </text>
                  );
                })}
            </svg>
          </div>
        )}
      </div>

      {/* Footer timeframe summary */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Period: {range === "10y" ? "2016 – Present" : range === "1y" ? "Past 52 Weeks" : "Past 7 Days"}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Range Return:</span>
          <span className={`font-mono font-bold ${timeframePositive ? "text-emerald-400" : "text-rose-400"}`}>
            {timeframePositive ? "+" : ""}
            {firstPrice > 0 ? (((lastPrice - firstPrice) / firstPrice) * 100).toFixed(1) : 0}%
          </span>
        </div>
      </div>
    </div>
  );
};
