"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { HistoricalDataPoint } from "@/types/stock";
import { computeTechnicalIndicators } from "@/lib/indicators";
import { Activity, Gauge, Zap } from "lucide-react";

interface TechnicalIndicatorsProps {
  history: HistoricalDataPoint[];
  currency: string;
}

export const TechnicalIndicatorsChart: React.FC<TechnicalIndicatorsProps> = ({ history }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const indicators = useMemo(() => {
    return computeTechnicalIndicators(history);
  }, [history]);

  if (!mounted || indicators.length === 0) {
    return null;
  }

  const latest = indicators[indicators.length - 1];
  const latestRsi = latest?.rsi ?? 50;
  const latestMacd = latest?.macd ?? 0;
  const latestSignal = latest?.signal ?? 0;
  const isMacdBullish = latestMacd >= latestSignal;

  const rsiStatus =
    latestRsi >= 70
      ? { text: "Overbought (>70)", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" }
      : latestRsi <= 30
      ? { text: "Oversold (<30)", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" }
      : { text: "Neutral (30–70)", color: "text-indigo-300 bg-indigo-500/10 border-indigo-500/20" };

  return (
    <div className="space-y-4">
      {/* 1. Relative Strength Index (RSI - 14) Graph */}
      <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-bold text-white tracking-tight">
              Relative Strength Index (RSI 14)
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-mono">Value: <strong className="text-white">{latestRsi}</strong></span>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${rsiStatus.color}`}>
              {rsiStatus.text}
            </span>
          </div>
        </div>

        <div className="h-[135px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={indicators} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} hide />
              <YAxis domain={[0, 100]} ticks={[30, 50, 70]} stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <ReferenceLine y={70} stroke="#f43f5e" strokeDasharray="3 3" strokeOpacity={0.7} />
              <ReferenceLine y={50} stroke="#475569" strokeDasharray="2 2" strokeOpacity={0.5} />
              <ReferenceLine y={30} stroke="#10b981" strokeDasharray="3 3" strokeOpacity={0.7} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#090d16] border border-slate-700 p-2 rounded-lg text-xs font-mono shadow-xl">
                        <span className="text-slate-400 block text-[10px]">{label}</span>
                        <span className="text-purple-300 font-bold">RSI: {payload[0].value}</span>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey="rsi"
                stroke="#a855f7"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#ffffff", stroke: "#a855f7", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Moving Average Convergence Divergence (MACD 12, 26, 9) Graph */}
      <div className="bg-[#0f172a] p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold text-white tracking-tight">
              Moving Average Convergence Divergence (MACD 12, 26, 9)
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="text-cyan-400">MACD: {latestMacd}</span>
              <span className="text-amber-400">Signal: {latestSignal}</span>
            </div>
            <span
              className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                isMacdBullish
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  : "bg-rose-500/10 text-rose-400 border-rose-500/20"
              }`}
            >
              {isMacdBullish ? "Bullish Alignment" : "Bearish Alignment"}
            </span>
          </div>
        </div>

        <div className="h-[145px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={indicators} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={{ stroke: "#334155" }} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <ReferenceLine y={0} stroke="#475569" strokeDasharray="2 2" />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#090d16] border border-slate-700 p-2.5 rounded-lg text-xs font-mono shadow-xl space-y-1">
                        <span className="text-slate-400 block text-[10px]">{label}</span>
                        <div className="text-cyan-300">MACD: {payload[0]?.value}</div>
                        <div className="text-amber-300">Signal: {payload[1]?.value}</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line type="monotone" dataKey="macd" stroke="#06b6d4" strokeWidth={2} dot={false} name="MACD" />
              <Line type="monotone" dataKey="signal" stroke="#f59e0b" strokeWidth={1.8} dot={false} strokeDasharray="4 2" name="Signal" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
