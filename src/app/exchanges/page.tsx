"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { exchanges, regions, totalListings } from "@/data/exchanges";
import { getStocksByExchange } from "@/data/exchangeStocks";

export default function ExchangesPage() {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExchanges = exchanges.filter(e => {
    const matchesRegion = !selectedRegion || e.region === selectedRegion;
    const matchesSearch = !searchQuery ||
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.mic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.keyIndex.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Global Exchange Directory</h1>
        <p className="text-sm text-slate-500 mt-1.5">
          {exchanges.length} stock exchanges across {regions.length} regions, covering {totalListings.toLocaleString()}+ securities.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        {[
          { value: exchanges.length.toString(), label: "Exchanges" },
          { value: `${Math.round(totalListings / 1000)}K+`, label: "Securities" },
          { value: "50+", label: "Countries" },
          { value: "30+", label: "Currencies" },
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700/80 p-4 text-center">
            <div className="text-xl sm:text-2xl font-bold text-blue-600 tabular-nums">{stat.value}</div>
            <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search exchanges, countries, MIC codes..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setSelectedRegion(null)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              !selectedRegion ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            All
          </button>
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region === selectedRegion ? null : region)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                selectedRegion === region ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="text-xs text-slate-400 mb-3">
        {filteredExchanges.length} of {exchanges.length} exchanges
        {selectedRegion && <> in <strong className="text-slate-600 dark:text-slate-300">{selectedRegion}</strong></>}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] font-medium text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-900/60">
                <th className="px-5 py-3">Exchange</th>
                <th className="px-5 py-3">Country</th>
                <th className="px-5 py-3">MIC</th>
                <th className="px-5 py-3">Currency</th>
                <th className="px-5 py-3 text-right">Listings</th>
                <th className="px-5 py-3">Key Index</th>
                <th className="px-5 py-3">Hours</th>
                <th className="px-5 py-3">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredExchanges.map(exchange => {
                const stockCount = getStocksByExchange(exchange.mic).length;
                return (
                  <tr
                    key={exchange.mic}
                    onClick={() => router.push(`/exchange/${exchange.mic}`)}
                    className="clickable-row hover:bg-blue-50/60 dark:hover:bg-slate-700/20 transition-colors group"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{exchange.name}</span>
                        {stockCount > 0 && (
                          <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded font-mono font-medium">
                            {stockCount}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{exchange.country}</td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-[11px] px-1.5 py-0.5 bg-slate-50 dark:bg-slate-700/50 rounded text-slate-600 dark:text-slate-400">{exchange.mic}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">{exchange.currency}</td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">{exchange.listings.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400">{exchange.keyIndex}</td>
                    <td className="px-5 py-3.5 text-[11px] font-mono text-slate-400">{exchange.open}–{exchange.close} {exchange.tz}</td>
                    <td className="px-5 py-3.5">
                      <span className="px-2 py-0.5 text-[10px] font-medium rounded bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400">{exchange.region}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Note */}
      <div className="mt-6 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <p className="text-xs text-slate-400">
          <strong className="text-slate-500 dark:text-slate-300">Note:</strong> Click any exchange to browse its stocks. US exchanges (NYSE, Nasdaq, AMEX) load all stocks live via the Nasdaq API. International exchanges show curated stock data.
        </p>
      </div>
    </div>
  );
}
