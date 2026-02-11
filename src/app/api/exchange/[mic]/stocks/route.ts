/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { getStocksByExchange } from "@/data/exchangeStocks";

const MIC_TO_NASDAQ_EXCHANGE: Record<string, string> = {
  XNYS: "nyse",
  XNAS: "nasdaq",
  XASE: "amex",
};

interface NasdaqRow {
  symbol: string;
  name: string;
  lastsale: string;
  netchange: string;
  pctchange: string;
  marketCap: string;
}

function formatMarketCap(raw: string): string {
  const num = parseFloat(raw.replace(/,/g, ""));
  if (isNaN(num) || num === 0) return "—";
  if (num >= 1e12) return `$${(num / 1e12).toFixed(1)}T`;
  if (num >= 1e9) return `$${(num / 1e9).toFixed(0)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(0)}M`;
  return `$${num.toLocaleString()}`;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 60);
}

function guessSector(name: string): string {
  const n = name.toLowerCase();
  if (/bank|financial|capital group|invest|fund\b|asset manage|insur|trust\b|lending|mortgage|credit/i.test(n)) return "Financials";
  if (/pharma|biotech|bio\s?science|health|medical|thera|oncol|diagnostic|genomic|immuno/i.test(n)) return "Healthcare";
  if (/\btech|software|data\b|cloud|cyber|semicon|digital|computing|\bai\b|system|intel|micro/i.test(n)) return "Technology";
  if (/energy|oil\b|gas\b|solar|wind\b|petro|fuel|power\b|renewable/i.test(n)) return "Energy";
  if (/real estate|realty|reit|property|housing/i.test(n)) return "Real Estate";
  if (/food|beverage|consumer|retail|store|brand|apparel|restaur|grocer/i.test(n)) return "Consumer Staples";
  if (/media|entertain|commun|telecom|broadcast|stream|network/i.test(n)) return "Communication Services";
  if (/mining|metal|gold|silver|steel|material|chemical|paper|lumber/i.test(n)) return "Materials";
  if (/aerospace|defense|industrial|manufact|transport|logist|engineer|construct|machin/i.test(n)) return "Industrials";
  if (/utility|electric co|water\s|gas dist/i.test(n)) return "Utilities";
  return "";
}

async function fetchNasdaqStocks(exchange: string, limit: number, offset: number) {
  const url = `https://api.nasdaq.com/api/screener/stocks?tableonly=true&limit=${limit}&offset=${offset}&exchange=${exchange}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; StockPedia/1.0)" },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const json = await res.json();
  const data = json?.data;
  if (!data?.table?.rows) return null;

  const rows: NasdaqRow[] = data.table.rows;
  const totalrecords: number = data.totalrecords ?? rows.length;

  const stocks = rows
    .filter((r) => r.symbol && !r.symbol.includes("^") && !r.symbol.includes("/"))
    .map((r) => ({
      ticker: r.symbol.trim(),
      name: r.name.replace(/ Common Stock$| Class [A-Z].*$| Ordinary Shares.*$| American Depositary.*$/i, "").trim(),
      sector: guessSector(r.name),
      mcap: formatMarketCap(r.marketCap),
      slug: slugify(r.name.replace(/ Common Stock$| Class [A-Z].*$| Ordinary Shares.*$| American Depositary.*$/i, "").trim()),
      price: r.lastsale,
      change: r.netchange,
      changePct: r.pctchange,
    }));

  return { stocks, total: totalrecords };
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ mic: string }> }
) {
  const { mic } = await params;
  const micUpper = mic.toUpperCase();
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.min(100, Math.max(10, parseInt(searchParams.get("limit") ?? "50", 10)));
  const search = searchParams.get("search")?.toLowerCase() ?? "";

  const nasdaqExchange = MIC_TO_NASDAQ_EXCHANGE[micUpper];

  if (nasdaqExchange) {
    // US exchanges: fetch from Nasdaq API
    const offset = (page - 1) * limit;
    const result = await fetchNasdaqStocks(nasdaqExchange, limit, offset);

    if (!result) {
      // Fallback to static data
      const staticStocks = getStocksByExchange(micUpper);
      const filtered = search
        ? staticStocks.filter(
            (s) =>
              s.name.toLowerCase().includes(search) ||
              s.ticker.toLowerCase().includes(search) ||
              s.sector.toLowerCase().includes(search)
          )
        : staticStocks;
      return NextResponse.json({
        stocks: filtered,
        total: filtered.length,
        page: 1,
        limit: filtered.length,
        source: "static",
      });
    }

    const stocks = search
      ? result.stocks.filter(
          (s) =>
            s.name.toLowerCase().includes(search) ||
            s.ticker.toLowerCase().includes(search) ||
            s.sector.toLowerCase().includes(search)
        )
      : result.stocks;

    return NextResponse.json(
      {
        stocks,
        total: search ? stocks.length : result.total,
        page,
        limit,
        source: "nasdaq-api",
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      }
    );
  }

  // International exchanges: use static data
  const staticStocks = getStocksByExchange(micUpper);
  const filtered = search
    ? staticStocks.filter(
        (s) =>
          s.name.toLowerCase().includes(search) ||
          s.ticker.toLowerCase().includes(search) ||
          s.sector.toLowerCase().includes(search)
      )
    : staticStocks;

  // Simple pagination for static data
  const total = filtered.length;
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return NextResponse.json(
    {
      stocks: paged,
      total,
      page,
      limit,
      source: "static",
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    }
  );
}
