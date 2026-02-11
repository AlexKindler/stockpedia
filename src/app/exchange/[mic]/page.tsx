"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getExchangeByMic } from "@/data/exchanges";
import { getStocksByExchange } from "@/data/exchangeStocks";
import CompanyLogo from "@/components/CompanyLogo";

const US_EXCHANGES = new Set(["XNYS", "XNAS", "XASE"]);
const PAGE_SIZE = 50;

interface DynamicStock {
  ticker: string;
  name: string;
  sector: string;
  mcap: string;
  slug: string;
  price?: string;
  change?: string;
  changePct?: string;
}

export default function ExchangeDetailPage() {
  const params = useParams();
  const mic = (params.mic as string).toUpperCase();
  const exchange = getExchangeByMic(mic);
  const staticStocks = getStocksByExchange(mic);
  const isDynamic = US_EXCHANGES.has(mic);

  const [stocks, setStocks] = useState<DynamicStock[]>(isDynamic ? [] : staticStocks);
  const [total, setTotal] = useState(isDynamic ? 0 : staticStocks.length);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(isDynamic);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "ticker" | "sector">("name");
  const [source, setSource] = useState(isDynamic ? "" : "static");

  const fetchStocks = useCallback(async (p: number, search: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(p),
        limit: String(PAGE_SIZE),
      });
      if (search) params.set("search", search);
      const res = await fetch(`/api/exchange/${mic}/stocks?${params}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setStocks(data.stocks);
      setTotal(data.total);
      setSource(data.source);
    } catch {
      // Fallback to static data
      setStocks(staticStocks);
      setTotal(staticStocks.length);
      setSource("static");
    } finally {
      setLoading(false);
    }
  }, [mic, staticStocks]);

  useEffect(() => {
    if (isDynamic) {
      fetchStocks(page, searchQuery);
    }
  }, [isDynamic, page, searchQuery, fetchStocks]);

  // For static data, do client-side filtering/sorting
  const displayStocks: DynamicStock[] = useMemo(() => {
    if (isDynamic) return stocks;
    let result: DynamicStock[] = [...staticStocks];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.ticker.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q)
      );
    }
    result.sort((a, b) => {
      if (sortBy === "ticker") return a.ticker.localeCompare(b.ticker);
      if (sortBy === "sector") return a.sector.localeCompare(b.sector);
      return a.name.localeCompare(b.name);
    });
    return result;
  }, [isDynamic, stocks, staticStocks, searchQuery, sortBy]);

  const displayTotal = isDynamic ? total : displayStocks.length;
  const totalPages = Math.ceil(displayTotal / PAGE_SIZE);

  const sectors = useMemo(() => {
    const s = new Set(displayStocks.map((st) => st.sector));
    return Array.from(s).sort();
  }, [displayStocks]);

  // Debounced search for dynamic
  useEffect(() => {
    if (!isDynamic) {
      setSearchQuery(searchInput);
      return;
    }
    const timer = setTimeout(() => {
      setPage(1);
      setSearchQuery(searchInput);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, isDynamic]);

  if (!exchange) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Exchange Not Found</h1>
        <p className="text-slate-500 mb-8">
          No exchange found with MIC code &quot;{mic}&quot;.
        </p>
        <Link href="/exchanges" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          View All Exchanges
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/exchanges" className="hover:text-blue-600 transition-colors">Exchanges</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-medium">{exchange.name}</span>
      </nav>

      {/* Exchange Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 md:p-8 mb-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl md:text-3xl font-bold">{exchange.name}</h1>
              <span className="font-mono text-sm px-2.5 py-1 bg-white/20 rounded-md">{exchange.mic}</span>
            </div>
            <div className="flex items-center gap-4 text-blue-100 text-sm flex-wrap">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" /></svg>
                {exchange.country}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {exchange.open}–{exchange.close} {exchange.tz}
              </span>
              <span className="font-mono">{exchange.currency}</span>
              <span>{exchange.region}</span>
            </div>
          </div>
          <div className="flex gap-4 text-center">
            <div className="bg-white/10 rounded-lg px-5 py-3">
              <div className="text-2xl font-bold">{(isDynamic && total > 0 ? total : exchange.listings).toLocaleString()}</div>
              <div className="text-xs text-blue-200">{isDynamic && source === "nasdaq-api" ? "Total Stocks" : "Total Listings"}</div>
            </div>
            {isDynamic && source === "nasdaq-api" && (
              <div className="bg-white/10 rounded-lg px-5 py-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <div className="text-sm font-semibold">Live</div>
                </div>
                <div className="text-xs text-blue-200">Real-time data</div>
              </div>
            )}
          </div>
        </div>
        {exchange.keyIndex !== "—" && (
          <div className="mt-4 pt-4 border-t border-white/20 text-sm text-blue-100">
            Key Index: <span className="font-semibold text-white">{exchange.keyIndex}</span>
          </div>
        )}
      </div>

      {/* Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{displayTotal.toLocaleString()}</div>
          <div className="text-xs text-slate-500 mt-1">{searchQuery ? "Matching" : "Total"} Stocks</div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{sectors.length}</div>
          <div className="text-xs text-slate-500 mt-1">Sectors</div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600 font-mono">{exchange.currency}</div>
          <div className="text-xs text-slate-500 mt-1">Currency</div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{exchange.region}</div>
          <div className="text-xs text-slate-500 mt-1">Region</div>
        </div>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search stocks by name, ticker, or sector..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        {!isDynamic && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Sort:</span>
            {(["name", "ticker", "sector"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors capitalize ${
                  sortBy === s
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results count + pagination info */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-slate-500">
          {isDynamic ? (
            <>
              Page {page} of {totalPages.toLocaleString()} ({displayTotal.toLocaleString()} stocks)
              {searchQuery && <span> matching &quot;{searchQuery}&quot;</span>}
            </>
          ) : (
            <>
              Showing {displayStocks.length} of {staticStocks.length} stocks
              {searchQuery && <span> matching &quot;{searchQuery}&quot;</span>}
            </>
          )}
        </div>
        {loading && (
          <div className="flex items-center gap-2 text-sm text-blue-600">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading...
          </div>
        )}
      </div>

      {/* Stocks Table */}
      {loading && stocks.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="px-6 py-4 flex items-center gap-4 animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
                </div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
              </div>
            ))}
          </div>
        </div>
      ) : displayStocks.length > 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider bg-slate-50 dark:bg-slate-900/50 sticky top-0">
                  <th className="px-6 py-3">Company</th>
                  <th className="px-6 py-3">Ticker</th>
                  {!isDynamic && <th className="px-6 py-3">Sector</th>}
                  {isDynamic && source === "nasdaq-api" && (
                    <>
                      <th className="px-6 py-3 text-right">Price</th>
                      <th className="px-6 py-3 text-right">Change</th>
                    </>
                  )}
                  <th className="px-6 py-3 text-right">Market Cap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {displayStocks.map((stock, idx) => (
                  <tr key={`${stock.ticker}-${idx}`} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                    <td className="px-6 py-3">
                      <Link href={`/stock/${stock.slug}`} className="flex items-center gap-3">
                        <CompanyLogo slug={stock.slug} name={stock.name} ticker={stock.ticker} size="sm" />
                        <span className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors truncate max-w-[200px] sm:max-w-[300px]">
                          {stock.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-6 py-3">
                      <Link href={`/stock/${stock.slug}`}>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{stock.ticker}</span>
                      </Link>
                    </td>
                    {!isDynamic && (
                      <td className="px-6 py-3">
                        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {stock.sector}
                        </span>
                      </td>
                    )}
                    {isDynamic && source === "nasdaq-api" && (
                      <>
                        <td className="px-6 py-3 text-right font-mono font-semibold text-slate-900 dark:text-white">
                          {stock.price ?? "—"}
                        </td>
                        <td className="px-6 py-3 text-right font-mono text-sm">
                          {stock.changePct ? (
                            <span className={stock.changePct.startsWith("-") ? "text-red-500" : "text-green-500"}>
                              {stock.changePct}
                            </span>
                          ) : "—"}
                        </td>
                      </>
                    )}
                    <td className="px-6 py-3 text-right font-mono font-semibold text-slate-900 dark:text-white">
                      {stock.mcap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
          <svg className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            {searchQuery ? "No Stocks Found" : "Stock Data Coming Soon"}
          </h3>
          <p className="text-slate-500 max-w-md mx-auto">
            {searchQuery
              ? `No stocks match "${searchQuery}". Try a different search term.`
              : `We're actively adding stocks for ${exchange.name}. This exchange lists ${exchange.listings.toLocaleString()} securities — check back soon for full coverage.`}
          </p>
        </div>
      )}

      {/* Pagination */}
      {isDynamic && totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(1)}
            disabled={page === 1 || loading}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            First
          </button>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Prev
          </button>

          {/* Page numbers */}
          {(() => {
            const pages: number[] = [];
            const start = Math.max(1, page - 2);
            const end = Math.min(totalPages, page + 2);
            for (let i = start; i <= end; i++) pages.push(i);
            return pages.map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                disabled={loading}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  p === page
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                } disabled:cursor-not-allowed`}
              >
                {p}
              </button>
            ));
          })()}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || loading}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
          <button
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages || loading}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Last
          </button>
        </div>
      )}

      {/* Sector Breakdown (static exchanges only) */}
      {!isDynamic && sectors.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Sector Breakdown</h2>
          <div className="flex flex-wrap gap-2">
            {sectors.map((sector) => {
              const count = displayStocks.filter((s) => s.sector === sector).length;
              return (
                <button
                  key={sector}
                  onClick={() => setSearchInput(sector)}
                  className="px-3 py-1.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all"
                >
                  <span className="font-medium text-slate-700 dark:text-slate-300">{sector}</span>
                  <span className="ml-1.5 text-xs text-slate-400">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Source Note */}
      <div className="mt-8 p-4 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <p className="text-sm text-slate-500">
          {source === "nasdaq-api" ? (
            <>
              <strong className="text-slate-700 dark:text-slate-300">Live Data:</strong>{" "}
              Showing all {total.toLocaleString()} stocks listed on {exchange.name} with real-time prices from Nasdaq.
              Data is for informational purposes only.
            </>
          ) : (
            <>
              <strong className="text-slate-700 dark:text-slate-300">Note:</strong>{" "}
              {exchange.name} has approximately {exchange.listings.toLocaleString()} total listings.
              StockPedia currently covers {staticStocks.length} of the largest companies by market cap. Data is for informational purposes only.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
