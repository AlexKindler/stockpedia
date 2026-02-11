export interface Exchange {
  id: number;
  name: string;
  country: string;
  mic: string;
  currency: string;
  listings: number;
  keyIndex: string;
  region: string;
  open: string;
  close: string;
  tz: string;
}

export const exchanges: Exchange[] = [
  // North America
  { id: 1, name: "New York Stock Exchange (NYSE)", country: "US", mic: "XNYS", currency: "USD", listings: 2400, keyIndex: "DJIA, S&P 500", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 2, name: "Nasdaq Stock Market", country: "US", mic: "XNAS", currency: "USD", listings: 3300, keyIndex: "Nasdaq 100", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 3, name: "NYSE American (AMEX)", country: "US", mic: "XASE", currency: "USD", listings: 230, keyIndex: "—", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 4, name: "OTC Markets", country: "US", mic: "OTCM", currency: "USD", listings: 10000, keyIndex: "—", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 5, name: "Toronto Stock Exchange (TSX)", country: "Canada", mic: "XTSE", currency: "CAD", listings: 1500, keyIndex: "S&P/TSX Composite", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 6, name: "TSX Venture Exchange", country: "Canada", mic: "XTSX", currency: "CAD", listings: 1500, keyIndex: "S&P/TSX Venture", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 7, name: "Canadian Securities Exchange", country: "Canada", mic: "XCSE", currency: "CAD", listings: 650, keyIndex: "—", region: "North America", open: "09:30", close: "16:00", tz: "ET" },
  { id: 8, name: "Mexican Stock Exchange (BMV)", country: "Mexico", mic: "XMEX", currency: "MXN", listings: 700, keyIndex: "IPC", region: "North America", open: "08:30", close: "15:00", tz: "CT" },
  // South America
  { id: 9, name: "B3 (Brasil Bolsa Balcão)", country: "Brazil", mic: "BVMF", currency: "BRL", listings: 950, keyIndex: "Bovespa", region: "South America", open: "10:00", close: "17:00", tz: "BRT" },
  { id: 10, name: "Buenos Aires Stock Exchange", country: "Argentina", mic: "XBUE", currency: "ARS", listings: 200, keyIndex: "S&P Merval", region: "South America", open: "11:00", close: "17:00", tz: "ART" },
  { id: 11, name: "Santiago Stock Exchange", country: "Chile", mic: "XSGO", currency: "CLP", listings: 220, keyIndex: "IPSA", region: "South America", open: "09:30", close: "16:00", tz: "CLT" },
  // Europe — Western
  { id: 12, name: "London Stock Exchange (LSE)", country: "UK", mic: "XLON", currency: "GBP", listings: 2000, keyIndex: "FTSE 100", region: "Europe", open: "08:00", close: "16:30", tz: "GMT" },
  { id: 13, name: "Euronext Paris", country: "France", mic: "XPAR", currency: "EUR", listings: 740, keyIndex: "CAC 40", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 14, name: "Euronext Amsterdam", country: "Netherlands", mic: "XAMS", currency: "EUR", listings: 120, keyIndex: "AEX", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 15, name: "Frankfurt Stock Exchange", country: "Germany", mic: "XFRA", currency: "EUR", listings: 8600, keyIndex: "DAX 40", region: "Europe", open: "08:00", close: "20:00", tz: "CET" },
  { id: 16, name: "Deutsche Börse Xetra", country: "Germany", mic: "XETR", currency: "EUR", listings: 1000, keyIndex: "DAX 40", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 17, name: "SIX Swiss Exchange", country: "Switzerland", mic: "XSWX", currency: "CHF", listings: 260, keyIndex: "SMI", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 18, name: "Borsa Italiana (Euronext Milan)", country: "Italy", mic: "XMIL", currency: "EUR", listings: 1100, keyIndex: "FTSE MIB", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 19, name: "Madrid Stock Exchange (BME)", country: "Spain", mic: "XMAD", currency: "EUR", listings: 240, keyIndex: "IBEX 35", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  // Europe — Northern
  { id: 20, name: "Nasdaq Stockholm", country: "Sweden", mic: "XSTO", currency: "SEK", listings: 760, keyIndex: "OMX Stockholm 30", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 21, name: "Nasdaq Helsinki", country: "Finland", mic: "XHEL", currency: "EUR", listings: 190, keyIndex: "OMX Helsinki 25", region: "Europe", open: "09:00", close: "17:30", tz: "CET" },
  { id: 22, name: "Nasdaq Copenhagen", country: "Denmark", mic: "XCSE", currency: "DKK", listings: 150, keyIndex: "OMX Copenhagen 25", region: "Europe", open: "09:00", close: "17:00", tz: "CET" },
  { id: 23, name: "Oslo Børs", country: "Norway", mic: "XOSL", currency: "NOK", listings: 290, keyIndex: "OBX", region: "Europe", open: "09:00", close: "16:20", tz: "CET" },
  // Europe — Central & Eastern
  { id: 24, name: "Warsaw Stock Exchange", country: "Poland", mic: "XWAR", currency: "PLN", listings: 720, keyIndex: "WIG20", region: "Europe", open: "09:00", close: "17:05", tz: "CET" },
  { id: 25, name: "Borsa Istanbul", country: "Turkey", mic: "XIST", currency: "TRY", listings: 590, keyIndex: "BIST 100", region: "Europe", open: "10:00", close: "18:00", tz: "TRT" },
  { id: 26, name: "Moscow Stock Exchange", country: "Russia", mic: "XMOS", currency: "RUB", listings: 185, keyIndex: "MOEX Russia", region: "Europe", open: "09:50", close: "18:50", tz: "MSK" },
  // Asia — East
  { id: 27, name: "Shanghai Stock Exchange", country: "China", mic: "XSHG", currency: "CNY", listings: 2300, keyIndex: "SSE Composite", region: "Asia", open: "09:30", close: "15:00", tz: "CST" },
  { id: 28, name: "Shenzhen Stock Exchange", country: "China", mic: "XSHE", currency: "CNY", listings: 2900, keyIndex: "SZSE Component", region: "Asia", open: "09:30", close: "15:00", tz: "CST" },
  { id: 29, name: "Hong Kong Stock Exchange", country: "Hong Kong", mic: "XHKG", currency: "HKD", listings: 2600, keyIndex: "Hang Seng", region: "Asia", open: "09:30", close: "16:00", tz: "HKT" },
  { id: 30, name: "Tokyo Stock Exchange (JPX)", country: "Japan", mic: "XJPX", currency: "JPY", listings: 3900, keyIndex: "Nikkei 225", region: "Asia", open: "09:00", close: "15:30", tz: "JST" },
  { id: 31, name: "Korea Exchange (KRX)", country: "South Korea", mic: "XKRX", currency: "KRW", listings: 900, keyIndex: "KOSPI", region: "Asia", open: "09:00", close: "15:30", tz: "KST" },
  { id: 32, name: "KOSDAQ", country: "South Korea", mic: "XKOS", currency: "KRW", listings: 1800, keyIndex: "KOSDAQ Composite", region: "Asia", open: "09:00", close: "15:30", tz: "KST" },
  { id: 33, name: "Taiwan Stock Exchange", country: "Taiwan", mic: "XTAI", currency: "TWD", listings: 1100, keyIndex: "TAIEX", region: "Asia", open: "09:00", close: "13:30", tz: "CST" },
  // Asia — South & Southeast
  { id: 34, name: "Bombay Stock Exchange", country: "India", mic: "XBOM", currency: "INR", listings: 4600, keyIndex: "BSE Sensex", region: "Asia", open: "09:15", close: "15:30", tz: "IST" },
  { id: 35, name: "National Stock Exchange India", country: "India", mic: "XNSE", currency: "INR", listings: 2800, keyIndex: "Nifty 50", region: "Asia", open: "09:15", close: "15:30", tz: "IST" },
  { id: 36, name: "Singapore Exchange", country: "Singapore", mic: "XSES", currency: "SGD", listings: 560, keyIndex: "STI", region: "Asia", open: "09:00", close: "17:00", tz: "SGT" },
  { id: 37, name: "Bursa Malaysia", country: "Malaysia", mic: "XKLS", currency: "MYR", listings: 1050, keyIndex: "KLCI", region: "Asia", open: "09:00", close: "17:00", tz: "MYT" },
  { id: 38, name: "Stock Exchange of Thailand", country: "Thailand", mic: "XBKK", currency: "THB", listings: 1090, keyIndex: "SET Index", region: "Asia", open: "10:00", close: "16:30", tz: "ICT" },
  { id: 39, name: "Indonesia Stock Exchange", country: "Indonesia", mic: "XIDX", currency: "IDR", listings: 900, keyIndex: "IHSG", region: "Asia", open: "09:00", close: "16:15", tz: "WIB" },
  // Middle East
  { id: 40, name: "Saudi Exchange (Tadawul)", country: "Saudi Arabia", mic: "XSAU", currency: "SAR", listings: 380, keyIndex: "TASI", region: "Middle East", open: "10:00", close: "15:00", tz: "AST" },
  { id: 41, name: "Tel Aviv Stock Exchange", country: "Israel", mic: "XTAE", currency: "ILS", listings: 515, keyIndex: "TA-35", region: "Middle East", open: "09:59", close: "17:15", tz: "IST" },
  { id: 42, name: "Qatar Stock Exchange", country: "Qatar", mic: "XQAT", currency: "QAR", listings: 54, keyIndex: "QE Index", region: "Middle East", open: "09:30", close: "13:15", tz: "AST" },
  { id: 43, name: "Dubai Financial Market", country: "UAE", mic: "XDFM", currency: "AED", listings: 60, keyIndex: "DFM General", region: "Middle East", open: "10:00", close: "14:00", tz: "GST" },
  // Africa
  { id: 44, name: "Johannesburg SE (JSE)", country: "South Africa", mic: "XJSE", currency: "ZAR", listings: 270, keyIndex: "JSE All Share", region: "Africa", open: "09:00", close: "17:00", tz: "SAST" },
  { id: 45, name: "Egyptian Stock Exchange", country: "Egypt", mic: "XCAI", currency: "EGP", listings: 220, keyIndex: "EGX 30", region: "Africa", open: "10:00", close: "14:30", tz: "EET" },
  { id: 46, name: "Nigerian Stock Exchange", country: "Nigeria", mic: "XNSA", currency: "NGN", listings: 143, keyIndex: "NGX All Share", region: "Africa", open: "09:30", close: "14:30", tz: "WAT" },
  { id: 47, name: "Nairobi Securities Exchange", country: "Kenya", mic: "XNAI", currency: "KES", listings: 58, keyIndex: "NSE 20", region: "Africa", open: "09:00", close: "15:00", tz: "EAT" },
  // Oceania
  { id: 48, name: "Australian Securities Exchange", country: "Australia", mic: "XASX", currency: "AUD", listings: 1800, keyIndex: "S&P/ASX 200", region: "Oceania", open: "10:00", close: "16:00", tz: "AEST" },
  { id: 49, name: "New Zealand Exchange", country: "New Zealand", mic: "XNZE", currency: "NZD", listings: 117, keyIndex: "S&P/NZX 50", region: "Oceania", open: "10:00", close: "16:45", tz: "NZST" },
];

export const regions = ["North America", "South America", "Europe", "Asia", "Middle East", "Africa", "Oceania"];

export function getExchangeByMic(mic: string): Exchange | undefined {
  return exchanges.find(e => e.mic === mic);
}

export function getExchangesByRegion(region: string): Exchange[] {
  return exchanges.filter(e => e.region === region);
}

export const totalListings = exchanges.reduce((sum, e) => sum + e.listings, 0);
