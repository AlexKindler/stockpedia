import Link from "next/link";
import { stocks } from "@/data/stocks";
import { exchanges, regions, totalListings } from "@/data/exchanges";
import { exchangeStocks, getStocksByExchange } from "@/data/exchangeStocks";
import StockCard from "@/components/StockCard";

const topStocks = [
  { ticker: "AAPL", name: "Apple", price: "$273.68", change: "+1.33%", positive: true },
  { ticker: "MSFT", name: "Microsoft", price: "$413.27", change: "-0.08%", positive: false },
  { ticker: "NVDA", name: "NVIDIA", price: "$188.54", change: "+3.95%", positive: true },
  { ticker: "AMZN", name: "Amazon", price: "$227.15", change: "+0.82%", positive: true },
  { ticker: "GOOG", name: "Alphabet", price: "$318.63", change: "-1.78%", positive: false },
  { ticker: "META", name: "Meta", price: "$612.77", change: "+2.14%", positive: true },
  { ticker: "TSLA", name: "Tesla", price: "$394.50", change: "+4.21%", positive: true },
  { ticker: "BRK.B", name: "Berkshire", price: "$483.20", change: "+0.33%", positive: true },
  { ticker: "JPM", name: "JPMorgan", price: "$318.28", change: "-1.19%", positive: false },
  { ticker: "LLY", name: "Eli Lilly", price: "$1,025.00", change: "-1.88%", positive: false },
];

export default function Home() {
  const exchangeCount = exchanges.length;
  const regionCount = regions.length;
  const totalStocksIndexed = Object.values(exchangeStocks).reduce((sum, arr) => sum + arr.length, 0);

  const exchangesWithStocks = exchanges
    .map(e => ({ ...e, stockCount: getStocksByExchange(e.mic).length }))
    .filter(e => e.stockCount > 0)
    .sort((a, b) => b.stockCount - a.stockCount);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M0 0h40v40H0z' fill='none' stroke='%23fff' stroke-width='0.5'/%3E%3C/svg%3E")`,
        }} />
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-blue-300 tracking-wide">Markets Live</span>
              <span className="text-xs text-blue-400/60">|</span>
              <span className="text-xs text-blue-400/80">{exchangeCount} Exchanges</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
              The Wikipedia{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400">of Stocks</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
              Free, open-access encyclopedia for every publicly traded company across {exchangeCount} exchanges. Real-time prices, financials, company profiles, and more.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/exchanges" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30">
                Browse Exchanges
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
              <Link href="/stock/apple-inc" className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold rounded-lg transition-all border border-white/10 hover:border-white/20">
                Explore a Stock
              </Link>
            </div>

            <div className="mt-14 flex gap-10 sm:gap-14">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">{exchangeCount}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Exchanges</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">7K+</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Stocks Available</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">{regionCount}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Regions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker Marquee */}
      <div className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="py-3">
          <div className="ticker-animate flex items-center gap-8 whitespace-nowrap">
            {[...topStocks, ...topStocks].map((s, i) => (
              <div key={`${s.ticker}-${i}`} className="flex items-center gap-2.5 shrink-0">
                <span className="font-mono font-semibold text-xs text-slate-700 dark:text-slate-300">{s.ticker}</span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{s.price}</span>
                <span className={`font-mono text-xs font-medium ${s.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                  {s.change}
                </span>
                <span className="text-slate-200 dark:text-slate-700 text-xs select-none">&middot;</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Stocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Featured Stocks</h2>
            <p className="text-sm text-slate-500 mt-1">In-depth company profiles with full financial data</p>
          </div>
          <Link href="/exchanges" className="hidden sm:inline-flex text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">
            View all exchanges →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stocks.map(s => (
            <StockCard key={s.slug} stock={s} />
          ))}
        </div>
      </section>

      {/* Browse by Exchange */}
      <section className="bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Browse by Exchange</h2>
              <p className="text-sm text-slate-500 mt-1">{totalStocksIndexed.toLocaleString()} stocks indexed across {exchangesWithStocks.length} exchanges</p>
            </div>
            <Link href="/exchanges" className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">
              All exchanges →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {exchangesWithStocks.slice(0, 15).map(ex => (
              <Link
                key={ex.mic}
                href={`/exchange/${ex.mic}`}
                className="group p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">{ex.mic}</span>
                  <span className="text-[11px] text-slate-400">{ex.country}</span>
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight truncate">
                  {ex.name.replace(/ \(.*\)/, "")}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{ex.stockCount} stocks</span>
                  <span className="text-xs font-mono text-slate-400">{ex.currency}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Everything You Need to Research Any Stock</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm sm:text-base">Wikipedia-level depth meets real-time market data. One page per company, covering every exchange it trades on.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", title: "Real-Time Data", desc: "Live prices, volume, and market cap from global exchanges via TradingView and Yahoo Finance." },
            { icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", title: "Company Profiles", desc: "Full company descriptions, leadership, sector analysis, and key financial ratios." },
            { icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064", title: "Truly Global", desc: `${exchangeCount} exchanges across ${regionCount} regions. From NYSE to Nairobi, equal depth everywhere.` },
            { icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z", title: "Interactive Charts", desc: "TradingView-powered charts with technical indicators, multiple timeframes, and drawing tools." },
            { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "Analyst Ratings", desc: "Consensus ratings, price targets, and recommendation trends from Wall Street analysts." },
            { icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z", title: "Full Financials", desc: "Income statements, balance sheets, cash flows, profit margins, and 50+ key ratios." },
            { icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4", title: "Cross-Listed", desc: "One canonical page per company. See all exchange listings with currency-specific data." },
            { icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", title: "Instant Search", desc: `Search across ${totalStocksIndexed.toLocaleString()}+ stocks. Find any company by name or ticker in milliseconds.` },
          ].map((feature, i) => (
            <div key={i} className="group p-5 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 hover:border-blue-200 dark:hover:border-blue-800 transition-all">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1.5">{feature.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Coverage */}
      <section className="bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Global Exchange Coverage</h2>
            <p className="text-sm text-slate-500 mt-2">{totalListings.toLocaleString()}+ securities across {exchangeCount} exchanges in {regionCount} regions</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {regions.map(region => {
              const regionExchanges = exchanges.filter(e => e.region === region);
              const regionListings = regionExchanges.reduce((sum, e) => sum + e.listings, 0);
              return (
                <Link
                  key={region}
                  href="/exchanges"
                  className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-sm transition-all"
                >
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{region}</h3>
                  <div className="mt-1.5 text-xs text-slate-500">{regionExchanges.length} exchanges</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 font-mono">{regionListings.toLocaleString()} listings</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden text-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-10 sm:p-14">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/15 rounded-full blur-[80px]" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Start Exploring the World&apos;s Markets</h2>
            <p className="text-blue-200/70 mt-3 max-w-lg mx-auto text-sm sm:text-base">Every stock, every exchange, every market. The most comprehensive stock encyclopedia on the web.</p>
            <div className="mt-8 flex justify-center gap-3 flex-wrap">
              <Link href="/exchanges" className="px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/20">
                Browse All Exchanges
              </Link>
              <Link href="/stock/apple-inc" className="px-7 py-3 bg-white/5 text-white font-semibold rounded-lg border border-white/15 hover:bg-white/10 transition-all">
                View Apple Inc.
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
