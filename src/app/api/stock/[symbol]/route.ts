/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import YahooFinance from "yahoo-finance2";

const yf = new (YahooFinance as any)({ suppressNotices: ["yahooSurvey"] });

async function fetchQuote(symbol: string) {
  try {
    return await yf.quote(symbol);
  } catch {
    return null;
  }
}

async function fetchProfile(symbol: string) {
  try {
    return await yf.quoteSummary(symbol, {
      modules: [
        "assetProfile",
        "financialData",
        "defaultKeyStatistics",
        "recommendationTrend",
      ],
    });
  } catch {
    return null;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;

  try {
    const [quote, profile] = await Promise.all([
      fetchQuote(symbol),
      fetchProfile(symbol),
    ]);

    if (!quote) {
      return NextResponse.json({ error: "Symbol not found" }, { status: 404 });
    }

    const q = quote as any;
    const assetProfile = (profile as any)?.assetProfile;
    const financialData = (profile as any)?.financialData;
    const keyStats = (profile as any)?.defaultKeyStatistics;
    const recommendation = (profile as any)?.recommendationTrend;

    const data = {
      // Basic info
      symbol: q.symbol,
      name: q.shortName ?? q.longName ?? symbol,
      exchange: q.fullExchangeName ?? q.exchange ?? "",
      currency: q.currency ?? "USD",

      // Price data
      price: q.regularMarketPrice ?? 0,
      change: q.regularMarketChange ?? 0,
      changePct: q.regularMarketChangePercent ?? 0,
      previousClose: q.regularMarketPreviousClose ?? 0,
      open: q.regularMarketOpen ?? 0,
      dayHigh: q.regularMarketDayHigh ?? 0,
      dayLow: q.regularMarketDayLow ?? 0,
      volume: q.regularMarketVolume ?? 0,
      avgVolume: q.averageDailyVolume3Month ?? 0,

      // Valuation
      marketCap: q.marketCap ?? 0,
      pe: q.trailingPE ?? 0,
      forwardPe: q.forwardPE ?? 0,
      eps: q.epsTrailingTwelveMonths ?? 0,

      // 52-week range
      high52w: q.fiftyTwoWeekHigh ?? 0,
      low52w: q.fiftyTwoWeekLow ?? 0,
      fiftyDayAvg: q.fiftyDayAverage ?? 0,
      twoHundredDayAvg: q.twoHundredDayAverage ?? 0,

      // Dividend
      divYield: q.dividendYield ?? 0,
      divRate: q.trailingAnnualDividendRate ?? 0,

      // Key stats
      beta: keyStats?.beta ?? 0,
      sharesOutstanding: keyStats?.sharesOutstanding ?? q.sharesOutstanding ?? 0,
      floatShares: keyStats?.floatShares ?? 0,
      bookValue: keyStats?.bookValue ?? 0,
      priceToBook: keyStats?.priceToBook ?? 0,

      // Financial data
      totalRevenue: financialData?.totalRevenue ?? 0,
      revenuePerShare: financialData?.revenuePerShare ?? 0,
      profitMargin: financialData?.profitMargins ?? 0,
      operatingMargin: financialData?.operatingMargins ?? 0,
      returnOnEquity: financialData?.returnOnEquity ?? 0,
      returnOnAssets: financialData?.returnOnAssets ?? 0,
      debtToEquity: financialData?.debtToEquity ?? 0,
      currentRatio: financialData?.currentRatio ?? 0,
      freeCashflow: financialData?.freeCashflow ?? 0,
      targetMeanPrice: financialData?.targetMeanPrice ?? 0,
      targetHighPrice: financialData?.targetHighPrice ?? 0,
      targetLowPrice: financialData?.targetLowPrice ?? 0,
      numberOfAnalysts: financialData?.numberOfAnalystOpinions ?? 0,
      recommendationKey: financialData?.recommendationKey ?? "",

      // Profile
      description: assetProfile?.longBusinessSummary ?? "",
      sector: assetProfile?.sector ?? "",
      industry: assetProfile?.industry ?? "",
      website: assetProfile?.website ?? "",
      employees: assetProfile?.fullTimeEmployees ?? 0,
      city: assetProfile?.city ?? "",
      state: assetProfile?.state ?? "",
      country: assetProfile?.country ?? "",
      ceo: assetProfile?.companyOfficers?.[0]?.name ?? "",

      // Recommendation trend
      recommendationTrend: recommendation?.trend?.map((t: any) => ({
        period: t.period,
        strongBuy: t.strongBuy,
        buy: t.buy,
        hold: t.hold,
        sell: t.sell,
        strongSell: t.strongSell,
      })) ?? [],
    };

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Yahoo Finance error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stock data" },
      { status: 500 }
    );
  }
}
