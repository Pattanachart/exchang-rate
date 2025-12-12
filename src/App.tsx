import { useState } from "react";
import {
  Search,
  Bell,
  Settings,
  Plus,
  Grid3x3,
  LayoutGrid,
} from "lucide-react";
import { MiniChart } from "./components/MiniChart";

interface ExchangeRate {
  pair: string;
  rate: number;
  change: number;
  chartData: number[];
}

export default function App() {
  const exchangeRates: ExchangeRate[] = [
    {
      pair: "USD/TWD",
      rate: 31.45,
      change: 0.15,
      chartData: [31.3, 31.35, 31.32, 31.38, 31.42, 31.4, 31.45],
    },
    {
      pair: "EUR/USD",
      rate: 1.085,
      change: -0.02,
      chartData: [1.088, 1.087, 1.086, 1.085, 1.084, 1.085, 1.085],
    },
    {
      pair: "GBP/USD",
      rate: 1.263,
      change: 0.18,
      chartData: [1.26, 1.258, 1.26, 1.262, 1.261, 1.262, 1.263],
    },
    {
      pair: "AUD/USD",
      rate: 0.654,
      change: -0.12,
      chartData: [0.656, 0.655, 0.654, 0.653, 0.654, 0.655, 0.654],
    },
    {
      pair: "USD/JPY",
      rate: 148.2,
      change: 0.25,
      chartData: [147.8, 147.9, 148.0, 148.1, 148.15, 148.18, 148.2],
    },
    {
      pair: "EUR/GBP",
      rate: 0.859,
      change: -0.08,
      chartData: [0.861, 0.86, 0.859, 0.8585, 0.859, 0.8588, 0.859],
    },
  ];

  const formatRate = (rate: number): string => {
    if (rate < 1) {
      return rate.toFixed(4);
    } else if (rate < 10) {
      return rate.toFixed(4);
    }
    return rate.toFixed(2);
  };

  const isPositive = (change: number): boolean => change >= 0;

  return (
    <div className="flex min-h-screen bg-[#0a1a2e]">
      {/* Left Sidebar */}
      <aside className="w-[60px] bg-[#0d1b2a] flex flex-col items-center py-6 border-r border-[#1a2942]">
        <div className="mb-8">
          <div className="w-10 h-10 bg-[#1a2942] rounded-lg flex items-center justify-center">
            <LayoutGrid className="w-5 h-5 text-[#4a9eff]" />
          </div>
        </div>
        <nav className="flex flex-col gap-6 w-full items-center">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-[#4a9eff]">
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-gray-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 3v18h18" />
              <path d="M18 17V9" />
              <path d="M13 17V5" />
              <path d="M8 17v-3" />
            </svg>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-gray-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-gray-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="4" />
              <line x1="21.17" y1="8" x2="12" y2="8" />
              <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
              <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
            </svg>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-gray-400">
            <Settings className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1a2942] transition-all text-gray-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <header className="h-[60px] bg-[#0d1b2a] flex items-center justify-between px-6 border-b border-[#1a2942]">
          <div className="flex items-center gap-4">
            <h1 className="m-0 text-white text-xl">
              Market Data: FX Rate Board
            </h1>
          </div>
          <div className="flex gap-3 items-center">
            <button className="w-9 h-9 rounded-lg border-none bg-[#1a2942] cursor-pointer flex items-center justify-center hover:bg-[#243447] transition-all">
              <Search className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-9 h-9 rounded-lg border-none bg-[#1a2942] cursor-pointer flex items-center justify-center hover:bg-[#243447] transition-all">
              <Bell className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-9 h-9 rounded-lg border-none bg-[#1a2942] cursor-pointer flex items-center justify-center hover:bg-[#243447] transition-all">
              <Grid3x3 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-9 h-9 rounded-lg border-none bg-[#1a2942] cursor-pointer flex items-center justify-center hover:bg-[#243447] transition-all">
              <Plus className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </header>

        {/* Content Area with Grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4 max-w-[900px]">
            {exchangeRates.map((item) => {
              const positive = isPositive(item.change);
              const borderColor = positive ? "#22c55e" : "#ef4444";
              const textColor = positive ? "#22c55e" : "#ef4444";

              return (
                <div
                  key={item.pair}
                  className="relative p-5 bg-[#0d1b2a] rounded-xl transition-all hover:scale-[1.02]"
                  style={{
                    border: `2px solid ${borderColor}`,
                    boxShadow: `0 0 20px ${borderColor}33`,
                  }}
                >
                  {/* Currency Pair */}
                  <div
                    className="text-white text-2xl mb-3"
                    style={{ fontWeight: 700 }}
                  >
                    {item.pair}
                  </div>

                  {/* Rate */}
                  <div
                    className="text-5xl mb-2"
                    style={{
                      color: textColor,
                      fontWeight: 700,
                    }}
                  >
                    {formatRate(item.rate)}
                  </div>

                  {/* Change Percentage */}
                  <div
                    className="flex items-center gap-1 mb-3"
                    style={{ color: textColor }}
                  >
                    <span>{positive ? "↑" : "↓"}</span>
                    <span>
                      {positive ? "+" : ""}
                      {item.change.toFixed(2)}%
                    </span>
                  </div>

                  {/* Mini Chart */}
                  <div className="absolute bottom-4 right-4 w-24 h-12">
                    <MiniChart data={item.chartData} isPositive={positive} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
