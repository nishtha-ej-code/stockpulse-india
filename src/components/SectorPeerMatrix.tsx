"use client";

import React from "react";
import { PeerComparisonItem } from "@/types/stock";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { ArrowUpRight, TrendingUp, TrendingDown, Layers, ArrowRight } from "lucide-react";

interface SectorPeerMatrixProps {
  currentSymbol: string;
  onSelectSymbol: (symbol: string) => void;
}

const SECTOR_PEER_MAP: Record<string, { sector: string; peers: PeerComparisonItem[] }> = {
  "RELIANCE.NS": {
    sector: "Energy, Refining & Conglomerate",
    peers: [
      {
        symbol: "RELIANCE.NS",
        name: "Reliance Industries Limited",
        sector: "Energy / Retail / Telecom",
        price: 1211.20,
        changePercent: 2.82,
        marketCap: "₹18.5 Lakh Cr",
        peRatio: 26.4,
        return1Y: 28.4,
        isCurrent: true,
      },
      {
        symbol: "IOC.NS",
        name: "Indian Oil Corporation Limited",
        sector: "Oil Refining & Marketing",
        price: 168.45,
        changePercent: 1.15,
        marketCap: "₹2.38 Lakh Cr",
        peRatio: 11.2,
        return1Y: 42.1,
        isCurrent: false,
      },
      {
        symbol: "BPCL.NS",
        name: "Bharat Petroleum Corporation Limited",
        sector: "Oil Refining & Distribution",
        price: 342.10,
        changePercent: -0.45,
        marketCap: "₹1.48 Lakh Cr",
        peRatio: 9.8,
        return1Y: 36.5,
        isCurrent: false,
      },
    ],
  },
  "TCS.NS": {
    sector: "Information Technology & AI Services",
    peers: [
      {
        symbol: "TCS.NS",
        name: "Tata Consultancy Services Limited",
        sector: "IT Consulting & AI",
        price: 2465.00,
        changePercent: 1.84,
        marketCap: "₹14.9 Lakh Cr",
        peRatio: 30.2,
        return1Y: 18.6,
        isCurrent: true,
      },
      {
        symbol: "INFY.NS",
        name: "Infosys Limited",
        sector: "IT & Digital Services",
        price: 1161.20,
        changePercent: -2.10,
        marketCap: "₹7.9 Lakh Cr",
        peRatio: 26.8,
        return1Y: 14.2,
        isCurrent: false,
      },
      {
        symbol: "WIPRO.NS",
        name: "Wipro Limited",
        sector: "Enterprise Cloud & IT",
        price: 540.30,
        changePercent: 0.65,
        marketCap: "₹2.8 Lakh Cr",
        peRatio: 21.4,
        return1Y: 11.5,
        isCurrent: false,
      },
    ],
  },
  "INFY.NS": {
    sector: "Information Technology & Digital Services",
    peers: [
      {
        symbol: "INFY.NS",
        name: "Infosys Limited",
        sector: "IT & Digital Services",
        price: 1161.20,
        changePercent: -2.10,
        marketCap: "₹7.9 Lakh Cr",
        peRatio: 26.8,
        return1Y: 14.2,
        isCurrent: true,
      },
      {
        symbol: "TCS.NS",
        name: "Tata Consultancy Services Limited",
        sector: "IT Consulting & AI",
        price: 2465.00,
        changePercent: 1.84,
        marketCap: "₹14.9 Lakh Cr",
        peRatio: 30.2,
        return1Y: 18.6,
        isCurrent: false,
      },
      {
        symbol: "HCLTECH.NS",
        name: "HCL Technologies Limited",
        sector: "Engineering & IT Services",
        price: 1785.40,
        changePercent: 0.85,
        marketCap: "₹4.8 Lakh Cr",
        peRatio: 24.1,
        return1Y: 29.4,
        isCurrent: false,
      },
    ],
  },
  "HDFCBANK.NS": {
    sector: "Banking & Financial Services",
    peers: [
      {
        symbol: "HDFCBANK.NS",
        name: "HDFC Bank Limited",
        sector: "Private Commercial Banking",
        price: 1680.00,
        changePercent: 1.25,
        marketCap: "₹12.8 Lakh Cr",
        peRatio: 18.9,
        return1Y: 12.4,
        isCurrent: true,
      },
      {
        symbol: "ICICIBANK.NS",
        name: "ICICI Bank Limited",
        sector: "Private Commercial Banking",
        price: 1230.50,
        changePercent: 1.60,
        marketCap: "₹8.6 Lakh Cr",
        peRatio: 17.4,
        return1Y: 26.8,
        isCurrent: false,
      },
      {
        symbol: "SBIN.NS",
        name: "State Bank of India",
        sector: "Public Sector Banking",
        price: 795.20,
        changePercent: -0.30,
        marketCap: "₹7.1 Lakh Cr",
        peRatio: 10.5,
        return1Y: 34.2,
        isCurrent: false,
      },
    ],
  },
  "TATAMOTORS.NS": {
    sector: "Automotive & Commercial Vehicles",
    peers: [
      {
        symbol: "TATAMOTORS.NS",
        name: "Tata Motors Limited",
        sector: "Passenger, Commercial & EV",
        price: 920.00,
        changePercent: 2.10,
        marketCap: "₹3.3 Lakh Cr",
        peRatio: 11.5,
        return1Y: 48.6,
        isCurrent: true,
      },
      {
        symbol: "MARUTI.NS",
        name: "Maruti Suzuki India Limited",
        sector: "Passenger Automobiles",
        price: 12450.00,
        changePercent: 0.40,
        marketCap: "₹3.9 Lakh Cr",
        peRatio: 28.2,
        return1Y: 18.2,
        isCurrent: false,
      },
      {
        symbol: "M&M.NS",
        name: "Mahindra & Mahindra Limited",
        sector: "SUVs & Farm Equipment",
        price: 2950.00,
        changePercent: 1.75,
        marketCap: "₹3.6 Lakh Cr",
        peRatio: 26.5,
        return1Y: 62.1,
        isCurrent: false,
      },
    ],
  },
};

export const SectorPeerMatrix: React.FC<SectorPeerMatrixProps> = ({ currentSymbol, onSelectSymbol }) => {
  const cleanSym = currentSymbol.endsWith(".BO") ? currentSymbol.replace(".BO", ".NS") : currentSymbol;
  const sectorData = SECTOR_PEER_MAP[cleanSym] || SECTOR_PEER_MAP["RELIANCE.NS"];

  return (
    <div className="bg-[#0f172a] rounded-2xl border border-slate-800 shadow-2xl p-6 relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800/80 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Sector Peer Comparison
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium border border-slate-700">
              {sectorData.sector}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Comparative performance matrix of {currentSymbol} against key Indian sector rivals
          </p>
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-1 font-mono">
          <span>Benchmark: Nifty 50</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="pb-3 pl-3">Company & Ticker</th>
              <th className="pb-3 px-4">Live Price</th>
              <th className="pb-3 px-4">Market Cap</th>
              <th className="pb-3 px-4">P/E Ratio</th>
              <th className="pb-3 px-4">1-Year Return</th>
              <th className="pb-3 pr-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm">
            {sectorData.peers.map((peer) => {
              const isSelected = peer.symbol === currentSymbol || (peer.symbol.replace(".NS", ".BO") === currentSymbol);
              const isPositiveReturn = peer.return1Y >= 0;

              return (
                <tr
                  key={peer.symbol}
                  className={`transition-colors ${
                    isSelected
                      ? "bg-indigo-950/20 text-white font-medium"
                      : "hover:bg-slate-900/60 text-slate-300"
                  }`}
                >
                  {/* Company & Ticker */}
                  <td className="py-3.5 pl-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                          isSelected
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                            : "bg-slate-800 text-slate-300 border border-slate-700"
                        }`}
                      >
                        {peer.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-white">{peer.name}</span>
                          {isSelected && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                              Active
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono text-slate-400">{peer.symbol}</span>
                      </div>
                    </div>
                  </td>

                  {/* Live Price & Change */}
                  <td className="py-3.5 px-4 font-mono">
                    <div className="font-semibold text-white">{formatCurrency(peer.price, "INR")}</div>
                    <span
                      className={`text-[11px] flex items-center gap-0.5 ${
                        peer.changePercent >= 0 ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {peer.changePercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {formatPercent(peer.changePercent)}
                    </span>
                  </td>

                  {/* Market Cap */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-200">
                    {peer.marketCap}
                  </td>

                  {/* P/E Ratio */}
                  <td className="py-3.5 px-4 font-mono">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-xs">
                      {peer.peRatio.toFixed(1)}x
                    </span>
                  </td>

                  {/* 1-Year Return */}
                  <td className="py-3.5 px-4 font-mono">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                        isPositiveReturn
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                      }`}
                    >
                      <ArrowUpRight className="w-3 h-3" />
                      {peer.return1Y > 0 ? "+" : ""}
                      {peer.return1Y.toFixed(1)}%
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 pr-3 text-right">
                    {isSelected ? (
                      <span className="text-xs text-indigo-400 font-medium">Tracking</span>
                    ) : (
                      <button
                        onClick={() => onSelectSymbol(peer.symbol)}
                        type="button"
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-300 transition-all border border-slate-700 hover:border-indigo-500 inline-flex items-center gap-1 shadow-sm"
                      >
                        <span>Compare</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
