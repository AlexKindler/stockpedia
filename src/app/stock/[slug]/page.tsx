"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getStockBySlug } from "@/data/stocks";
import { getExchangeStockBySlug, getStocksByExchange, brandColors } from "@/data/exchangeStocks";
import { exchanges } from "@/data/exchanges";
import PriceChart from "@/components/PriceChart";
import CompanyLogo from "@/components/CompanyLogo";

const tabs = ["Overview", "Financials", "News", "History", "Leadership", "ESG", "Analysts", "Peers"];
const fullTabs = ["Overview", "Financials", "Chart", "Analysts", "Sector Peers"];

/* eslint-disable @typescript-eslint/no-explicit-any */
function formatNum(n: number | undefined | null): string {
  if (!n) return "—";
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(2)}`;
}
function formatVol(n: number | undefined | null): string {
  if (!n) return "—";
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toLocaleString();
}
function pct(n: number | undefined | null): string {
  if (!n) return "—";
  return `${(n * 100).toFixed(2)}%`;
}

// Map exchange MIC to Yahoo Finance ticker suffix
const micToYahooSuffix: Record<string, string> = {
  XNYS: "", XNAS: "", XASE: "",
  XLON: ".L", XPAR: ".PA", XAMS: ".AS", XETR: ".DE", XMIL: ".MI",
  XMAD: ".MC", XSWX: ".SW", XSTO: ".ST", XOSL: ".OL", XHEL: ".HE",
  XWAR: ".WA", XIST: ".IS", XLIS: ".LS",
  XJPX: ".T", XHKG: ".HK", XSHG: ".SS", XSHE: ".SZ", XTAI: ".TW",
  XKRX: ".KS", XKOS: ".KQ", XSES: ".SI", XIDX: ".JK", XBOM: ".BO",
  XNSE: ".NS", XBKK: ".BK", XKLS: ".KL",
  XASX: ".AX", XNZE: ".NZ",
  XTSE: ".TO", XTSX: ".V", XMEX: ".MX",
  BVMF: ".SA", XBUE: ".BA", XSGO: ".SN",
  XJSE: ".JO", XCAI: ".CA", XNSA: ".LG",
  XSAU: ".SR", XQAT: ".QA", XDFM: ".AE", XTAE: ".TA",
};

function getYahooSymbol(ticker: string, exchangeMic: string): string {
  const suffix = micToYahooSuffix[exchangeMic] ?? "";
  return `${ticker}${suffix}`;
}

function useStockData(ticker: string, exchangeMic: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    const yahooSymbol = getYahooSymbol(ticker, exchangeMic);
    fetch(`/api/stock/${encodeURIComponent(yahooSymbol)}`)
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(d => { if (!cancelled) { setData(d); setLoading(false); } })
      .catch(() => { if (!cancelled) { setError(true); setLoading(false); } });
    return () => { cancelled = true; };
  }, [ticker, exchangeMic]);

  return { data, loading, error };
}

function LoadingPulse() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
    </div>
  );
}

function ExchangeStockPage({ slug, exchangeStock }: { slug: string; exchangeStock: { ticker: string; name: string; sector: string; mcap: string; slug: string; exchangeMic: string } }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const colors = brandColors[slug];
  const gradientFrom = colors?.from ?? "from-blue-600";
  const gradientTo = colors?.to ?? "to-blue-800";
  const exchange = exchanges.find(e => e.mic === exchangeStock.exchangeMic);
  const { data: yahoo, loading } = useStockData(exchangeStock.ticker, exchangeStock.exchangeMic);

  const name = yahoo?.name || exchangeStock.name;
  const sector = yahoo?.sector || exchangeStock.sector;
  const industry = yahoo?.industry || "";
  const price = yahoo?.price ?? 0;
  const change = yahoo?.change ?? 0;
  const changePct = yahoo?.changePct ?? 0;
  const isPositive = change >= 0;
  const mcap = yahoo?.marketCap ? formatNum(yahoo.marketCap) : exchangeStock.mcap;
  const cur = yahoo?.currency === "USD" ? "$" : yahoo?.currency === "GBP" ? "\u00A3" : yahoo?.currency === "EUR" ? "\u20AC" : yahoo?.currency === "JPY" ? "\u00A5" : yahoo?.currency ? `${yahoo.currency} ` : "$";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="text-slate-300">/</span>
        <Link href="/exchanges" className="hover:text-blue-600 transition-colors">Exchanges</Link>
        <span className="text-slate-300">/</span>
        <Link href={`/exchange/${exchangeStock.exchangeMic}`} className="hover:text-blue-600 transition-colors">{exchange?.name ?? exchangeStock.exchangeMic}</Link>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 dark:text-white font-medium">{exchangeStock.ticker}</span>
      </nav>

      {/* Header Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden mb-6">
        <div className={`h-1 bg-gradient-to-r ${gradientFrom} ${gradientTo}`} />
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <CompanyLogo slug={slug} name={name} ticker={exchangeStock.ticker} size="xl" />
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{name}</h1>
                  <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">{exchangeStock.ticker}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5 flex-wrap text-sm text-slate-500">
                  <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium">{sector}</span>
                  {industry && <span className="text-slate-400">{industry}</span>}
                  <span className="text-slate-300">|</span>
                  <span>{exchange?.name ?? exchangeStock.exchangeMic}</span>
                  {yahoo?.city && yahoo?.country && (
                    <>
                      <span className="text-slate-300">|</span>
                      <span>{yahoo.city}{yahoo.state ? `, ${yahoo.state}` : ""}, {yahoo.country}</span>
                    </>
                  )}
                </div>
                {yahoo?.website && (
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <a href={yahoo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                      Website
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Price Panel */}
            <div className="lg:text-right">
              {loading ? (
                <div className="animate-pulse">
                  <div className="h-10 w-32 bg-slate-200 dark:bg-slate-700 rounded mb-2" />
                  <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
              ) : price > 0 ? (
                <>
                  <div className="flex items-baseline gap-3 lg:justify-end">
                    <span className="text-3xl md:text-4xl font-mono font-bold text-slate-900 dark:text-white">
                      {cur}{price.toFixed(2)}
                    </span>
                    <span className={`text-lg font-mono font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{changePct.toFixed(2)}%)
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {yahoo?.exchange} · {yahoo?.currency ?? exchange?.currency}
                  </div>
                </>
              ) : (
                <div className="text-right">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Market Cap</div>
                  <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white">{mcap}</div>
                </div>
              )}
            </div>
          </div>

          {/* Key Stats Bar */}
          {!loading && yahoo && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
              {[
                { label: "Market Cap", value: mcap },
                { label: "P/E Ratio", value: yahoo.pe ? yahoo.pe.toFixed(1) : "N/A" },
                { label: "EPS (TTM)", value: yahoo.eps ? `${cur}${yahoo.eps.toFixed(2)}` : "N/A" },
                { label: "Div Yield", value: yahoo.divYield ? `${yahoo.divYield.toFixed(2)}%` : "N/A" },
                { label: "52W High", value: yahoo.high52w ? `${cur}${yahoo.high52w.toFixed(2)}` : "N/A" },
                { label: "52W Low", value: yahoo.low52w ? `${cur}${yahoo.low52w.toFixed(2)}` : "N/A" },
                { label: "Beta", value: yahoo.beta ? yahoo.beta.toFixed(2) : "N/A" },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                  <div className="font-mono font-semibold text-sm text-slate-900 dark:text-white">{stat.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700 mb-6 overflow-x-auto">
        <div className="flex gap-0 min-w-max">
          {fullTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === "Overview" && (
            <div className="space-y-6">
              <PriceChart symbol={exchangeStock.ticker} exchange={exchangeStock.exchangeMic} />

              {/* Company Description */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">About {name}</h2>
                {loading ? <LoadingPulse /> : yahoo?.description ? (
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{yahoo.description}</p>
                ) : (
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {name} ({exchangeStock.ticker}) is a publicly traded company listed on the {exchange?.name ?? exchangeStock.exchangeMic}.
                    The company operates in the <strong>{sector}</strong> sector with a market capitalization of <strong>{mcap}</strong>.
                  </p>
                )}
              </div>

              {/* Key Statistics */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Key Statistics</h2>
                {loading ? <LoadingPulse /> : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Previous Close", value: yahoo?.previousClose ? `${cur}${yahoo.previousClose.toFixed(2)}` : "—" },
                      { label: "Open", value: yahoo?.open ? `${cur}${yahoo.open.toFixed(2)}` : "—" },
                      { label: "Day High", value: yahoo?.dayHigh ? `${cur}${yahoo.dayHigh.toFixed(2)}` : "—" },
                      { label: "Day Low", value: yahoo?.dayLow ? `${cur}${yahoo.dayLow.toFixed(2)}` : "—" },
                      { label: "Volume", value: formatVol(yahoo?.volume) },
                      { label: "Avg Volume", value: formatVol(yahoo?.avgVolume) },
                      { label: "52W High", value: yahoo?.high52w ? `${cur}${yahoo.high52w.toFixed(2)}` : "—" },
                      { label: "52W Low", value: yahoo?.low52w ? `${cur}${yahoo.low52w.toFixed(2)}` : "—" },
                      { label: "50 Day Avg", value: yahoo?.fiftyDayAvg ? `${cur}${yahoo.fiftyDayAvg.toFixed(2)}` : "—" },
                      { label: "200 Day Avg", value: yahoo?.twoHundredDayAvg ? `${cur}${yahoo.twoHundredDayAvg.toFixed(2)}` : "—" },
                      { label: "Shares Outstanding", value: formatVol(yahoo?.sharesOutstanding) },
                      { label: "Float", value: formatVol(yahoo?.floatShares) },
                    ].map(stat => (
                      <div key={stat.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                        <div className="text-xs text-slate-500">{stat.label}</div>
                        <div className="font-mono text-sm font-medium text-slate-900 dark:text-white">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "Financials" && (
            <div className="space-y-6">
              {/* Valuation */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Valuation</h2>
                {loading ? <LoadingPulse /> : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Market Cap", value: formatNum(yahoo?.marketCap) },
                      { label: "Trailing P/E", value: yahoo?.pe ? yahoo.pe.toFixed(2) : "N/A" },
                      { label: "Forward P/E", value: yahoo?.forwardPe ? yahoo.forwardPe.toFixed(2) : "N/A" },
                      { label: "EPS (TTM)", value: yahoo?.eps ? `${cur}${yahoo.eps.toFixed(2)}` : "N/A" },
                      { label: "Price/Book", value: yahoo?.priceToBook ? yahoo.priceToBook.toFixed(2) : "N/A" },
                      { label: "Book Value", value: yahoo?.bookValue ? `${cur}${yahoo.bookValue.toFixed(2)}` : "N/A" },
                    ].map(stat => (
                      <div key={stat.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                        <div className="text-xs text-slate-500">{stat.label}</div>
                        <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Profitability */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Profitability & Health</h2>
                {loading ? <LoadingPulse /> : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Revenue", value: formatNum(yahoo?.totalRevenue) },
                      { label: "Revenue/Share", value: yahoo?.revenuePerShare ? `$${yahoo.revenuePerShare.toFixed(2)}` : "N/A" },
                      { label: "Profit Margin", value: pct(yahoo?.profitMargin) },
                      { label: "Operating Margin", value: pct(yahoo?.operatingMargin) },
                      { label: "Return on Equity", value: pct(yahoo?.returnOnEquity) },
                      { label: "Return on Assets", value: pct(yahoo?.returnOnAssets) },
                      { label: "Debt/Equity", value: yahoo?.debtToEquity ? yahoo.debtToEquity.toFixed(2) : "N/A" },
                      { label: "Current Ratio", value: yahoo?.currentRatio ? yahoo.currentRatio.toFixed(2) : "N/A" },
                      { label: "Free Cash Flow", value: formatNum(yahoo?.freeCashflow) },
                    ].map(stat => (
                      <div key={stat.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                        <div className="text-xs text-slate-500">{stat.label}</div>
                        <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dividends */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Dividend</h2>
                {loading ? <LoadingPulse /> : (
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Dividend Yield", value: yahoo?.divYield ? `${yahoo.divYield.toFixed(2)}%` : "N/A" },
                      { label: "Annual Dividend Rate", value: yahoo?.divRate ? `${cur}${yahoo.divRate.toFixed(2)}` : "N/A" },
                    ].map(stat => (
                      <div key={stat.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                        <div className="text-xs text-slate-500">{stat.label}</div>
                        <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "Chart" && (
            <PriceChart symbol={exchangeStock.ticker} exchange={exchangeStock.exchangeMic} />
          )}

          {activeTab === "Analysts" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Analyst Ratings</h2>
                {loading ? <LoadingPulse /> : yahoo?.numberOfAnalysts > 0 ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-center">
                        <div className="text-xs text-slate-500 mb-1">Consensus</div>
                        <div className="text-xl font-bold text-green-600 capitalize">{yahoo.recommendationKey || "N/A"}</div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                        <div className="text-xs text-slate-500 mb-1">Avg Target</div>
                        <div className="text-xl font-bold font-mono">{cur}{yahoo.targetMeanPrice?.toFixed(2) ?? "N/A"}</div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                        <div className="text-xs text-slate-500 mb-1">Target Range</div>
                        <div className="text-sm font-mono font-bold">{cur}{yahoo.targetLowPrice?.toFixed(0)}–{cur}{yahoo.targetHighPrice?.toFixed(0)}</div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                        <div className="text-xs text-slate-500 mb-1">Analysts</div>
                        <div className="text-xl font-bold">{yahoo.numberOfAnalysts}</div>
                      </div>
                    </div>

                    {/* Recommendation Trend */}
                    {yahoo.recommendationTrend?.length > 0 && (
                      <>
                        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Recommendation Trend</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                                <th className="pb-2 pr-4">Period</th>
                                <th className="pb-2 pr-4 text-center">Strong Buy</th>
                                <th className="pb-2 pr-4 text-center">Buy</th>
                                <th className="pb-2 pr-4 text-center">Hold</th>
                                <th className="pb-2 pr-4 text-center">Sell</th>
                                <th className="pb-2 text-center">Strong Sell</th>
                              </tr>
                            </thead>
                            <tbody>
                              {yahoo.recommendationTrend.map((t: any) => (
                                <tr key={t.period} className="border-b border-slate-100 dark:border-slate-700/50">
                                  <td className="py-3 pr-4 font-medium">{t.period}</td>
                                  <td className="py-3 pr-4 text-center font-mono text-green-700 dark:text-green-400">{t.strongBuy}</td>
                                  <td className="py-3 pr-4 text-center font-mono text-green-600">{t.buy}</td>
                                  <td className="py-3 pr-4 text-center font-mono text-slate-500">{t.hold}</td>
                                  <td className="py-3 pr-4 text-center font-mono text-red-500">{t.sell}</td>
                                  <td className="py-3 text-center font-mono text-red-700 dark:text-red-400">{t.strongSell}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <p className="text-slate-500 text-center py-4">No analyst data available for this stock.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "Sector Peers" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{sector} Peers on {exchange?.name ?? exchangeStock.exchangeMic}</h2>
              <SectorPeers currentSlug={slug} sector={exchangeStock.sector} exchangeMic={exchangeStock.exchangeMic} />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h3>
            {loading ? <LoadingPulse /> : (
              <div className="space-y-3">
                {[
                  { label: "Market Cap", value: mcap },
                  { label: "P/E Ratio", value: yahoo?.pe ? yahoo.pe.toFixed(1) : "N/A" },
                  { label: "EPS (TTM)", value: yahoo?.eps ? `${cur}${yahoo.eps.toFixed(2)}` : "N/A" },
                  { label: "Div Yield", value: yahoo?.divYield ? `${yahoo.divYield.toFixed(2)}%` : "N/A" },
                  { label: "52W Range", value: yahoo?.low52w && yahoo?.high52w ? `${cur}${yahoo.low52w.toFixed(0)}–${cur}${yahoo.high52w.toFixed(0)}` : "—" },
                  { label: "Volume", value: formatVol(yahoo?.volume) },
                  { label: "Avg Volume", value: formatVol(yahoo?.avgVolume) },
                  { label: "Beta", value: yahoo?.beta ? yahoo.beta.toFixed(2) : "N/A" },
                ].map(stat => (
                  <div key={stat.label} className="flex justify-between items-center text-sm border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0">
                    <span className="text-slate-500">{stat.label}</span>
                    <span className="font-mono font-medium text-slate-900 dark:text-white">{stat.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {!loading && yahoo?.numberOfAnalysts > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Analyst Consensus</h3>
              <div className="text-center mb-3">
                <span className={`inline-block px-4 py-2 rounded-lg text-lg font-bold capitalize ${
                  yahoo.recommendationKey?.includes("buy") ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-slate-100 text-slate-700'
                }`}>{yahoo.recommendationKey}</span>
              </div>
              <div className="text-center text-sm text-slate-500">
                Avg Target: <span className="font-mono font-bold text-slate-900 dark:text-white">{cur}{yahoo.targetMeanPrice?.toFixed(2)}</span>
              </div>
              <div className="text-center text-xs text-slate-400 mt-1">
                Based on {yahoo.numberOfAnalysts} analysts
              </div>
            </div>
          )}

          {!loading && yahoo && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Company Info</h3>
              <div className="space-y-2 text-sm">
                {[
                  ...(yahoo.ceo ? [{ label: "CEO", value: yahoo.ceo }] : []),
                  { label: "Sector", value: sector },
                  ...(industry ? [{ label: "Industry", value: industry }] : []),
                  ...(yahoo.employees > 0 ? [{ label: "Employees", value: yahoo.employees.toLocaleString() }] : []),
                  ...(yahoo.city ? [{ label: "Location", value: `${yahoo.city}${yahoo.state ? `, ${yahoo.state}` : ""}, ${yahoo.country}` }] : []),
                ].map(info => (
                  <div key={info.label} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0">
                    <span className="text-slate-500">{info.label}</span>
                    <span className="text-slate-900 dark:text-white font-medium text-right max-w-[60%] truncate">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {exchange && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Exchange Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                  <span className="text-slate-500">Exchange</span>
                  <Link href={`/exchange/${exchange.mic}`} className="text-blue-600 hover:underline font-medium">{exchange.name}</Link>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                  <span className="text-slate-500">Key Index</span>
                  <span className="text-slate-900 dark:text-white font-medium">{exchange.keyIndex}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                  <span className="text-slate-500">Hours</span>
                  <span className="text-slate-900 dark:text-white font-medium">{exchange.open}–{exchange.close} {exchange.tz}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Listings</span>
                  <span className="text-slate-900 dark:text-white font-medium">{exchange.listings.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <p className="text-xs text-amber-800 dark:text-amber-300 italic">
              StockPedia provides information for educational purposes only. This is not financial advice. Always do your own research before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */

function SectorPeers({ currentSlug, sector, exchangeMic }: { currentSlug: string; sector: string; exchangeMic: string }) {
  const stocks = getStocksByExchange(exchangeMic);
  const peers = stocks.filter(s => s.sector === sector && s.slug !== currentSlug).slice(0, 10);

  if (peers.length === 0) {
    return <p className="text-slate-500 text-center py-4">No sector peers found on this exchange.</p>;
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
          <th className="pb-2 pr-4">Company</th>
          <th className="pb-2 pr-4">Ticker</th>
          <th className="pb-2 pr-4">Sector</th>
          <th className="pb-2 text-right">MCap</th>
        </tr>
      </thead>
      <tbody>
        {peers.map(peer => (
          <tr key={peer.slug} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30">
            <td className="py-3 pr-4">
              <Link href={`/stock/${peer.slug}`} className="flex items-center gap-2">
                <CompanyLogo slug={peer.slug} name={peer.name} ticker={peer.ticker} size="sm" />
                <span className="font-medium text-blue-600 hover:underline">{peer.name}</span>
              </Link>
            </td>
            <td className="py-3 pr-4 font-mono font-bold">{peer.ticker}</td>
            <td className="py-3 pr-4 text-slate-500">{peer.sector}</td>
            <td className="py-3 text-right font-mono">{peer.mcap}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function StockPage() {
  const params = useParams();
  const slug = params.slug as string;
  const stock = getStockBySlug(slug);
  const exchangeStock = getExchangeStockBySlug(slug);
  const [activeTab, setActiveTab] = useState("Overview");

  // Exchange stocks get a full professional page (no "coming soon")
  if (!stock && exchangeStock) {
    return <ExchangeStockPage slug={slug} exchangeStock={{ ...exchangeStock, exchangeMic: exchangeStock.exchangeMic ?? "" }} />;
  }

  if (!stock) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Stock Not Found</h1>
        <p className="text-slate-500 mb-8">The stock you&apos;re looking for doesn&apos;t exist in our database yet.</p>
        <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
          Back to Home
        </Link>
      </div>
    );
  }

  const isPositive = stock.changePct >= 0;
  const colors = brandColors[slug];
  const gradientFrom = colors?.from ?? "from-blue-600";
  const gradientTo = colors?.to ?? "to-blue-800";
  const exchange = exchanges.find(e => e.mic === stock.exchangeMic);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="text-slate-300">/</span>
        <Link href="/exchanges" className="hover:text-blue-600 transition-colors">Exchanges</Link>
        <span className="text-slate-300">/</span>
        <Link href={`/exchange/${stock.exchangeMic}`} className="hover:text-blue-600 transition-colors">{stock.exchange}</Link>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 dark:text-white font-medium">{stock.ticker}</span>
      </nav>

      {/* Header Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden mb-6">
        <div className={`h-1 bg-gradient-to-r ${gradientFrom} ${gradientTo}`} />
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <CompanyLogo slug={slug} name={stock.name} ticker={stock.ticker} size="xl" />
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{stock.name}</h1>
                  <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">{stock.ticker}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5 flex-wrap text-sm text-slate-500">
                  <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium">{stock.sector}</span>
                  <span>{stock.hq}</span>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span className="hidden sm:inline">Founded {stock.founded}</span>
                  <span className="text-slate-300">|</span>
                  <span>CEO: {stock.ceo}</span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <a href={stock.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                    Website
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                  <a href={stock.irUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                    Investor Relations
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Price Panel */}
            <div className="lg:text-right">
              <div className="flex items-baseline gap-3 lg:justify-end">
                <span className="text-3xl md:text-4xl font-mono font-bold text-slate-900 dark:text-white">${stock.price.toFixed(2)}</span>
                <span className={`text-lg font-mono font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePct.toFixed(2)}%)
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {stock.exchange} · {stock.exchangeMic} · Last updated Feb 10, 2026 4:00 PM ET
              </div>

              {stock.listings.length > 1 && (
                <div className="mt-3 flex items-center gap-2 lg:justify-end">
                  <span className="text-xs text-slate-500">Exchange:</span>
                  <div className="flex gap-1">
                    {stock.listings.map(l => (
                      <button
                        key={l.mic}
                        className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                          l.type === "Primary"
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {l.exchange} ({l.ticker})
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Key Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
            {[
              { label: "Market Cap", value: stock.mcap },
              { label: "P/E Ratio", value: stock.pe > 0 ? stock.pe.toFixed(1) : "N/A" },
              { label: "EPS (TTM)", value: `$${stock.eps.toFixed(2)}` },
              { label: "Div Yield", value: `${stock.divYield.toFixed(2)}%` },
              { label: "52W High", value: `$${stock.high52w.toFixed(2)}` },
              { label: "52W Low", value: `$${stock.low52w.toFixed(2)}` },
              { label: "Beta", value: stock.beta.toFixed(2) },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                <div className="font-mono font-semibold text-sm text-slate-900 dark:text-white">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart - TradingView */}
      <PriceChart symbol={stock.ticker} exchange={stock.exchangeMic} />

      {/* Tabs */}
      <div className="mt-6 border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
        <div className="flex gap-0 min-w-max">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content + Sidebar */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === "Overview" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">About {stock.name}</h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">{stock.overview}</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">One-Line Summary</h2>
                <p className="text-slate-600 dark:text-slate-300 italic">&quot;{stock.blurb}&quot;</p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Key Statistics</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Volume", value: stock.volume },
                    { label: "Avg Vol (30d)", value: stock.avgVolume },
                    { label: "Shares Out", value: stock.sharesOut },
                    { label: "Float", value: stock.float },
                    { label: "Bid", value: `$${stock.bid.toFixed(2)}` },
                    { label: "Ask", value: `$${stock.ask.toFixed(2)}` },
                    { label: "Employees", value: stock.employees },
                    { label: "ISIN", value: stock.isin },
                    { label: "Industry", value: stock.industry },
                  ].map(stat => (
                    <div key={stat.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                      <div className="text-xs text-slate-500">{stat.label}</div>
                      <div className="font-mono text-sm font-medium text-slate-900 dark:text-white">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {stock.listings.length > 1 && (
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Exchange Listings</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                          <th className="pb-2 pr-4">Exchange</th>
                          <th className="pb-2 pr-4">Ticker</th>
                          <th className="pb-2 pr-4">Currency</th>
                          <th className="pb-2 pr-4">Type</th>
                          <th className="pb-2 pr-4 text-right">Price</th>
                          <th className="pb-2 text-right">Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stock.listings.map(l => (
                          <tr key={l.mic} className="border-b border-slate-100 dark:border-slate-700/50">
                            <td className="py-3 pr-4 font-medium">{l.exchange}</td>
                            <td className="py-3 pr-4 font-mono font-bold text-blue-600">{l.ticker}</td>
                            <td className="py-3 pr-4">{l.currency}</td>
                            <td className="py-3 pr-4">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                l.type === "Primary" ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                              }`}>{l.type}</span>
                            </td>
                            <td className="py-3 pr-4 text-right font-mono">{l.currency === "USD" ? '$' : ''}{l.price.toFixed(2)}</td>
                            <td className={`py-3 text-right font-mono ${l.changePct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {l.changePct >= 0 ? '+' : ''}{l.changePct.toFixed(2)}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "Financials" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Income Statement (Annual)</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                        <th className="pb-2 pr-4">Year</th>
                        <th className="pb-2 pr-4 text-right">Revenue</th>
                        <th className="pb-2 pr-4 text-right">Net Income</th>
                        <th className="pb-2 text-right">EPS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stock.financials.annual.map(row => (
                        <tr key={row.year} className="border-b border-slate-100 dark:border-slate-700/50">
                          <td className="py-3 pr-4 font-medium">{row.year}</td>
                          <td className="py-3 pr-4 text-right font-mono">{row.revenue}</td>
                          <td className="py-3 pr-4 text-right font-mono">{row.netIncome}</td>
                          <td className="py-3 text-right font-mono">{row.eps}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Key Ratios</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {stock.financials.ratios.map(r => (
                    <div key={r.label} className="border-b border-slate-100 dark:border-slate-700 pb-2">
                      <div className="text-xs text-slate-500">{r.label}</div>
                      <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">{r.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {stock.dividends.length > 0 && (
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Dividend History</h2>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                        <th className="pb-2 pr-4">Ex-Date</th>
                        <th className="pb-2 pr-4 text-right">Amount</th>
                        <th className="pb-2 text-right">Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stock.dividends.map((d, i) => (
                        <tr key={i} className="border-b border-slate-100 dark:border-slate-700/50">
                          <td className="py-3 pr-4">{d.date}</td>
                          <td className="py-3 pr-4 text-right font-mono">${d.amount.toFixed(2)}</td>
                          <td className="py-3 text-right">{d.frequency}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "News" && (
            <div className="space-y-4">
              {stock.news.length > 0 ? stock.news.map((article, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white hover:text-blue-600 cursor-pointer">{article.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{article.summary}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs">
                    <span className="text-slate-400">{article.source}</span>
                    <span className="text-slate-400">{article.date}</span>
                    <span className={`px-2 py-0.5 rounded-full font-medium ${
                      article.sentiment === "Positive" ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : article.sentiment === "Negative" ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}>{article.sentiment}</span>
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">{article.category}</span>
                  </div>
                </div>
              )) : (
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 text-center">
                  <p className="text-slate-500">No news available for this stock yet.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "History" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Company History</h2>
              <div className="prose dark:prose-invert max-w-none">
                {stock.history.split('\n\n').map((p, i) => (
                  <p key={i} className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{p}</p>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Leadership" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Leadership & Governance</h2>
              <div className="space-y-4">
                {stock.leadership.map((person, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center text-white font-bold">
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{person.name}</div>
                      <div className="text-sm text-slate-500">{person.role} · Since {person.since}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ESG" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">ESG Ratings</h2>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                    <div className="text-xs text-slate-500 mb-1">MSCI ESG Rating</div>
                    <div className="text-3xl font-bold text-blue-600">{stock.esg.msci}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                    <div className="text-xs text-slate-500 mb-1">Sustainalytics Risk</div>
                    <div className="text-3xl font-bold text-blue-600">{stock.esg.sustainalytics}</div>
                  </div>
                </div>
                {[
                  { label: "Environmental", value: stock.esg.environmental, color: "text-green-600" },
                  { label: "Social", value: stock.esg.social, color: "text-blue-600" },
                  { label: "Governance", value: stock.esg.governance, color: "text-purple-600" },
                ].map(item => (
                  <div key={item.label} className="mb-4 pb-4 border-b border-slate-100 dark:border-slate-700 last:border-0">
                    <h3 className={`font-semibold ${item.color} mb-1`}>{item.label}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Analysts" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Analyst Ratings</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-center">
                    <div className="text-xs text-slate-500 mb-1">Consensus</div>
                    <div className="text-xl font-bold text-green-600">{stock.analysts.consensus}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                    <div className="text-xs text-slate-500 mb-1">Avg Target</div>
                    <div className="text-xl font-bold font-mono">${stock.analysts.avgTarget}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                    <div className="text-xs text-slate-500 mb-1">Range</div>
                    <div className="text-sm font-mono font-bold">${stock.analysts.lowTarget}–${stock.analysts.highTarget}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-center">
                    <div className="text-xs text-slate-500 mb-1">Analysts</div>
                    <div className="text-xl font-bold">{stock.analysts.count}</div>
                  </div>
                </div>

                {stock.analysts.recentActions.length > 0 && (
                  <>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Recent Actions</h3>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                          <th className="pb-2 pr-4">Firm</th>
                          <th className="pb-2 pr-4">Rating</th>
                          <th className="pb-2 pr-4 text-right">Target</th>
                          <th className="pb-2 text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stock.analysts.recentActions.map((a, i) => (
                          <tr key={i} className="border-b border-slate-100 dark:border-slate-700/50">
                            <td className="py-3 pr-4 font-medium">{a.firm}</td>
                            <td className="py-3 pr-4">
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded-full text-xs font-medium">{a.action}</span>
                            </td>
                            <td className="py-3 pr-4 text-right font-mono">${a.target}</td>
                            <td className="py-3 text-right text-slate-500">{a.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </>
                )}
              </div>
            </div>
          )}

          {activeTab === "Peers" && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Competitors & Peers</h2>
              {stock.peers.length > 0 ? (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-700">
                      <th className="pb-2 pr-4">Company</th>
                      <th className="pb-2 pr-4">Ticker</th>
                      <th className="pb-2 pr-4 text-right">MCap</th>
                      <th className="pb-2 pr-4 text-right">P/E</th>
                      <th className="pb-2 text-right">Sector</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stock.peers.map(peer => (
                      <tr key={peer.slug} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30">
                        <td className="py-3 pr-4">
                          <Link href={`/stock/${peer.slug}`} className="font-medium text-blue-600 hover:underline">{peer.name}</Link>
                        </td>
                        <td className="py-3 pr-4 font-mono font-bold">{peer.ticker}</td>
                        <td className="py-3 pr-4 text-right font-mono">{peer.mcap}</td>
                        <td className="py-3 pr-4 text-right font-mono">{peer.pe > 0 ? peer.pe.toFixed(1) : 'N/A'}</td>
                        <td className="py-3 text-right text-slate-500">{peer.sector}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-slate-500 text-center py-4">Peer data coming soon.</p>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h3>
            <div className="space-y-3">
              {[
                { label: "Market Cap", value: stock.mcap },
                { label: "P/E Ratio", value: stock.pe > 0 ? stock.pe.toFixed(1) : "N/A" },
                { label: "EPS (TTM)", value: `$${stock.eps.toFixed(2)}` },
                { label: "Div Yield", value: `${stock.divYield.toFixed(2)}%` },
                { label: "52W Range", value: `$${stock.low52w}–$${stock.high52w}` },
                { label: "Volume", value: stock.volume },
                { label: "Avg Volume", value: stock.avgVolume },
                { label: "Beta", value: stock.beta.toFixed(2) },
              ].map(stat => (
                <div key={stat.label} className="flex justify-between items-center text-sm border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0">
                  <span className="text-slate-500">{stat.label}</span>
                  <span className="font-mono font-medium text-slate-900 dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Analyst Consensus</h3>
            <div className="text-center mb-3">
              <span className={`inline-block px-4 py-2 rounded-lg text-lg font-bold ${
                stock.analysts.consensus.includes("Buy") ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-slate-100 text-slate-700'
              }`}>{stock.analysts.consensus}</span>
            </div>
            <div className="text-center text-sm text-slate-500">
              Avg Target: <span className="font-mono font-bold text-slate-900 dark:text-white">${stock.analysts.avgTarget}</span>
            </div>
            <div className="text-center text-xs text-slate-400 mt-1">
              Based on {stock.analysts.count} analysts
            </div>
          </div>

          {stock.news.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Latest News</h3>
              <div className="space-y-3">
                {stock.news.slice(0, 3).map((article, i) => (
                  <div key={i} className="pb-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-white hover:text-blue-600 cursor-pointer leading-snug">{article.title}</h4>
                    <div className="text-xs text-slate-400 mt-1">{article.source} · {article.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Company Info</h3>
            <div className="space-y-2 text-sm">
              {[
                { label: "CEO", value: stock.ceo },
                { label: "Founded", value: stock.founded },
                { label: "Headquarters", value: stock.hq },
                { label: "Employees", value: stock.employees },
                { label: "Sector", value: stock.sector },
                { label: "Industry", value: stock.industry },
              ].map(info => (
                <div key={info.label} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2 last:border-0">
                  <span className="text-slate-500">{info.label}</span>
                  <span className="text-slate-900 dark:text-white font-medium text-right">{info.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <p className="text-xs text-amber-800 dark:text-amber-300 italic">
              StockPedia provides information for educational purposes only. This is not financial advice. Always do your own research before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
