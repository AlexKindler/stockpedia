export interface Stock {
  slug: string;
  name: string;
  ticker: string;
  exchange: string;
  exchangeMic: string;
  sector: string;
  industry: string;
  hq: string;
  country: string;
  founded: string;
  ceo: string;
  employees: string;
  website: string;
  irUrl: string;
  isin: string;
  blurb: string;
  logo: string;
  price: number;
  change: number;
  changePct: number;
  mcap: string;
  pe: number;
  eps: number;
  divYield: number;
  high52w: number;
  low52w: number;
  volume: string;
  avgVolume: string;
  beta: number;
  sharesOut: string;
  float: string;
  bid: number;
  ask: number;
  overview: string;
  history: string;
  listings: { exchange: string; mic: string; ticker: string; currency: string; type: string; price: number; changePct: number }[];
  financials: {
    annual: { year: string; revenue: string; netIncome: string; eps: string; }[];
    ratios: { label: string; value: string }[];
  };
  analysts: { consensus: string; avgTarget: number; highTarget: number; lowTarget: number; count: number; recentActions: { firm: string; action: string; target: number; date: string }[] };
  peers: { slug: string; name: string; ticker: string; mcap: string; pe: number; sector: string }[];
  news: { title: string; source: string; date: string; sentiment: string; category: string; summary: string }[];
  leadership: { name: string; role: string; since: string }[];
  dividends: { date: string; amount: number; frequency: string }[];
  esg: { msci: string; sustainalytics: number; environmental: string; social: string; governance: string };
}

export const stocks: Stock[] = [
  {
    slug: "apple-inc",
    name: "Apple Inc.",
    ticker: "AAPL",
    exchange: "Nasdaq",
    exchangeMic: "XNAS",
    sector: "Technology",
    industry: "Consumer Electronics",
    hq: "Cupertino, CA",
    country: "US",
    founded: "1976",
    ceo: "Tim Cook",
    employees: "164,000",
    website: "https://www.apple.com",
    irUrl: "https://investor.apple.com",
    isin: "US0378331005",
    blurb: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company offers iPhone, Mac, iPad, and wearables, home and accessories comprising AirPods, Apple TV, Apple Watch, Beats products, and HomePod. It also provides AppleCare support, cloud services, and operates digital content stores.",
    logo: "AAPL",
    price: 237.42,
    change: 3.12,
    changePct: 1.33,
    mcap: "$3.5T",
    pe: 31.2,
    eps: 7.61,
    divYield: 0.44,
    high52w: 260.10,
    low52w: 164.08,
    volume: "54.2M",
    avgVolume: "62.1M",
    beta: 1.24,
    sharesOut: "15.2B",
    float: "15.1B",
    bid: 237.38,
    ask: 237.45,
    overview: "Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world's largest technology company by revenue, totaling $383 billion in 2023. It is also the world's most valuable company and the largest company by market capitalization.\n\nFounded in 1976 by Steve Jobs, Steve Wozniak, and Ronald Wayne, the company has grown from a garage startup to one of the most influential companies in the history of technology. Apple's product ecosystem includes the iPhone, Mac, iPad, Apple Watch, and a growing services business including Apple Music, Apple TV+, iCloud, and Apple Pay.\n\nThe company's strategy increasingly focuses on services revenue and its installed base of over 2 billion active devices. Apple's commitment to privacy, vertical integration of hardware and software, and premium brand positioning continue to differentiate it from competitors.",
    history: "Apple Computer Company was founded on April 1, 1976, by Steve Jobs, Steve Wozniak, and Ronald Wayne in the Jobs family garage in Los Altos, California. The Apple I, the company's first product, was a hand-built computer sold without a case, keyboard, or monitor.\n\nThe Apple II, introduced in 1977, became one of the first mass-produced personal computers. The company went public on December 12, 1980, making more millionaires than any IPO to that date.\n\nThe Macintosh, launched in 1984 with the iconic '1984' Super Bowl commercial, introduced the graphical user interface to the masses. However, internal struggles led to Steve Jobs' departure in 1985.\n\nThrough the late 1980s and 1990s, Apple struggled under various CEOs. The company nearly went bankrupt before Jobs returned in 1997 following Apple's acquisition of NeXT. Jobs streamlined the product line and introduced the iMac in 1998.\n\nThe 2000s brought transformative products: the iPod (2001), iTunes Store (2003), iPhone (2007), and iPad (2010). The iPhone revolutionized the smartphone industry and became Apple's primary revenue driver.\n\nFollowing Jobs' death in 2011, Tim Cook became CEO, overseeing Apple's growth to become the world's first trillion-dollar company (2018), then the first to reach $2 trillion (2020) and $3 trillion (2023).",
    listings: [
      { exchange: "Nasdaq", mic: "XNAS", ticker: "AAPL", currency: "USD", type: "Primary", price: 237.42, changePct: 1.33 },
      { exchange: "Frankfurt", mic: "XFRA", ticker: "APC", currency: "EUR", type: "Secondary", price: 218.50, changePct: 1.32 },
      { exchange: "Mexico BMV", mic: "XMEX", ticker: "AAPL", currency: "MXN", type: "SIC", price: 4820.00, changePct: 1.28 },
    ],
    financials: {
      annual: [
        { year: "2024", revenue: "$391.0B", netIncome: "$101.2B", eps: "$6.75" },
        { year: "2023", revenue: "$383.3B", netIncome: "$97.0B", eps: "$6.16" },
        { year: "2022", revenue: "$394.3B", netIncome: "$99.8B", eps: "$6.11" },
        { year: "2021", revenue: "$365.8B", netIncome: "$94.7B", eps: "$5.61" },
        { year: "2020", revenue: "$274.5B", netIncome: "$57.4B", eps: "$3.28" },
        { year: "2019", revenue: "$260.2B", netIncome: "$55.3B", eps: "$2.97" },
      ],
      ratios: [
        { label: "P/E Ratio", value: "31.2" },
        { label: "Forward P/E", value: "28.5" },
        { label: "PEG Ratio", value: "2.8" },
        { label: "P/S Ratio", value: "8.9" },
        { label: "P/B Ratio", value: "56.3" },
        { label: "EV/EBITDA", value: "25.1" },
        { label: "Debt/Equity", value: "1.87" },
        { label: "Current Ratio", value: "1.07" },
        { label: "ROE", value: "160.9%" },
        { label: "ROA", value: "30.7%" },
        { label: "Gross Margin", value: "46.2%" },
        { label: "Operating Margin", value: "30.7%" },
        { label: "Net Margin", value: "26.3%" },
        { label: "Rev Growth (YoY)", value: "2.0%" },
      ],
    },
    analysts: {
      consensus: "Buy",
      avgTarget: 255,
      highTarget: 300,
      lowTarget: 190,
      count: 42,
      recentActions: [
        { firm: "Morgan Stanley", action: "Overweight", target: 270, date: "2026-02-05" },
        { firm: "Goldman Sachs", action: "Buy", target: 265, date: "2026-01-28" },
        { firm: "JP Morgan", action: "Overweight", target: 260, date: "2026-01-22" },
        { firm: "Barclays", action: "Equal Weight", target: 230, date: "2026-01-15" },
        { firm: "Wedbush", action: "Outperform", target: 300, date: "2026-01-10" },
      ],
    },
    peers: [
      { slug: "microsoft-corp", name: "Microsoft Corp.", ticker: "MSFT", mcap: "$3.2T", pe: 35.8, sector: "Technology" },
      { slug: "samsung-electronics", name: "Samsung Electronics", ticker: "005930", mcap: "$380B", pe: 14.2, sector: "Technology" },
      { slug: "google-alphabet", name: "Alphabet Inc.", ticker: "GOOG", mcap: "$2.2T", pe: 24.5, sector: "Comm. Services" },
      { slug: "meta-platforms", name: "Meta Platforms", ticker: "META", mcap: "$1.6T", pe: 28.1, sector: "Comm. Services" },
      { slug: "amazon-com", name: "Amazon.com Inc.", ticker: "AMZN", mcap: "$2.3T", pe: 42.3, sector: "Consumer Disc." },
    ],
    news: [
      { title: "Apple Vision Pro 2 Enters Mass Production, Sources Say", source: "Bloomberg", date: "2026-02-10", sentiment: "Positive", category: "Product", summary: "Apple's next-generation mixed reality headset has entered mass production ahead of expected summer launch." },
      { title: "Apple Reports Record Q1 2026 Revenue of $130B", source: "Reuters", date: "2026-01-30", sentiment: "Positive", category: "Earnings", summary: "Apple exceeded analyst expectations with record quarterly revenue driven by iPhone and Services growth." },
      { title: "EU Antitrust Regulators Fine Apple $2.1B Over App Store Practices", source: "Financial Times", date: "2026-01-22", sentiment: "Negative", category: "Regulatory", summary: "European Commission imposes penalty for non-compliance with Digital Markets Act requirements." },
      { title: "Apple Acquires AI Startup for $500M to Boost Siri", source: "The Verge", date: "2026-01-15", sentiment: "Positive", category: "M&A", summary: "Acquisition expected to enhance Apple Intelligence capabilities across all devices." },
      { title: "Tim Cook Signals New Product Category Launch in 2026", source: "CNBC", date: "2026-01-08", sentiment: "Positive", category: "Leadership", summary: "CEO hints at entering robotics market during company all-hands meeting." },
      { title: "Apple Services Revenue Surpasses $100B Annual Run Rate", source: "Wall Street Journal", date: "2025-12-18", sentiment: "Positive", category: "Earnings", summary: "Services segment continues to grow at double-digit rates, now comprising 25% of total revenue." },
    ],
    leadership: [
      { name: "Tim Cook", role: "Chief Executive Officer", since: "2011" },
      { name: "Luca Maestri", role: "SVP & Chief Financial Officer", since: "2014" },
      { name: "Jeff Williams", role: "Chief Operating Officer", since: "2015" },
      { name: "Craig Federighi", role: "SVP Software Engineering", since: "2012" },
      { name: "John Ternus", role: "SVP Hardware Engineering", since: "2021" },
      { name: "Eddy Cue", role: "SVP Services", since: "2011" },
      { name: "Deirdre O'Brien", role: "SVP Retail + People", since: "2019" },
      { name: "Katherine Adams", role: "SVP & General Counsel", since: "2017" },
    ],
    dividends: [
      { date: "2026-02-09", amount: 0.25, frequency: "Quarterly" },
      { date: "2025-11-10", amount: 0.25, frequency: "Quarterly" },
      { date: "2025-08-11", amount: 0.24, frequency: "Quarterly" },
      { date: "2025-05-12", amount: 0.24, frequency: "Quarterly" },
    ],
    esg: {
      msci: "BBB",
      sustainalytics: 16.2,
      environmental: "Medium Risk — Carbon neutral operations since 2020; supply chain Scope 3 remains a challenge.",
      social: "Low Risk — Strong privacy stance; labor practices in supply chain under ongoing scrutiny.",
      governance: "Low Risk — Experienced board with diversity; executive compensation aligned with performance.",
    },
  },
  {
    slug: "nvidia-corp",
    name: "NVIDIA Corporation",
    ticker: "NVDA",
    exchange: "Nasdaq",
    exchangeMic: "XNAS",
    sector: "Technology",
    industry: "Semiconductors",
    hq: "Santa Clara, CA",
    country: "US",
    founded: "1993",
    ceo: "Jensen Huang",
    employees: "29,600",
    website: "https://www.nvidia.com",
    irUrl: "https://investor.nvidia.com",
    isin: "US67066G1040",
    blurb: "NVIDIA Corporation designs and manufactures graphics processing units and system-on-chip units. The company is the world leader in AI computing hardware, with its GPUs powering the majority of AI training and inference workloads globally.",
    logo: "NVDA",
    price: 142.87,
    change: 5.43,
    changePct: 3.95,
    mcap: "$3.0T",
    pe: 65.2,
    eps: 2.19,
    divYield: 0.03,
    high52w: 153.13,
    low52w: 60.70,
    volume: "312.5M",
    avgVolume: "290.3M",
    beta: 1.68,
    sharesOut: "24.5B",
    float: "24.3B",
    bid: 142.82,
    ask: 142.91,
    overview: "NVIDIA Corporation is an American multinational corporation and technology company headquartered in Santa Clara, California. Originally known for its graphics processing units (GPUs) for gaming, NVIDIA has become the dominant force in AI computing hardware, with its data center GPUs powering the vast majority of AI model training worldwide.",
    history: "NVIDIA was founded in 1993 by Jensen Huang, Chris Malachowsky, and Curtis Priem. The company pioneered the GPU in 1999 with the GeForce 256, revolutionizing computer graphics.",
    listings: [
      { exchange: "Nasdaq", mic: "XNAS", ticker: "NVDA", currency: "USD", type: "Primary", price: 142.87, changePct: 3.95 },
      { exchange: "Frankfurt", mic: "XFRA", ticker: "NVD", currency: "EUR", type: "Secondary", price: 131.40, changePct: 3.88 },
    ],
    financials: {
      annual: [
        { year: "2025", revenue: "$130.5B", netIncome: "$72.9B", eps: "$2.94" },
        { year: "2024", revenue: "$60.9B", netIncome: "$29.8B", eps: "$1.21" },
        { year: "2023", revenue: "$27.0B", netIncome: "$4.4B", eps: "$0.18" },
      ],
      ratios: [
        { label: "P/E Ratio", value: "65.2" },
        { label: "Forward P/E", value: "32.1" },
        { label: "Gross Margin", value: "73.0%" },
        { label: "Net Margin", value: "55.8%" },
        { label: "ROE", value: "127.0%" },
        { label: "Rev Growth (YoY)", value: "114%" },
      ],
    },
    analysts: { consensus: "Strong Buy", avgTarget: 170, highTarget: 220, lowTarget: 120, count: 55, recentActions: [] },
    peers: [
      { slug: "amd", name: "AMD", ticker: "AMD", mcap: "$280B", pe: 45.2, sector: "Technology" },
      { slug: "intel-corp", name: "Intel Corp.", ticker: "INTC", mcap: "$95B", pe: 0, sector: "Technology" },
    ],
    news: [],
    leadership: [{ name: "Jensen Huang", role: "CEO & President", since: "1993" }],
    dividends: [],
    esg: { msci: "A", sustainalytics: 14.8, environmental: "Medium Risk", social: "Low Risk", governance: "Low Risk" },
  },
  {
    slug: "microsoft-corp",
    name: "Microsoft Corporation",
    ticker: "MSFT",
    exchange: "Nasdaq",
    exchangeMic: "XNAS",
    sector: "Technology",
    industry: "Software — Infrastructure",
    hq: "Redmond, WA",
    country: "US",
    founded: "1975",
    ceo: "Satya Nadella",
    employees: "228,000",
    website: "https://www.microsoft.com",
    irUrl: "https://www.microsoft.com/investor",
    isin: "US5949181045",
    blurb: "Microsoft Corporation develops and supports software, services, devices and solutions worldwide. Segments include Intelligent Cloud (Azure), Productivity and Business Processes (Office 365, LinkedIn), and More Personal Computing (Windows, Xbox, Surface).",
    logo: "MSFT",
    price: 452.30,
    change: -2.15,
    changePct: -0.47,
    mcap: "$3.2T",
    pe: 35.8,
    eps: 12.64,
    divYield: 0.72,
    high52w: 468.35,
    low52w: 366.50,
    volume: "22.1M",
    avgVolume: "25.6M",
    beta: 0.89,
    sharesOut: "7.43B",
    float: "7.41B",
    bid: 452.25,
    ask: 452.35,
    overview: "Microsoft Corporation is an American multinational technology corporation headquartered in Redmond, Washington. Microsoft's cloud platform Azure is the second-largest cloud infrastructure provider globally, and the company's investment in OpenAI has positioned it at the forefront of the AI revolution.",
    history: "Microsoft was founded by Bill Gates and Paul Allen on April 4, 1975.",
    listings: [
      { exchange: "Nasdaq", mic: "XNAS", ticker: "MSFT", currency: "USD", type: "Primary", price: 452.30, changePct: -0.47 },
    ],
    financials: {
      annual: [
        { year: "2024", revenue: "$245.1B", netIncome: "$88.1B", eps: "$11.86" },
        { year: "2023", revenue: "$211.9B", netIncome: "$72.4B", eps: "$9.68" },
      ],
      ratios: [
        { label: "P/E Ratio", value: "35.8" },
        { label: "Gross Margin", value: "69.4%" },
        { label: "Net Margin", value: "35.9%" },
        { label: "ROE", value: "38.5%" },
      ],
    },
    analysts: { consensus: "Strong Buy", avgTarget: 500, highTarget: 550, lowTarget: 420, count: 50, recentActions: [] },
    peers: [],
    news: [],
    leadership: [{ name: "Satya Nadella", role: "Chairman & CEO", since: "2014" }],
    dividends: [],
    esg: { msci: "AAA", sustainalytics: 12.4, environmental: "Low Risk", social: "Low Risk", governance: "Low Risk" },
  },
];

export function getStockBySlug(slug: string): Stock | undefined {
  return stocks.find(s => s.slug === slug);
}

export function searchStocks(query: string): Stock[] {
  const q = query.toLowerCase();
  return stocks.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.ticker.toLowerCase().includes(q) ||
    s.slug.includes(q) ||
    s.sector.toLowerCase().includes(q)
  );
}
