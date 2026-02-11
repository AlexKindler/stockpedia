"use client";

import { useEffect, useRef, useState } from "react";

interface PriceChartProps {
  symbol: string;
  exchange?: string;
}

const micToTradingView: Record<string, string> = {
  XNYS: "NYSE",
  XNAS: "NASDAQ",
  XLON: "LSE",
  XJPX: "TSE",
  XSHG: "SSE",
  XHKG: "HKEX",
  XPAR: "EURONEXT",
  XAMS: "EURONEXT",
  XETR: "XETR",
  BVMF: "BMFBOVESPA",
  XSAU: "TADAWUL",
  XASX: "ASX",
  XKRX: "KRX",
  XTAI: "TWSE",
  XSES: "SGX",
  XJSE: "JSE",
  XBOM: "BSE",
  XNSE: "NSE",
  XTSE: "TSX",
  XMEX: "BMV",
  XSWX: "SIX",
  XMIL: "MIL",
  XMAD: "BME",
  XSTO: "STO",
  XOSL: "OSL",
  XWAR: "GPW",
  XIST: "BIST",
  XSHE: "SZSE",
  XKOS: "KRX",
  XIDX: "IDX",
  XCAI: "EGX",
  XNZE: "NZE",
  XBUE: "BCBA",
  XSGO: "BCS",
  XKLS: "MYX",
  XBKK: "SET",
  XNSA: "NSENG",
};

export default function PriceChart({ symbol, exchange }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(420);

  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth < 640) setHeight(350);
      else setHeight(420);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const tvExchange = exchange ? micToTradingView[exchange] : undefined;
  const tvSymbol = tvExchange ? `${tvExchange}:${symbol}` : symbol;

  const params = new URLSearchParams({
    symbol: tvSymbol,
    interval: "D",
    theme: "dark",
    style: "2",
    locale: "en",
    enable_publishing: "false",
    hide_top_toolbar: "true",
    hide_legend: "false",
    save_image: "false",
    allow_symbol_change: "false",
    withdateranges: "true",
    hide_volume: "false",
    calendar: "false",
  });

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div ref={containerRef}>
        <iframe
          src={`https://s.tradingview.com/widgetembed/?${params.toString()}`}
          style={{ width: "100%", height }}
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title={`${tvSymbol} Chart`}
        />
      </div>
      <div className="px-4 py-2 text-[10px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700">
        Chart data provided by TradingView. Real-time or delayed depending on exchange.
      </div>
    </div>
  );
}
