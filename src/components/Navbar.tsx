"use client";

import Link from "next/link";
import { useState, useCallback, useRef, useEffect } from "react";
import { stocks } from "@/data/stocks";
import { exchangeStocks } from "@/data/exchangeStocks";
import { exchanges } from "@/data/exchanges";
import CompanyLogo from "@/components/CompanyLogo";

type SearchResult = {
  slug: string;
  name: string;
  ticker: string;
  exchange: string;
  exchangeMic: string;
  changePct?: number;
};

function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];
  // Add detailed stocks first
  for (const s of stocks) {
    results.push({ slug: s.slug, name: s.name, ticker: s.ticker, exchange: s.exchange, exchangeMic: s.exchangeMic, changePct: s.changePct });
  }
  // Add exchange stocks (skip duplicates by slug)
  const slugs = new Set(results.map(r => r.slug));
  for (const [mic, stks] of Object.entries(exchangeStocks)) {
    const ex = exchanges.find(e => e.mic === mic);
    for (const s of stks) {
      if (!slugs.has(s.slug)) {
        results.push({ slug: s.slug, name: s.name, ticker: s.ticker, exchange: ex?.name ?? mic, exchangeMic: mic });
        slugs.add(s.slug);
      }
    }
  }
  return results;
}

let cachedIndex: SearchResult[] | null = null;
function getSearchIndex() {
  if (!cachedIndex) cachedIndex = buildSearchIndex();
  return cachedIndex;
}

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const resultsRef = useRef<HTMLDivElement>(null);

  const results = searchQuery.length >= 1
    ? getSearchIndex().filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.ticker.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 8)
    : [];

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === "Enter" && selectedIndex >= 0 && results[selectedIndex]) {
      window.location.href = `/stock/${results[selectedIndex].slug}`;
    } else if (e.key === "Escape") {
      setShowResults(false);
    }
  }, [results, selectedIndex]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [searchQuery]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-700 dark:text-blue-400">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#1a56db"/>
                <path d="M8 22L12 14L16 18L20 10L24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="24" cy="16" r="2" fill="#4ade80"/>
              </svg>
              StockPedia
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/exchanges" className="text-sm font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
                Exchanges
              </Link>
              <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
                About
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search stocks..."
                  className="w-56 lg:w-80 pl-10 pr-4 py-1.5 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowResults(true); }}
                  onFocus={() => setShowResults(true)}
                  onBlur={() => setTimeout(() => setShowResults(false), 200)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              {showResults && results.length > 0 && (
                <div ref={resultsRef} className="absolute top-full mt-2 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl shadow-slate-200/50 dark:shadow-black/30 overflow-hidden">
                  {results.map((s, i) => (
                    <Link
                      key={s.slug}
                      href={`/stock/${s.slug}`}
                      className={`flex items-center justify-between px-4 py-3 transition-colors ${
                        i === selectedIndex ? "bg-blue-50 dark:bg-slate-700" : "hover:bg-slate-50 dark:hover:bg-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CompanyLogo slug={s.slug} name={s.name} ticker={s.ticker} size="sm" />
                        <div>
                          <div className="font-semibold text-sm text-slate-900 dark:text-white">{s.name}</div>
                          <div className="text-xs text-slate-500">{s.exchange}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">{s.ticker}</div>
                        {s.changePct !== undefined && (
                          <div className={`text-xs font-mono ${s.changePct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {s.changePct >= 0 ? '+' : ''}{s.changePct.toFixed(2)}%
                          </div>
                        )}
                      </div>
                    </Link>
                  ))}
                  <div className="px-4 py-2 text-xs text-slate-400 border-t border-slate-100 dark:border-slate-700">
                    {getSearchIndex().length} stocks indexed across {Object.keys(exchangeStocks).length} exchanges
                  </div>
                </div>
              )}
            </div>

            <button
              className="md:hidden p-2 text-slate-600 dark:text-slate-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-700">
            <input
              type="text"
              placeholder="Search stocks..."
              className="w-full mb-3 px-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Link href="/exchanges" className="block py-2 text-sm font-medium text-slate-600 dark:text-slate-300" onClick={() => setMobileMenuOpen(false)}>
              Exchanges
            </Link>
            <Link href="/about" className="block py-2 text-sm font-medium text-slate-600 dark:text-slate-300" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
