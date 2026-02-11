// =============================================================================
// exchangeStocks.ts
// Comprehensive stock data organized by exchange MIC code
// =============================================================================

export interface ExchangeStock {
  ticker: string;
  name: string;
  sector: string;
  mcap: string;
  slug: string;
}

// ---------------------------------------------------------------------------
// NYSE (XNYS) - 50 stocks
// ---------------------------------------------------------------------------
const XNYS: ExchangeStock[] = [
  { ticker: "BRK.B", name: "Berkshire Hathaway", sector: "Financials", mcap: "$790B", slug: "berkshire-hathaway" },
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Financials", mcap: "$680B", slug: "jpmorgan-chase" },
  { ticker: "V", name: "Visa Inc.", sector: "Financials", mcap: "$580B", slug: "visa-inc" },
  { ticker: "UNH", name: "UnitedHealth Group", sector: "Healthcare", mcap: "$540B", slug: "unitedhealth-group" },
  { ticker: "XOM", name: "Exxon Mobil", sector: "Energy", mcap: "$510B", slug: "exxon-mobil" },
  { ticker: "WMT", name: "Walmart Inc.", sector: "Consumer Staples", mcap: "$480B", slug: "walmart-inc" },
  { ticker: "PG", name: "Procter & Gamble", sector: "Consumer Staples", mcap: "$390B", slug: "procter-gamble" },
  { ticker: "MA", name: "Mastercard Inc.", sector: "Financials", mcap: "$420B", slug: "mastercard-inc" },
  { ticker: "HD", name: "Home Depot", sector: "Consumer Discretionary", mcap: "$380B", slug: "home-depot" },
  { ticker: "JNJ", name: "Johnson & Johnson", sector: "Healthcare", mcap: "$370B", slug: "johnson-johnson" },
  { ticker: "CVX", name: "Chevron Corp.", sector: "Energy", mcap: "$310B", slug: "chevron-corp" },
  { ticker: "MRK", name: "Merck & Co.", sector: "Healthcare", mcap: "$290B", slug: "merck-co" },
  { ticker: "KO", name: "Coca-Cola Co.", sector: "Consumer Staples", mcap: "$270B", slug: "coca-cola" },
  { ticker: "ABBV", name: "AbbVie Inc.", sector: "Healthcare", mcap: "$310B", slug: "abbvie-inc" },
  { ticker: "BAC", name: "Bank of America", sector: "Financials", mcap: "$330B", slug: "bank-of-america" },
  { ticker: "ORCL", name: "Oracle Corp.", sector: "Technology", mcap: "$340B", slug: "oracle-corp" },
  { ticker: "CRM", name: "Salesforce Inc.", sector: "Technology", mcap: "$280B", slug: "salesforce-inc" },
  { ticker: "PEP", name: "PepsiCo Inc.", sector: "Consumer Staples", mcap: "$240B", slug: "pepsico-inc" },
  { ticker: "TMO", name: "Thermo Fisher Scientific", sector: "Healthcare", mcap: "$220B", slug: "thermo-fisher" },
  { ticker: "ABT", name: "Abbott Laboratories", sector: "Healthcare", mcap: "$200B", slug: "abbott-laboratories" },
  { ticker: "DIS", name: "Walt Disney Co.", sector: "Communication Services", mcap: "$210B", slug: "walt-disney" },
  { ticker: "PM", name: "Philip Morris International", sector: "Consumer Staples", mcap: "$190B", slug: "philip-morris" },
  { ticker: "IBM", name: "IBM Corp.", sector: "Technology", mcap: "$180B", slug: "ibm-corp" },
  { ticker: "GE", name: "GE Aerospace", sector: "Industrials", mcap: "$190B", slug: "ge-aerospace" },
  { ticker: "RTX", name: "RTX Corp.", sector: "Industrials", mcap: "$150B", slug: "rtx-corp" },
  { ticker: "LLY", name: "Eli Lilly and Co.", sector: "Healthcare", mcap: "$750B", slug: "eli-lilly" },
  { ticker: "GS", name: "Goldman Sachs Group", sector: "Financials", mcap: "$175B", slug: "goldman-sachs" },
  { ticker: "MS", name: "Morgan Stanley", sector: "Financials", mcap: "$165B", slug: "morgan-stanley" },
  { ticker: "AXP", name: "American Express", sector: "Financials", mcap: "$190B", slug: "american-express" },
  { ticker: "BLK", name: "BlackRock Inc.", sector: "Financials", mcap: "$145B", slug: "blackrock-inc" },
  { ticker: "CAT", name: "Caterpillar Inc.", sector: "Industrials", mcap: "$185B", slug: "caterpillar-inc" },
  { ticker: "DE", name: "Deere & Company", sector: "Industrials", mcap: "$120B", slug: "deere-company" },
  { ticker: "NEE", name: "NextEra Energy", sector: "Utilities", mcap: "$160B", slug: "nextera-energy" },
  { ticker: "LOW", name: "Lowe's Companies", sector: "Consumer Discretionary", mcap: "$145B", slug: "lowes-companies" },
  { ticker: "UPS", name: "United Parcel Service", sector: "Industrials", mcap: "$110B", slug: "united-parcel-service" },
  { ticker: "UNP", name: "Union Pacific Corp.", sector: "Industrials", mcap: "$150B", slug: "union-pacific" },
  { ticker: "MDT", name: "Medtronic plc", sector: "Healthcare", mcap: "$110B", slug: "medtronic-plc" },
  { ticker: "SCHW", name: "Charles Schwab Corp.", sector: "Financials", mcap: "$135B", slug: "charles-schwab" },
  { ticker: "CI", name: "Cigna Group", sector: "Healthcare", mcap: "$95B", slug: "cigna-group" },
  { ticker: "ADP", name: "Automatic Data Processing", sector: "Industrials", mcap: "$120B", slug: "automatic-data-processing" },
  { ticker: "SYK", name: "Stryker Corp.", sector: "Healthcare", mcap: "$135B", slug: "stryker-corp" },
  { ticker: "PLD", name: "Prologis Inc.", sector: "Real Estate", mcap: "$115B", slug: "prologis-inc" },
  { ticker: "AMT", name: "American Tower Corp.", sector: "Real Estate", mcap: "$95B", slug: "american-tower" },
  { ticker: "SO", name: "Southern Company", sector: "Utilities", mcap: "$92B", slug: "southern-company" },
  { ticker: "DUK", name: "Duke Energy Corp.", sector: "Utilities", mcap: "$88B", slug: "duke-energy" },
  { ticker: "CL", name: "Colgate-Palmolive", sector: "Consumer Staples", mcap: "$78B", slug: "colgate-palmolive" },
  { ticker: "MO", name: "Altria Group", sector: "Consumer Staples", mcap: "$92B", slug: "altria-group" },
  { ticker: "SPGI", name: "S&P Global Inc.", sector: "Financials", mcap: "$155B", slug: "sp-global" },
  { ticker: "ICE", name: "Intercontinental Exchange", sector: "Financials", mcap: "$88B", slug: "intercontinental-exchange" },
];

// ---------------------------------------------------------------------------
// Nasdaq (XNAS) - 50 stocks
// ---------------------------------------------------------------------------
const XNAS: ExchangeStock[] = [
  { ticker: "AAPL", name: "Apple Inc.", sector: "Technology", mcap: "$3.4T", slug: "apple-inc" },
  { ticker: "MSFT", name: "Microsoft Corp.", sector: "Technology", mcap: "$3.1T", slug: "microsoft-corp" },
  { ticker: "NVDA", name: "NVIDIA Corp.", sector: "Technology", mcap: "$3.0T", slug: "nvidia-corp" },
  { ticker: "AMZN", name: "Amazon.com Inc.", sector: "Consumer Discretionary", mcap: "$2.1T", slug: "amazon-com" },
  { ticker: "GOOG", name: "Alphabet Inc.", sector: "Communication Services", mcap: "$2.1T", slug: "alphabet-inc" },
  { ticker: "META", name: "Meta Platforms", sector: "Communication Services", mcap: "$1.5T", slug: "meta-platforms" },
  { ticker: "TSLA", name: "Tesla Inc.", sector: "Consumer Discretionary", mcap: "$800B", slug: "tesla-inc" },
  { ticker: "AVGO", name: "Broadcom Inc.", sector: "Technology", mcap: "$780B", slug: "broadcom-inc" },
  { ticker: "COST", name: "Costco Wholesale", sector: "Consumer Staples", mcap: "$380B", slug: "costco-wholesale" },
  { ticker: "NFLX", name: "Netflix Inc.", sector: "Communication Services", mcap: "$310B", slug: "netflix-inc" },
  { ticker: "AMD", name: "Advanced Micro Devices", sector: "Technology", mcap: "$270B", slug: "amd" },
  { ticker: "ADBE", name: "Adobe Inc.", sector: "Technology", mcap: "$250B", slug: "adobe-inc" },
  { ticker: "QCOM", name: "Qualcomm Inc.", sector: "Technology", mcap: "$200B", slug: "qualcomm-inc" },
  { ticker: "LIN", name: "Linde plc", sector: "Materials", mcap: "$220B", slug: "linde-plc" },
  { ticker: "CSCO", name: "Cisco Systems", sector: "Technology", mcap: "$210B", slug: "cisco-systems" },
  { ticker: "TXN", name: "Texas Instruments", sector: "Technology", mcap: "$180B", slug: "texas-instruments" },
  { ticker: "INTU", name: "Intuit Inc.", sector: "Technology", mcap: "$190B", slug: "intuit-inc" },
  { ticker: "ISRG", name: "Intuitive Surgical", sector: "Healthcare", mcap: "$160B", slug: "intuitive-surgical" },
  { ticker: "AMGN", name: "Amgen Inc.", sector: "Healthcare", mcap: "$150B", slug: "amgen-inc" },
  { ticker: "BKNG", name: "Booking Holdings", sector: "Consumer Discretionary", mcap: "$145B", slug: "booking-holdings" },
  { ticker: "AMAT", name: "Applied Materials", sector: "Technology", mcap: "$155B", slug: "applied-materials" },
  { ticker: "PDD", name: "PDD Holdings", sector: "Consumer Discretionary", mcap: "$140B", slug: "pdd-holdings" },
  { ticker: "VRTX", name: "Vertex Pharmaceuticals", sector: "Healthcare", mcap: "$120B", slug: "vertex-pharmaceuticals" },
  { ticker: "PANW", name: "Palo Alto Networks", sector: "Technology", mcap: "$115B", slug: "palo-alto-networks" },
  { ticker: "MU", name: "Micron Technology", sector: "Technology", mcap: "$110B", slug: "micron-technology" },
  { ticker: "LRCX", name: "Lam Research", sector: "Technology", mcap: "$110B", slug: "lam-research" },
  { ticker: "SNPS", name: "Synopsys Inc.", sector: "Technology", mcap: "$82B", slug: "synopsys-inc" },
  { ticker: "CDNS", name: "Cadence Design Systems", sector: "Technology", mcap: "$78B", slug: "cadence-design-systems" },
  { ticker: "KLAC", name: "KLA Corp.", sector: "Technology", mcap: "$95B", slug: "kla-corp" },
  { ticker: "REGN", name: "Regeneron Pharmaceuticals", sector: "Healthcare", mcap: "$105B", slug: "regeneron-pharmaceuticals" },
  { ticker: "FTNT", name: "Fortinet Inc.", sector: "Technology", mcap: "$72B", slug: "fortinet-inc" },
  { ticker: "MRNA", name: "Moderna Inc.", sector: "Healthcare", mcap: "$38B", slug: "moderna-inc" },
  { ticker: "CRWD", name: "CrowdStrike Holdings", sector: "Technology", mcap: "$82B", slug: "crowdstrike-holdings" },
  { ticker: "WDAY", name: "Workday Inc.", sector: "Technology", mcap: "$65B", slug: "workday-inc" },
  { ticker: "ABNB", name: "Airbnb Inc.", sector: "Consumer Discretionary", mcap: "$80B", slug: "airbnb-inc" },
  { ticker: "MELI", name: "MercadoLibre Inc.", sector: "Consumer Discretionary", mcap: "$95B", slug: "mercadolibre-inc" },
  { ticker: "ARM", name: "Arm Holdings plc", sector: "Technology", mcap: "$155B", slug: "arm-holdings" },
  { ticker: "MNST", name: "Monster Beverage", sector: "Consumer Staples", mcap: "$52B", slug: "monster-beverage" },
  { ticker: "CTAS", name: "Cintas Corp.", sector: "Industrials", mcap: "$78B", slug: "cintas-corp" },
  { ticker: "CHTR", name: "Charter Communications", sector: "Communication Services", mcap: "$55B", slug: "charter-communications" },
  { ticker: "MRVL", name: "Marvell Technology", sector: "Technology", mcap: "$75B", slug: "marvell-technology" },
  { ticker: "IDXX", name: "IDEXX Laboratories", sector: "Healthcare", mcap: "$42B", slug: "idexx-laboratories" },
  { ticker: "TEAM", name: "Atlassian Corp.", sector: "Technology", mcap: "$48B", slug: "atlassian-corp" },
  { ticker: "ZS", name: "Zscaler Inc.", sector: "Technology", mcap: "$32B", slug: "zscaler-inc" },
  { ticker: "DXCM", name: "DexCom Inc.", sector: "Healthcare", mcap: "$32B", slug: "dexcom-inc" },
  { ticker: "BIIB", name: "Biogen Inc.", sector: "Healthcare", mcap: "$28B", slug: "biogen-inc" },
  { ticker: "ILMN", name: "Illumina Inc.", sector: "Healthcare", mcap: "$22B", slug: "illumina-inc" },
  { ticker: "ENPH", name: "Enphase Energy", sector: "Technology", mcap: "$12B", slug: "enphase-energy" },
  { ticker: "ANSS", name: "ANSYS Inc.", sector: "Technology", mcap: "$30B", slug: "ansys-inc" },
];

// ---------------------------------------------------------------------------
// London Stock Exchange (XLON) - 50 stocks
// ---------------------------------------------------------------------------
const XLON: ExchangeStock[] = [
  { ticker: "SHEL", name: "Shell plc", sector: "Energy", mcap: "\u00A3165B", slug: "shell-plc" },
  { ticker: "AZN", name: "AstraZeneca plc", sector: "Healthcare", mcap: "\u00A3180B", slug: "astrazeneca" },
  { ticker: "HSBA", name: "HSBC Holdings", sector: "Financials", mcap: "\u00A3130B", slug: "hsbc-holdings" },
  { ticker: "ULVR", name: "Unilever plc", sector: "Consumer Staples", mcap: "\u00A3105B", slug: "unilever-plc" },
  { ticker: "BP", name: "BP plc", sector: "Energy", mcap: "\u00A385B", slug: "bp-plc" },
  { ticker: "RIO", name: "Rio Tinto plc", sector: "Materials", mcap: "\u00A380B", slug: "rio-tinto" },
  { ticker: "GSK", name: "GSK plc", sector: "Healthcare", mcap: "\u00A370B", slug: "gsk-plc" },
  { ticker: "DGE", name: "Diageo plc", sector: "Consumer Staples", mcap: "\u00A360B", slug: "diageo" },
  { ticker: "REL", name: "RELX plc", sector: "Industrials", mcap: "\u00A365B", slug: "relx-plc" },
  { ticker: "LSEG", name: "London Stock Exchange Group", sector: "Financials", mcap: "\u00A355B", slug: "lseg" },
  { ticker: "BARC", name: "Barclays plc", sector: "Financials", mcap: "\u00A330B", slug: "barclays" },
  { ticker: "LLOY", name: "Lloyds Banking Group", sector: "Financials", mcap: "\u00A332B", slug: "lloyds-banking" },
  { ticker: "AAL", name: "Anglo American plc", sector: "Materials", mcap: "\u00A328B", slug: "anglo-american-lon" },
  { ticker: "RR", name: "Rolls-Royce Holdings", sector: "Industrials", mcap: "\u00A340B", slug: "rolls-royce" },
  { ticker: "GLEN", name: "Glencore plc", sector: "Materials", mcap: "\u00A338B", slug: "glencore" },
  { ticker: "VOD", name: "Vodafone Group", sector: "Communication Services", mcap: "\u00A320B", slug: "vodafone-group" },
  { ticker: "NG", name: "National Grid", sector: "Utilities", mcap: "\u00A335B", slug: "national-grid" },
  { ticker: "BA", name: "BAE Systems", sector: "Industrials", mcap: "\u00A342B", slug: "bae-systems" },
  { ticker: "PRU", name: "Prudential plc", sector: "Financials", mcap: "\u00A325B", slug: "prudential-plc" },
  { ticker: "CPG", name: "Compass Group", sector: "Consumer Discretionary", mcap: "\u00A338B", slug: "compass-group" },
  { ticker: "ABF", name: "Associated British Foods", sector: "Consumer Staples", mcap: "\u00A318B", slug: "associated-british-foods" },
  { ticker: "BT.A", name: "BT Group", sector: "Communication Services", mcap: "\u00A315B", slug: "bt-group" },
  { ticker: "LGEN", name: "Legal & General", sector: "Financials", mcap: "\u00A314B", slug: "legal-general" },
  { ticker: "ANTO", name: "Antofagasta plc", sector: "Materials", mcap: "\u00A316B", slug: "antofagasta" },
  { ticker: "SGE", name: "Sage Group", sector: "Technology", mcap: "\u00A312B", slug: "sage-group" },
  { ticker: "EXPN", name: "Experian plc", sector: "Industrials", mcap: "\u00A332B", slug: "experian" },
  { ticker: "FERG", name: "Ferguson Enterprises", sector: "Industrials", mcap: "\u00A328B", slug: "ferguson-enterprises" },
  { ticker: "AHT", name: "Ashtead Group", sector: "Industrials", mcap: "\u00A325B", slug: "ashtead-group" },
  { ticker: "CRH", name: "CRH plc", sector: "Materials", mcap: "\u00A342B", slug: "crh-plc" },
  { ticker: "NWG", name: "NatWest Group", sector: "Financials", mcap: "\u00A328B", slug: "natwest-group" },
  { ticker: "TSCO", name: "Tesco plc", sector: "Consumer Staples", mcap: "\u00A322B", slug: "tesco" },
  { ticker: "JET", name: "Wizz Air Holdings", sector: "Industrials", mcap: "\u00A33B", slug: "wizz-air" },
  { ticker: "STAN", name: "Standard Chartered", sector: "Financials", mcap: "\u00A322B", slug: "standard-chartered" },
  { ticker: "IHG", name: "InterContinental Hotels Group", sector: "Consumer Discretionary", mcap: "\u00A314B", slug: "intercontinental-hotels" },
  { ticker: "WPP", name: "WPP plc", sector: "Communication Services", mcap: "\u00A310B", slug: "wpp-plc" },
  { ticker: "SSE", name: "SSE plc", sector: "Utilities", mcap: "\u00A320B", slug: "sse-plc" },
  { ticker: "SVT", name: "Severn Trent", sector: "Utilities", mcap: "\u00A39B", slug: "severn-trent" },
  { ticker: "RKT", name: "Reckitt Benckiser", sector: "Consumer Staples", mcap: "\u00A334B", slug: "reckitt-benckiser" },
  { ticker: "SMT", name: "Scottish Mortgage Investment Trust", sector: "Financials", mcap: "\u00A313B", slug: "scottish-mortgage" },
  { ticker: "IMB", name: "Imperial Brands", sector: "Consumer Staples", mcap: "\u00A318B", slug: "imperial-brands" },
  { ticker: "HL", name: "Hargreaves Lansdown", sector: "Financials", mcap: "\u00A38B", slug: "hargreaves-lansdown" },
  { ticker: "SBRY", name: "J Sainsbury plc", sector: "Consumer Staples", mcap: "\u00A37B", slug: "sainsbury" },
  { ticker: "MNG", name: "M&G plc", sector: "Financials", mcap: "\u00A35B", slug: "m-and-g" },
  { ticker: "PSN", name: "Persimmon plc", sector: "Consumer Discretionary", mcap: "\u00A35B", slug: "persimmon" },
  { ticker: "PSON", name: "Pearson plc", sector: "Communication Services", mcap: "\u00A38B", slug: "pearson" },
  { ticker: "INF", name: "Informa plc", sector: "Communication Services", mcap: "\u00A311B", slug: "informa" },
  { ticker: "AUTO", name: "Auto Trader Group", sector: "Technology", mcap: "\u00A37B", slug: "auto-trader" },
  { ticker: "BRBY", name: "Burberry Group", sector: "Consumer Discretionary", mcap: "\u00A34B", slug: "burberry-group" },
  { ticker: "MNDI", name: "Mondi plc", sector: "Materials", mcap: "\u00A37B", slug: "mondi" },
  { ticker: "SN", name: "Smith & Nephew", sector: "Healthcare", mcap: "\u00A310B", slug: "smith-nephew" },
];

// ---------------------------------------------------------------------------
// Tokyo Stock Exchange (XJPX) - 50 stocks
// ---------------------------------------------------------------------------
const XJPX: ExchangeStock[] = [
  { ticker: "7203", name: "Toyota Motor", sector: "Consumer Discretionary", mcap: "\u00A540T", slug: "toyota-motor" },
  { ticker: "6758", name: "Sony Group", sector: "Technology", mcap: "\u00A517T", slug: "sony-group" },
  { ticker: "6861", name: "Keyence Corp.", sector: "Technology", mcap: "\u00A516T", slug: "keyence-corp" },
  { ticker: "8306", name: "Mitsubishi UFJ Financial", sector: "Financials", mcap: "\u00A515T", slug: "mitsubishi-ufj" },
  { ticker: "6501", name: "Hitachi Ltd.", sector: "Industrials", mcap: "\u00A512T", slug: "hitachi" },
  { ticker: "9984", name: "SoftBank Group", sector: "Communication Services", mcap: "\u00A511T", slug: "softbank-group" },
  { ticker: "6902", name: "Denso Corp.", sector: "Consumer Discretionary", mcap: "\u00A57T", slug: "denso-corp" },
  { ticker: "7741", name: "HOYA Corp.", sector: "Healthcare", mcap: "\u00A57T", slug: "hoya-corp" },
  { ticker: "4063", name: "Shin-Etsu Chemical", sector: "Materials", mcap: "\u00A58T", slug: "shin-etsu-chemical" },
  { ticker: "6098", name: "Recruit Holdings", sector: "Industrials", mcap: "\u00A58T", slug: "recruit-holdings" },
  { ticker: "6367", name: "Daikin Industries", sector: "Industrials", mcap: "\u00A57T", slug: "daikin-industries" },
  { ticker: "7267", name: "Honda Motor", sector: "Consumer Discretionary", mcap: "\u00A58T", slug: "honda-motor" },
  { ticker: "9433", name: "KDDI Corp.", sector: "Communication Services", mcap: "\u00A510T", slug: "kddi-corp" },
  { ticker: "8035", name: "Tokyo Electron", sector: "Technology", mcap: "\u00A59T", slug: "tokyo-electron" },
  { ticker: "6301", name: "Komatsu Ltd.", sector: "Industrials", mcap: "\u00A54T", slug: "komatsu" },
  { ticker: "4502", name: "Takeda Pharmaceutical", sector: "Healthcare", mcap: "\u00A56T", slug: "takeda-pharmaceutical" },
  { ticker: "6594", name: "Nidec Corp.", sector: "Industrials", mcap: "\u00A53T", slug: "nidec-corp" },
  { ticker: "8766", name: "Tokio Marine Holdings", sector: "Financials", mcap: "\u00A57T", slug: "tokio-marine" },
  { ticker: "9432", name: "Nippon Telegraph & Telephone", sector: "Communication Services", mcap: "\u00A512T", slug: "ntt-corp" },
  { ticker: "4568", name: "Daiichi Sankyo", sector: "Healthcare", mcap: "\u00A510T", slug: "daiichi-sankyo" },
  { ticker: "6752", name: "Panasonic Holdings", sector: "Technology", mcap: "\u00A53T", slug: "panasonic-holdings" },
  { ticker: "7974", name: "Nintendo Co.", sector: "Communication Services", mcap: "\u00A58T", slug: "nintendo" },
  { ticker: "8001", name: "ITOCHU Corp.", sector: "Industrials", mcap: "\u00A58T", slug: "itochu-corp" },
  { ticker: "8058", name: "Mitsubishi Corp.", sector: "Industrials", mcap: "\u00A59T", slug: "mitsubishi-corp" },
  { ticker: "3382", name: "Seven & i Holdings", sector: "Consumer Staples", mcap: "\u00A55T", slug: "seven-i-holdings" },
  { ticker: "8316", name: "Sumitomo Mitsui Financial Group", sector: "Financials", mcap: "\u00A510T", slug: "smfg" },
  { ticker: "6954", name: "Fanuc Corp.", sector: "Industrials", mcap: "\u00A54T", slug: "fanuc-corp" },
  { ticker: "6762", name: "TDK Corp.", sector: "Technology", mcap: "\u00A52.5T", slug: "tdk-corp" },
  { ticker: "4519", name: "Chugai Pharmaceutical", sector: "Healthcare", mcap: "\u00A56T", slug: "chugai-pharmaceutical" },
  { ticker: "6273", name: "SMC Corp.", sector: "Industrials", mcap: "\u00A54T", slug: "smc-corp" },
  { ticker: "6971", name: "Kyocera Corp.", sector: "Technology", mcap: "\u00A53T", slug: "kyocera-corp" },
  { ticker: "4661", name: "Oriental Land Co.", sector: "Consumer Discretionary", mcap: "\u00A58T", slug: "oriental-land" },
  { ticker: "8031", name: "Mitsui & Co.", sector: "Industrials", mcap: "\u00A58T", slug: "mitsui-co" },
  { ticker: "4901", name: "Fujifilm Holdings", sector: "Technology", mcap: "\u00A54T", slug: "fujifilm-holdings" },
  { ticker: "6503", name: "Mitsubishi Electric", sector: "Industrials", mcap: "\u00A54T", slug: "mitsubishi-electric" },
  { ticker: "9434", name: "SoftBank Corp.", sector: "Communication Services", mcap: "\u00A58T", slug: "softbank-corp" },
  { ticker: "8802", name: "Mitsubishi Estate", sector: "Real Estate", mcap: "\u00A53T", slug: "mitsubishi-estate" },
  { ticker: "7751", name: "Canon Inc.", sector: "Technology", mcap: "\u00A55T", slug: "canon-inc" },
  { ticker: "2914", name: "Japan Tobacco Inc.", sector: "Consumer Staples", mcap: "\u00A55T", slug: "japan-tobacco" },
  { ticker: "8411", name: "Mizuho Financial Group", sector: "Financials", mcap: "\u00A57T", slug: "mizuho-financial" },
  { ticker: "6857", name: "Advantest Corp.", sector: "Technology", mcap: "\u00A55T", slug: "advantest-corp" },
  { ticker: "4543", name: "Terumo Corp.", sector: "Healthcare", mcap: "\u00A53T", slug: "terumo-corp" },
  { ticker: "6702", name: "Fujitsu Ltd.", sector: "Technology", mcap: "\u00A54T", slug: "fujitsu" },
  { ticker: "8053", name: "Sumitomo Corp.", sector: "Industrials", mcap: "\u00A54T", slug: "sumitomo-corp" },
  { ticker: "6723", name: "Renesas Electronics", sector: "Technology", mcap: "\u00A54T", slug: "renesas-electronics" },
  { ticker: "4578", name: "Otsuka Holdings", sector: "Healthcare", mcap: "\u00A53T", slug: "otsuka-holdings" },
  { ticker: "7832", name: "Bandai Namco Holdings", sector: "Communication Services", mcap: "\u00A52.5T", slug: "bandai-namco" },
  { ticker: "6146", name: "Disco Corp.", sector: "Technology", mcap: "\u00A53T", slug: "disco-corp" },
  { ticker: "6988", name: "Nitto Denko", sector: "Materials", mcap: "\u00A52T", slug: "nitto-denko" },
  { ticker: "9020", name: "East Japan Railway", sector: "Industrials", mcap: "\u00A53T", slug: "east-japan-railway" },
];

// ---------------------------------------------------------------------------
// Shanghai Stock Exchange (XSHG) - 40 stocks
// ---------------------------------------------------------------------------
const XSHG: ExchangeStock[] = [
  { ticker: "601398", name: "Industrial & Commercial Bank of China", sector: "Financials", mcap: "\u00A51.8T", slug: "icbc" },
  { ticker: "600519", name: "Kweichow Moutai", sector: "Consumer Staples", mcap: "\u00A52.2T", slug: "kweichow-moutai" },
  { ticker: "601288", name: "Agricultural Bank of China", sector: "Financials", mcap: "\u00A51.2T", slug: "agricultural-bank-china" },
  { ticker: "601939", name: "China Construction Bank", sector: "Financials", mcap: "\u00A51.5T", slug: "china-construction-bank" },
  { ticker: "601857", name: "PetroChina", sector: "Energy", mcap: "\u00A51.4T", slug: "petrochina" },
  { ticker: "600036", name: "China Merchants Bank", sector: "Financials", mcap: "\u00A5900B", slug: "china-merchants-bank" },
  { ticker: "601318", name: "Ping An Insurance", sector: "Financials", mcap: "\u00A5800B", slug: "ping-an-insurance" },
  { ticker: "600900", name: "China Yangtze Power", sector: "Utilities", mcap: "\u00A5650B", slug: "china-yangtze-power" },
  { ticker: "601988", name: "Bank of China", sector: "Financials", mcap: "\u00A51.0T", slug: "bank-of-china" },
  { ticker: "600028", name: "China Petroleum & Chemical (Sinopec)", sector: "Energy", mcap: "\u00A5750B", slug: "sinopec" },
  { ticker: "601628", name: "China Life Insurance", sector: "Financials", mcap: "\u00A5500B", slug: "china-life-insurance" },
  { ticker: "600887", name: "Inner Mongolia Yili", sector: "Consumer Staples", mcap: "\u00A5200B", slug: "inner-mongolia-yili" },
  { ticker: "600276", name: "Jiangsu Hengrui Medicine", sector: "Healthcare", mcap: "\u00A5280B", slug: "jiangsu-hengrui" },
  { ticker: "603259", name: "WuXi AppTec", sector: "Healthcare", mcap: "\u00A5200B", slug: "wuxi-apptec" },
  { ticker: "601012", name: "LONGi Green Energy", sector: "Technology", mcap: "\u00A5180B", slug: "longi-green-energy" },
  { ticker: "600309", name: "Wanhua Chemical", sector: "Materials", mcap: "\u00A5200B", slug: "wanhua-chemical" },
  { ticker: "600030", name: "CITIC Securities", sector: "Financials", mcap: "\u00A5280B", slug: "citic-securities" },
  { ticker: "601166", name: "Industrial Bank", sector: "Financials", mcap: "\u00A5350B", slug: "industrial-bank" },
  { ticker: "600585", name: "Anhui Conch Cement", sector: "Materials", mcap: "\u00A5130B", slug: "anhui-conch-cement" },
  { ticker: "601888", name: "China Tourism Group Duty Free", sector: "Consumer Discretionary", mcap: "\u00A5250B", slug: "china-tourism-duty-free" },
  { ticker: "601668", name: "China State Construction Engineering", sector: "Industrials", mcap: "\u00A5200B", slug: "china-state-construction" },
  { ticker: "600000", name: "Shanghai Pudong Development Bank", sector: "Financials", mcap: "\u00A5250B", slug: "spdb" },
  { ticker: "601601", name: "China Pacific Insurance", sector: "Financials", mcap: "\u00A5200B", slug: "china-pacific-insurance" },
  { ticker: "600104", name: "SAIC Motor", sector: "Consumer Discretionary", mcap: "\u00A5150B", slug: "saic-motor" },
  { ticker: "688981", name: "SMIC", sector: "Technology", mcap: "\u00A5400B", slug: "smic" },
  { ticker: "600050", name: "China Unicom", sector: "Communication Services", mcap: "\u00A5300B", slug: "china-unicom-shg" },
  { ticker: "601899", name: "Zijin Mining Group", sector: "Materials", mcap: "\u00A5350B", slug: "zijin-mining" },
  { ticker: "600690", name: "Haier Smart Home", sector: "Consumer Discretionary", mcap: "\u00A5280B", slug: "haier-smart-home" },
  { ticker: "601728", name: "China Telecom", sector: "Communication Services", mcap: "\u00A5500B", slug: "china-telecom-shg" },
  { ticker: "600031", name: "Sany Heavy Industry", sector: "Industrials", mcap: "\u00A5150B", slug: "sany-heavy-industry" },
  { ticker: "600406", name: "NARI Technology", sector: "Technology", mcap: "\u00A5200B", slug: "nari-technology" },
  { ticker: "601985", name: "China National Nuclear Power", sector: "Utilities", mcap: "\u00A5180B", slug: "china-national-nuclear" },
  { ticker: "600837", name: "Haitong Securities", sector: "Financials", mcap: "\u00A5130B", slug: "haitong-securities" },
  { ticker: "601111", name: "Air China", sector: "Industrials", mcap: "\u00A5120B", slug: "air-china" },
  { ticker: "600016", name: "China Minsheng Banking", sector: "Financials", mcap: "\u00A5150B", slug: "china-minsheng-bank" },
  { ticker: "601225", name: "Shaanxi Coal Industry", sector: "Energy", mcap: "\u00A5200B", slug: "shaanxi-coal" },
  { ticker: "688012", name: "CATL (Star Market)", sector: "Industrials", mcap: "\u00A5900B", slug: "catl-star" },
  { ticker: "600809", name: "Shanxi Xinghuacun Fen Wine", sector: "Consumer Staples", mcap: "\u00A5350B", slug: "fen-wine" },
  { ticker: "601919", name: "COSCO Shipping Holdings", sector: "Industrials", mcap: "\u00A5180B", slug: "cosco-shipping" },
  { ticker: "600196", name: "Fosun Pharmaceutical", sector: "Healthcare", mcap: "\u00A580B", slug: "fosun-pharma" },
];

// ---------------------------------------------------------------------------
// Hong Kong (XHKG) - 40 stocks
// ---------------------------------------------------------------------------
const XHKG: ExchangeStock[] = [
  { ticker: "0700", name: "Tencent Holdings", sector: "Communication Services", mcap: "HK$3.2T", slug: "tencent-holdings" },
  { ticker: "9988", name: "Alibaba Group", sector: "Consumer Discretionary", mcap: "HK$1.7T", slug: "alibaba-group" },
  { ticker: "0005", name: "HSBC Holdings", sector: "Financials", mcap: "HK$1.3T", slug: "hsbc-holdings-hk" },
  { ticker: "0939", name: "China Construction Bank (H)", sector: "Financials", mcap: "HK$1.2T", slug: "ccb-hk" },
  { ticker: "1299", name: "AIA Group", sector: "Financials", mcap: "HK$800B", slug: "aia-group" },
  { ticker: "3690", name: "Meituan", sector: "Consumer Discretionary", mcap: "HK$750B", slug: "meituan" },
  { ticker: "1398", name: "ICBC (H)", sector: "Financials", mcap: "HK$1.1T", slug: "icbc-hk" },
  { ticker: "0941", name: "China Mobile", sector: "Communication Services", mcap: "HK$1.5T", slug: "china-mobile" },
  { ticker: "2318", name: "Ping An Insurance (H)", sector: "Financials", mcap: "HK$600B", slug: "ping-an-hk" },
  { ticker: "0388", name: "Hong Kong Exchanges & Clearing", sector: "Financials", mcap: "HK$450B", slug: "hkex" },
  { ticker: "0883", name: "CNOOC Ltd.", sector: "Energy", mcap: "HK$700B", slug: "cnooc" },
  { ticker: "1810", name: "Xiaomi Corp.", sector: "Technology", mcap: "HK$550B", slug: "xiaomi-corp" },
  { ticker: "2020", name: "ANTA Sports", sector: "Consumer Discretionary", mcap: "HK$250B", slug: "anta-sports" },
  { ticker: "0027", name: "Galaxy Entertainment", sector: "Consumer Discretionary", mcap: "HK$150B", slug: "galaxy-entertainment" },
  { ticker: "0669", name: "Techtronic Industries", sector: "Industrials", mcap: "HK$200B", slug: "techtronic-industries" },
  { ticker: "1928", name: "Sands China", sector: "Consumer Discretionary", mcap: "HK$170B", slug: "sands-china" },
  { ticker: "0011", name: "Hang Seng Bank", sector: "Financials", mcap: "HK$200B", slug: "hang-seng-bank" },
  { ticker: "0016", name: "Sun Hung Kai Properties", sector: "Real Estate", mcap: "HK$250B", slug: "sun-hung-kai-properties" },
  { ticker: "2382", name: "Sunny Optical Technology", sector: "Technology", mcap: "HK$120B", slug: "sunny-optical" },
  { ticker: "0175", name: "Geely Automobile", sector: "Consumer Discretionary", mcap: "HK$130B", slug: "geely-automobile" },
  { ticker: "9618", name: "JD.com", sector: "Consumer Discretionary", mcap: "HK$400B", slug: "jd-com" },
  { ticker: "3968", name: "China Merchants Bank (H)", sector: "Financials", mcap: "HK$800B", slug: "cmb-hk" },
  { ticker: "1038", name: "CK Infrastructure Holdings", sector: "Utilities", mcap: "HK$140B", slug: "ck-infrastructure" },
  { ticker: "0066", name: "MTR Corp.", sector: "Industrials", mcap: "HK$180B", slug: "mtr-corp" },
  { ticker: "9999", name: "NetEase Inc.", sector: "Communication Services", mcap: "HK$450B", slug: "netease" },
  { ticker: "0001", name: "CK Hutchison Holdings", sector: "Industrials", mcap: "HK$160B", slug: "ck-hutchison" },
  { ticker: "0002", name: "CLP Holdings", sector: "Utilities", mcap: "HK$200B", slug: "clp-holdings" },
  { ticker: "0003", name: "Hong Kong & China Gas", sector: "Utilities", mcap: "HK$80B", slug: "hk-china-gas" },
  { ticker: "0012", name: "Henderson Land Development", sector: "Real Estate", mcap: "HK$100B", slug: "henderson-land" },
  { ticker: "0017", name: "New World Development", sector: "Real Estate", mcap: "HK$40B", slug: "new-world-development" },
  { ticker: "0006", name: "Power Assets Holdings", sector: "Utilities", mcap: "HK$120B", slug: "power-assets" },
  { ticker: "0288", name: "WH Group", sector: "Consumer Staples", mcap: "HK$60B", slug: "wh-group" },
  { ticker: "2628", name: "China Life Insurance (H)", sector: "Financials", mcap: "HK$350B", slug: "china-life-hk" },
  { ticker: "0981", name: "SMIC (H)", sector: "Technology", mcap: "HK$300B", slug: "smic-hk" },
  { ticker: "9888", name: "Baidu Inc.", sector: "Communication Services", mcap: "HK$250B", slug: "baidu-hk" },
  { ticker: "2269", name: "WuXi Biologics", sector: "Healthcare", mcap: "HK$150B", slug: "wuxi-biologics" },
  { ticker: "1211", name: "BYD Co. (H)", sector: "Consumer Discretionary", mcap: "HK$700B", slug: "byd-hk" },
  { ticker: "0267", name: "CITIC Ltd.", sector: "Industrials", mcap: "HK$200B", slug: "citic-ltd" },
  { ticker: "1109", name: "China Resources Land", sector: "Real Estate", mcap: "HK$150B", slug: "china-resources-land" },
  { ticker: "6098", name: "Country Garden Services", sector: "Industrials", mcap: "HK$80B", slug: "country-garden-services" },
];

// ---------------------------------------------------------------------------
// Euronext Paris (XPAR) - 25 stocks
// ---------------------------------------------------------------------------
const XPAR: ExchangeStock[] = [
  { ticker: "MC", name: "LVMH", sector: "Consumer Discretionary", mcap: "\u20AC350B", slug: "lvmh" },
  { ticker: "TTE", name: "TotalEnergies", sector: "Energy", mcap: "\u20AC155B", slug: "totalenergies" },
  { ticker: "OR", name: "L'Or\u00E9al", sector: "Consumer Staples", mcap: "\u20AC230B", slug: "loreal" },
  { ticker: "RMS", name: "Herm\u00E8s International", sector: "Consumer Discretionary", mcap: "\u20AC220B", slug: "hermes-international" },
  { ticker: "SU", name: "Schneider Electric", sector: "Industrials", mcap: "\u20AC120B", slug: "schneider-electric" },
  { ticker: "SAN", name: "Sanofi", sector: "Healthcare", mcap: "\u20AC130B", slug: "sanofi" },
  { ticker: "AI", name: "Air Liquide", sector: "Materials", mcap: "\u20AC95B", slug: "air-liquide" },
  { ticker: "BNP", name: "BNP Paribas", sector: "Financials", mcap: "\u20AC75B", slug: "bnp-paribas" },
  { ticker: "SAF", name: "Safran", sector: "Industrials", mcap: "\u20AC80B", slug: "safran" },
  { ticker: "DSY", name: "Dassault Syst\u00E8mes", sector: "Technology", mcap: "\u20AC65B", slug: "dassault-systemes" },
  { ticker: "ACA", name: "Cr\u00E9dit Agricole", sector: "Financials", mcap: "\u20AC38B", slug: "credit-agricole" },
  { ticker: "VIV", name: "Vivendi SE", sector: "Communication Services", mcap: "\u20AC10B", slug: "vivendi" },
  { ticker: "EL", name: "EssilorLuxottica", sector: "Healthcare", mcap: "\u20AC90B", slug: "essilorluxottica" },
  { ticker: "KER", name: "Kering", sector: "Consumer Discretionary", mcap: "\u20AC30B", slug: "kering" },
  { ticker: "STM", name: "STMicroelectronics", sector: "Technology", mcap: "\u20AC35B", slug: "stmicroelectronics-par" },
  { ticker: "ATO", name: "Atos SE", sector: "Technology", mcap: "\u20AC1B", slug: "atos" },
  { ticker: "LR", name: "Legrand SA", sector: "Industrials", mcap: "\u20AC28B", slug: "legrand" },
  { ticker: "ML", name: "Michelin", sector: "Consumer Discretionary", mcap: "\u20AC22B", slug: "michelin" },
  { ticker: "RI", name: "Pernod Ricard", sector: "Consumer Staples", mcap: "\u20AC38B", slug: "pernod-ricard" },
  { ticker: "SGO", name: "Saint-Gobain", sector: "Materials", mcap: "\u20AC40B", slug: "saint-gobain" },
  { ticker: "DG", name: "Vinci SA", sector: "Industrials", mcap: "\u20AC65B", slug: "vinci" },
  { ticker: "SWP", name: "Sodexo", sector: "Consumer Discretionary", mcap: "\u20AC12B", slug: "sodexo" },
  { ticker: "CAP", name: "Capgemini", sector: "Technology", mcap: "\u20AC30B", slug: "capgemini" },
  { ticker: "BN", name: "Danone", sector: "Consumer Staples", mcap: "\u20AC42B", slug: "danone" },
  { ticker: "EN", name: "Bouygues", sector: "Industrials", mcap: "\u20AC14B", slug: "bouygues" },
];

// ---------------------------------------------------------------------------
// Euronext Amsterdam (XAMS) - 20 stocks
// ---------------------------------------------------------------------------
const XAMS: ExchangeStock[] = [
  { ticker: "ASML", name: "ASML Holding", sector: "Technology", mcap: "\u20AC350B", slug: "asml-holding" },
  { ticker: "ADYEN", name: "Adyen NV", sector: "Technology", mcap: "\u20AC45B", slug: "adyen" },
  { ticker: "HEIA", name: "Heineken NV", sector: "Consumer Staples", mcap: "\u20AC45B", slug: "heineken" },
  { ticker: "PHIA", name: "Koninklijke Philips", sector: "Healthcare", mcap: "\u20AC25B", slug: "philips" },
  { ticker: "INGA", name: "ING Group", sector: "Financials", mcap: "\u20AC50B", slug: "ing-group" },
  { ticker: "NN", name: "NN Group", sector: "Financials", mcap: "\u20AC12B", slug: "nn-group" },
  { ticker: "WKL", name: "Wolters Kluwer", sector: "Technology", mcap: "\u20AC35B", slug: "wolters-kluwer" },
  { ticker: "RAND", name: "Randstad NV", sector: "Industrials", mcap: "\u20AC10B", slug: "randstad" },
  { ticker: "ASM", name: "ASM International", sector: "Technology", mcap: "\u20AC28B", slug: "asm-international" },
  { ticker: "AD", name: "Ahold Delhaize", sector: "Consumer Staples", mcap: "\u20AC30B", slug: "ahold-delhaize" },
  { ticker: "DSM", name: "DSM-Firmenich", sector: "Materials", mcap: "\u20AC28B", slug: "dsm-firmenich" },
  { ticker: "AKZA", name: "Akzo Nobel", sector: "Materials", mcap: "\u20AC14B", slug: "akzo-nobel" },
  { ticker: "UNA", name: "Unilever NV", sector: "Consumer Staples", mcap: "\u20AC120B", slug: "unilever-nv" },
  { ticker: "PRX", name: "Prosus NV", sector: "Technology", mcap: "\u20AC85B", slug: "prosus" },
  { ticker: "BESI", name: "BE Semiconductor Industries", sector: "Technology", mcap: "\u20AC15B", slug: "be-semiconductor" },
  { ticker: "IMCD", name: "IMCD NV", sector: "Materials", mcap: "\u20AC10B", slug: "imcd" },
  { ticker: "LIGHT", name: "Signify NV", sector: "Industrials", mcap: "\u20AC6B", slug: "signify" },
  { ticker: "JDEP", name: "JDE Peet's", sector: "Consumer Staples", mcap: "\u20AC14B", slug: "jde-peets" },
  { ticker: "TKWY", name: "Just Eat Takeaway", sector: "Consumer Discretionary", mcap: "\u20AC4B", slug: "just-eat-takeaway" },
  { ticker: "ABN", name: "ABN AMRO Bank", sector: "Financials", mcap: "\u20AC15B", slug: "abn-amro" },
];

// ---------------------------------------------------------------------------
// Deutsche Borse Xetra (XETR) - 25 stocks
// ---------------------------------------------------------------------------
const XETR: ExchangeStock[] = [
  { ticker: "SAP", name: "SAP SE", sector: "Technology", mcap: "\u20AC250B", slug: "sap-se" },
  { ticker: "SIE", name: "Siemens AG", sector: "Industrials", mcap: "\u20AC140B", slug: "siemens-ag" },
  { ticker: "ALV", name: "Allianz SE", sector: "Financials", mcap: "\u20AC110B", slug: "allianz-se" },
  { ticker: "DTE", name: "Deutsche Telekom", sector: "Communication Services", mcap: "\u20AC130B", slug: "deutsche-telekom" },
  { ticker: "MBG", name: "Mercedes-Benz Group", sector: "Consumer Discretionary", mcap: "\u20AC65B", slug: "mercedes-benz" },
  { ticker: "MUV2", name: "Munich Re", sector: "Financials", mcap: "\u20AC60B", slug: "munich-re" },
  { ticker: "BMW", name: "BMW AG", sector: "Consumer Discretionary", mcap: "\u20AC55B", slug: "bmw-ag" },
  { ticker: "BAS", name: "BASF SE", sector: "Materials", mcap: "\u20AC40B", slug: "basf-se" },
  { ticker: "IFX", name: "Infineon Technologies", sector: "Technology", mcap: "\u20AC45B", slug: "infineon-technologies" },
  { ticker: "ADS", name: "adidas AG", sector: "Consumer Discretionary", mcap: "\u20AC38B", slug: "adidas-ag" },
  { ticker: "DHL", name: "DHL Group", sector: "Industrials", mcap: "\u20AC45B", slug: "dhl-group" },
  { ticker: "DB1", name: "Deutsche B\u00F6rse", sector: "Financials", mcap: "\u20AC42B", slug: "deutsche-boerse" },
  { ticker: "HEN3", name: "Henkel AG", sector: "Consumer Staples", mcap: "\u20AC30B", slug: "henkel-xetr" },
  { ticker: "VOW3", name: "Volkswagen AG", sector: "Consumer Discretionary", mcap: "\u20AC55B", slug: "volkswagen-xetr" },
  { ticker: "SHL", name: "Siemens Healthineers", sector: "Healthcare", mcap: "\u20AC48B", slug: "siemens-healthineers" },
  { ticker: "RWE", name: "RWE AG", sector: "Utilities", mcap: "\u20AC25B", slug: "rwe" },
  { ticker: "FME", name: "Fresenius Medical Care", sector: "Healthcare", mcap: "\u20AC14B", slug: "fresenius-medical-care" },
  { ticker: "HEI", name: "HeidelbergCement", sector: "Materials", mcap: "\u20AC18B", slug: "heidelbergcement" },
  { ticker: "FRE", name: "Fresenius SE", sector: "Healthcare", mcap: "\u20AC16B", slug: "fresenius-se" },
  { ticker: "CON", name: "Continental AG", sector: "Consumer Discretionary", mcap: "\u20AC12B", slug: "continental-ag" },
  { ticker: "SRT3", name: "Sartorius AG", sector: "Healthcare", mcap: "\u20AC18B", slug: "sartorius" },
  { ticker: "BEI", name: "Beiersdorf AG", sector: "Consumer Staples", mcap: "\u20AC28B", slug: "beiersdorf" },
  { ticker: "MTX", name: "MTU Aero Engines", sector: "Industrials", mcap: "\u20AC16B", slug: "mtu-aero-engines" },
  { ticker: "LHA", name: "Lufthansa Group", sector: "Industrials", mcap: "\u20AC8B", slug: "lufthansa" },
  { ticker: "ZAL", name: "Zalando SE", sector: "Consumer Discretionary", mcap: "\u20AC9B", slug: "zalando" },
];

// ---------------------------------------------------------------------------
// B3 Brazil (BVMF) - 10 stocks
// ---------------------------------------------------------------------------
const BVMF: ExchangeStock[] = [
  { ticker: "PETR4", name: "Petrobras", sector: "Energy", mcap: "R$480B", slug: "petrobras" },
  { ticker: "VALE3", name: "Vale SA", sector: "Materials", mcap: "R$340B", slug: "vale-sa" },
  { ticker: "ITUB4", name: "Ita\u00FA Unibanco", sector: "Financials", mcap: "R$300B", slug: "itau-unibanco" },
  { ticker: "ABEV3", name: "Ambev SA", sector: "Consumer Staples", mcap: "R$200B", slug: "ambev" },
  { ticker: "BBDC4", name: "Bradesco", sector: "Financials", mcap: "R$160B", slug: "bradesco" },
  { ticker: "B3SA3", name: "B3 SA", sector: "Financials", mcap: "R$80B", slug: "b3-sa" },
  { ticker: "WEGE3", name: "WEG SA", sector: "Industrials", mcap: "R$190B", slug: "weg-sa" },
  { ticker: "BPAC11", name: "BTG Pactual", sector: "Financials", mcap: "R$140B", slug: "btg-pactual" },
  { ticker: "BBAS3", name: "Banco do Brasil", sector: "Financials", mcap: "R$150B", slug: "banco-do-brasil" },
  { ticker: "SUZB3", name: "Suzano SA", sector: "Materials", mcap: "R$65B", slug: "suzano" },
];

// ---------------------------------------------------------------------------
// Tadawul (XSAU) - 10 stocks
// ---------------------------------------------------------------------------
const XSAU: ExchangeStock[] = [
  { ticker: "2222", name: "Saudi Aramco", sector: "Energy", mcap: "SAR 7.5T", slug: "saudi-aramco" },
  { ticker: "1120", name: "Al Rajhi Bank", sector: "Financials", mcap: "SAR 300B", slug: "al-rajhi-bank" },
  { ticker: "1180", name: "Saudi National Bank (SNB)", sector: "Financials", mcap: "SAR 200B", slug: "saudi-national-bank" },
  { ticker: "7010", name: "Saudi Telecom (STC)", sector: "Communication Services", mcap: "SAR 250B", slug: "stc" },
  { ticker: "2010", name: "SABIC", sector: "Materials", mcap: "SAR 280B", slug: "sabic" },
  { ticker: "1211", name: "Ma'aden", sector: "Materials", mcap: "SAR 75B", slug: "maaden" },
  { ticker: "5110", name: "Saudi Electricity", sector: "Utilities", mcap: "SAR 110B", slug: "saudi-electricity" },
  { ticker: "1150", name: "Alinma Bank", sector: "Financials", mcap: "SAR 80B", slug: "alinma-bank" },
  { ticker: "1010", name: "Riyad Bank", sector: "Financials", mcap: "SAR 100B", slug: "riyad-bank" },
  { ticker: "4190", name: "Jarir Marketing", sector: "Consumer Discretionary", mcap: "SAR 20B", slug: "jarir" },
];

// ---------------------------------------------------------------------------
// ASX (XASX) - 10 stocks
// ---------------------------------------------------------------------------
const XASX: ExchangeStock[] = [
  { ticker: "BHP", name: "BHP Group", sector: "Materials", mcap: "A$220B", slug: "bhp-group" },
  { ticker: "CBA", name: "Commonwealth Bank of Australia", sector: "Financials", mcap: "A$200B", slug: "commonwealth-bank" },
  { ticker: "CSL", name: "CSL Ltd.", sector: "Healthcare", mcap: "A$130B", slug: "csl-ltd" },
  { ticker: "NAB", name: "National Australia Bank", sector: "Financials", mcap: "A$110B", slug: "nab" },
  { ticker: "WBC", name: "Westpac Banking", sector: "Financials", mcap: "A$90B", slug: "westpac" },
  { ticker: "ANZ", name: "ANZ Group", sector: "Financials", mcap: "A$85B", slug: "anz-group" },
  { ticker: "MQG", name: "Macquarie Group", sector: "Financials", mcap: "A$75B", slug: "macquarie-group" },
  { ticker: "WES", name: "Wesfarmers Ltd.", sector: "Consumer Discretionary", mcap: "A$70B", slug: "wesfarmers" },
  { ticker: "WOW", name: "Woolworths Group", sector: "Consumer Staples", mcap: "A$45B", slug: "woolworths-group" },
  { ticker: "WDS", name: "Woodside Energy", sector: "Energy", mcap: "A$50B", slug: "woodside-energy" },
];

// ---------------------------------------------------------------------------
// KRX (XKRX) - 10 stocks
// ---------------------------------------------------------------------------
const XKRX: ExchangeStock[] = [
  { ticker: "005930", name: "Samsung Electronics", sector: "Technology", mcap: "\u20A9450T", slug: "samsung-electronics" },
  { ticker: "000660", name: "SK Hynix", sector: "Technology", mcap: "\u20A9130T", slug: "sk-hynix" },
  { ticker: "373220", name: "LG Energy Solution", sector: "Industrials", mcap: "\u20A990T", slug: "lg-energy-solution" },
  { ticker: "207940", name: "Samsung Biologics", sector: "Healthcare", mcap: "\u20A960T", slug: "samsung-biologics" },
  { ticker: "005380", name: "Hyundai Motor", sector: "Consumer Discretionary", mcap: "\u20A950T", slug: "hyundai-motor" },
  { ticker: "035420", name: "NAVER Corp.", sector: "Communication Services", mcap: "\u20A940T", slug: "naver-corp" },
  { ticker: "068270", name: "Celltrion Inc.", sector: "Healthcare", mcap: "\u20A930T", slug: "celltrion" },
  { ticker: "105560", name: "KB Financial Group", sector: "Financials", mcap: "\u20A925T", slug: "kb-financial" },
  { ticker: "006400", name: "Samsung SDI", sector: "Technology", mcap: "\u20A935T", slug: "samsung-sdi" },
  { ticker: "005490", name: "POSCO Holdings", sector: "Materials", mcap: "\u20A920T", slug: "posco-holdings" },
];

// ---------------------------------------------------------------------------
// TWSE (XTAI) - 10 stocks
// ---------------------------------------------------------------------------
const XTAI: ExchangeStock[] = [
  { ticker: "2330", name: "TSMC", sector: "Technology", mcap: "NT$20T", slug: "tsmc" },
  { ticker: "2317", name: "Hon Hai Precision (Foxconn)", sector: "Technology", mcap: "NT$1.8T", slug: "hon-hai-foxconn" },
  { ticker: "2454", name: "MediaTek Inc.", sector: "Technology", mcap: "NT$1.6T", slug: "mediatek" },
  { ticker: "2308", name: "Delta Electronics", sector: "Technology", mcap: "NT$1.0T", slug: "delta-electronics" },
  { ticker: "2882", name: "Cathay Financial Holdings", sector: "Financials", mcap: "NT$700B", slug: "cathay-financial" },
  { ticker: "2881", name: "Fubon Financial Holdings", sector: "Financials", mcap: "NT$650B", slug: "fubon-financial" },
  { ticker: "2891", name: "CTBC Financial Holding", sector: "Financials", mcap: "NT$550B", slug: "ctbc-financial" },
  { ticker: "2412", name: "Chunghwa Telecom", sector: "Communication Services", mcap: "NT$800B", slug: "chunghwa-telecom" },
  { ticker: "1301", name: "Formosa Plastics", sector: "Materials", mcap: "NT$500B", slug: "formosa-plastics" },
  { ticker: "1303", name: "Nan Ya Plastics", sector: "Materials", mcap: "NT$350B", slug: "nan-ya-plastics" },
];

// ---------------------------------------------------------------------------
// SGX (XSES) - 10 stocks
// ---------------------------------------------------------------------------
const XSES: ExchangeStock[] = [
  { ticker: "D05", name: "DBS Group Holdings", sector: "Financials", mcap: "S$100B", slug: "dbs-group" },
  { ticker: "O39", name: "OCBC Bank", sector: "Financials", mcap: "S$65B", slug: "ocbc-bank" },
  { ticker: "U11", name: "United Overseas Bank", sector: "Financials", mcap: "S$55B", slug: "uob" },
  { ticker: "Z74", name: "Singtel", sector: "Communication Services", mcap: "S$42B", slug: "singtel" },
  { ticker: "F34", name: "Wilmar International", sector: "Consumer Staples", mcap: "S$22B", slug: "wilmar-international" },
  { ticker: "9CI", name: "CapitaLand Investment", sector: "Real Estate", mcap: "S$18B", slug: "capitaland-investment" },
  { ticker: "BN4", name: "Keppel Corp.", sector: "Industrials", mcap: "S$14B", slug: "keppel-corp" },
  { ticker: "C6L", name: "Singapore Airlines", sector: "Industrials", mcap: "S$18B", slug: "singapore-airlines" },
  { ticker: "J36", name: "Jardine Matheson", sector: "Industrials", mcap: "S$30B", slug: "jardine-matheson" },
  { ticker: "M44U", name: "Mapletree Logistics Trust", sector: "Real Estate", mcap: "S$8B", slug: "mapletree-logistics" },
];

// ---------------------------------------------------------------------------
// JSE (XJSE) - 10 stocks
// ---------------------------------------------------------------------------
const XJSE: ExchangeStock[] = [
  { ticker: "NPN", name: "Naspers Ltd.", sector: "Communication Services", mcap: "R400B", slug: "naspers" },
  { ticker: "AGL", name: "Anglo American plc", sector: "Materials", mcap: "R350B", slug: "anglo-american-jse" },
  { ticker: "FSR", name: "FirstRand Ltd.", sector: "Financials", mcap: "R380B", slug: "firstrand" },
  { ticker: "SBK", name: "Standard Bank Group", sector: "Financials", mcap: "R350B", slug: "standard-bank" },
  { ticker: "CPI", name: "Capitec Bank", sector: "Financials", mcap: "R250B", slug: "capitec-bank" },
  { ticker: "ABG", name: "Absa Group", sector: "Financials", mcap: "R140B", slug: "absa-group" },
  { ticker: "CFR", name: "Richemont", sector: "Consumer Discretionary", mcap: "R600B", slug: "richemont-jse" },
  { ticker: "GFI", name: "Gold Fields", sector: "Materials", mcap: "R150B", slug: "gold-fields" },
  { ticker: "SOL", name: "Sasol Ltd.", sector: "Energy", mcap: "R100B", slug: "sasol" },
  { ticker: "SHP", name: "Shoprite Holdings", sector: "Consumer Staples", mcap: "R160B", slug: "shoprite" },
];

// ---------------------------------------------------------------------------
// BSE India (XBOM) - 10 stocks
// ---------------------------------------------------------------------------
const XBOM: ExchangeStock[] = [
  { ticker: "500325", name: "Reliance Industries", sector: "Energy", mcap: "\u20B918L Cr", slug: "reliance-industries-bse" },
  { ticker: "532540", name: "Tata Consultancy Services", sector: "Technology", mcap: "\u20B914L Cr", slug: "tcs-bse" },
  { ticker: "500180", name: "HDFC Bank", sector: "Financials", mcap: "\u20B912L Cr", slug: "hdfc-bank-bse" },
  { ticker: "500209", name: "Infosys", sector: "Technology", mcap: "\u20B97L Cr", slug: "infosys-bse" },
  { ticker: "532174", name: "ICICI Bank", sector: "Financials", mcap: "\u20B98L Cr", slug: "icici-bank-bse" },
  { ticker: "532454", name: "Bharti Airtel", sector: "Communication Services", mcap: "\u20B97.5L Cr", slug: "bharti-airtel-bse" },
  { ticker: "500875", name: "ITC Ltd.", sector: "Consumer Staples", mcap: "\u20B95.5L Cr", slug: "itc-bse" },
  { ticker: "500112", name: "State Bank of India", sector: "Financials", mcap: "\u20B96L Cr", slug: "sbi-bse" },
  { ticker: "500696", name: "Hindustan Unilever", sector: "Consumer Staples", mcap: "\u20B95.5L Cr", slug: "hul-bse" },
  { ticker: "500034", name: "Bajaj Finance", sector: "Financials", mcap: "\u20B94.5L Cr", slug: "bajaj-finance-bse" },
];

// ---------------------------------------------------------------------------
// NSE India (XNSE) - 10 stocks (dual-listed with BSE)
// ---------------------------------------------------------------------------
const XNSE: ExchangeStock[] = [
  { ticker: "RELIANCE", name: "Reliance Industries", sector: "Energy", mcap: "\u20B918L Cr", slug: "reliance-industries" },
  { ticker: "TCS", name: "Tata Consultancy Services", sector: "Technology", mcap: "\u20B914L Cr", slug: "tcs" },
  { ticker: "HDFCBANK", name: "HDFC Bank", sector: "Financials", mcap: "\u20B912L Cr", slug: "hdfc-bank" },
  { ticker: "INFY", name: "Infosys", sector: "Technology", mcap: "\u20B97L Cr", slug: "infosys" },
  { ticker: "ICICIBANK", name: "ICICI Bank", sector: "Financials", mcap: "\u20B98L Cr", slug: "icici-bank" },
  { ticker: "BHARTIARTL", name: "Bharti Airtel", sector: "Communication Services", mcap: "\u20B97.5L Cr", slug: "bharti-airtel" },
  { ticker: "ITC", name: "ITC Ltd.", sector: "Consumer Staples", mcap: "\u20B95.5L Cr", slug: "itc-ltd" },
  { ticker: "SBIN", name: "State Bank of India", sector: "Financials", mcap: "\u20B96L Cr", slug: "sbi" },
  { ticker: "HINDUNILVR", name: "Hindustan Unilever", sector: "Consumer Staples", mcap: "\u20B95.5L Cr", slug: "hindustan-unilever" },
  { ticker: "BAJFINANCE", name: "Bajaj Finance", sector: "Financials", mcap: "\u20B94.5L Cr", slug: "bajaj-finance" },
];

// ---------------------------------------------------------------------------
// TSX (XTSE) - 10 stocks
// ---------------------------------------------------------------------------
const XTSE: ExchangeStock[] = [
  { ticker: "RY", name: "Royal Bank of Canada", sector: "Financials", mcap: "C$210B", slug: "royal-bank-canada" },
  { ticker: "TD", name: "Toronto-Dominion Bank", sector: "Financials", mcap: "C$155B", slug: "td-bank" },
  { ticker: "SHOP", name: "Shopify Inc.", sector: "Technology", mcap: "C$130B", slug: "shopify" },
  { ticker: "CNR", name: "Canadian National Railway", sector: "Industrials", mcap: "C$100B", slug: "canadian-national-railway" },
  { ticker: "ENB", name: "Enbridge Inc.", sector: "Energy", mcap: "C$95B", slug: "enbridge" },
  { ticker: "BN", name: "Brookfield Corp.", sector: "Financials", mcap: "C$90B", slug: "brookfield-corp" },
  { ticker: "BCE", name: "BCE Inc.", sector: "Communication Services", mcap: "C$40B", slug: "bce-inc" },
  { ticker: "ABX", name: "Barrick Gold", sector: "Materials", mcap: "C$40B", slug: "barrick-gold" },
  { ticker: "MFC", name: "Manulife Financial", sector: "Financials", mcap: "C$65B", slug: "manulife-financial" },
  { ticker: "SU", name: "Suncor Energy", sector: "Energy", mcap: "C$65B", slug: "suncor-energy" },
  { ticker: "CP", name: "Canadian Pacific Kansas City", sector: "Industrials", mcap: "C$95B", slug: "canadian-pacific-kansas-city" },
  { ticker: "NTR", name: "Nutrien Ltd.", sector: "Materials", mcap: "C$45B", slug: "nutrien" },
  { ticker: "CSU", name: "Constellation Software", sector: "Technology", mcap: "C$85B", slug: "constellation-software" },
  { ticker: "CNQ", name: "Canadian Natural Resources", sector: "Energy", mcap: "C$85B", slug: "canadian-natural-resources" },
  { ticker: "TRP", name: "TC Energy Corp.", sector: "Energy", mcap: "C$60B", slug: "tc-energy" },
  { ticker: "BMO", name: "Bank of Montreal", sector: "Financials", mcap: "C$90B", slug: "bank-of-montreal" },
  { ticker: "BNS", name: "Bank of Nova Scotia", sector: "Financials", mcap: "C$75B", slug: "bank-of-nova-scotia" },
  { ticker: "CM", name: "CIBC", sector: "Financials", mcap: "C$55B", slug: "cibc" },
  { ticker: "FTS", name: "Fortis Inc.", sector: "Utilities", mcap: "C$30B", slug: "fortis-inc" },
  { ticker: "GIB.A", name: "CGI Inc.", sector: "Technology", mcap: "C$30B", slug: "cgi-inc" },
  { ticker: "FFH", name: "Fairfax Financial Holdings", sector: "Financials", mcap: "C$40B", slug: "fairfax-financial" },
  { ticker: "IFC", name: "Intact Financial Corp.", sector: "Financials", mcap: "C$45B", slug: "intact-financial" },
  { ticker: "L", name: "Loblaw Companies", sector: "Consumer Staples", mcap: "C$40B", slug: "loblaw-companies" },
  { ticker: "MG", name: "Magna International", sector: "Consumer Discretionary", mcap: "C$18B", slug: "magna-international" },
  { ticker: "QSR", name: "Restaurant Brands International", sector: "Consumer Discretionary", mcap: "C$45B", slug: "restaurant-brands-intl" },
  { ticker: "RCI.B", name: "Rogers Communications", sector: "Communication Services", mcap: "C$25B", slug: "rogers-communications" },
  { ticker: "SAP.TO", name: "Saputo Inc.", sector: "Consumer Staples", mcap: "C$12B", slug: "saputo" },
  { ticker: "T", name: "TELUS Corp.", sector: "Communication Services", mcap: "C$30B", slug: "telus-corp" },
  { ticker: "WCN", name: "Waste Connections", sector: "Industrials", mcap: "C$55B", slug: "waste-connections" },
  { ticker: "WSP", name: "WSP Global", sector: "Industrials", mcap: "C$30B", slug: "wsp-global" },
];

// ---------------------------------------------------------------------------
// BMV Mexico (XMEX) - 5 stocks
// ---------------------------------------------------------------------------
const XMEX: ExchangeStock[] = [
  { ticker: "AMXB", name: "Am\u00E9rica M\u00F3vil", sector: "Communication Services", mcap: "MXN 850B", slug: "america-movil" },
  { ticker: "WALMEX", name: "Walmart de M\u00E9xico", sector: "Consumer Staples", mcap: "MXN 900B", slug: "walmart-mexico" },
  { ticker: "FEMSAUBD", name: "FEMSA", sector: "Consumer Staples", mcap: "MXN 500B", slug: "femsa" },
  { ticker: "GFNORTEO", name: "Grupo Financiero Banorte", sector: "Financials", mcap: "MXN 450B", slug: "banorte" },
  { ticker: "CEMEXCPO", name: "CEMEX", sector: "Materials", mcap: "MXN 180B", slug: "cemex" },
  { ticker: "GMEXICOB", name: "Grupo M\u00E9xico", sector: "Materials", mcap: "MXN 600B", slug: "grupo-mexico" },
  { ticker: "BIMBOA", name: "Grupo Bimbo", sector: "Consumer Staples", mcap: "MXN 280B", slug: "grupo-bimbo" },
  { ticker: "TLEVISACPO", name: "Televisa", sector: "Communication Services", mcap: "MXN 80B", slug: "televisa" },
  { ticker: "ELEKTRA", name: "Grupo Elektra", sector: "Consumer Discretionary", mcap: "MXN 200B", slug: "grupo-elektra" },
  { ticker: "GCARSOA1", name: "Grupo Carso", sector: "Industrials", mcap: "MXN 150B", slug: "grupo-carso" },
];

// ---------------------------------------------------------------------------
// Buenos Aires (XBUE) - 10 stocks
// ---------------------------------------------------------------------------
const XBUE: ExchangeStock[] = [
  { ticker: "GGAL", name: "Grupo Financiero Galicia", sector: "Financials", mcap: "ARS 3T", slug: "grupo-galicia" },
  { ticker: "YPF", name: "YPF SA", sector: "Energy", mcap: "ARS 5T", slug: "ypf" },
  { ticker: "BMA", name: "Banco Macro", sector: "Financials", mcap: "ARS 2T", slug: "banco-macro" },
  { ticker: "PAM", name: "Pampa Energ\u00EDa", sector: "Utilities", mcap: "ARS 2.5T", slug: "pampa-energia" },
  { ticker: "CEPU", name: "Central Puerto", sector: "Utilities", mcap: "ARS 1T", slug: "central-puerto" },
  { ticker: "TXAR", name: "Ternium Argentina", sector: "Materials", mcap: "ARS 1.5T", slug: "ternium-argentina" },
  { ticker: "SUPV", name: "Grupo Supervielle", sector: "Financials", mcap: "ARS 800B", slug: "grupo-supervielle" },
  { ticker: "TGSU2", name: "Transportadora de Gas del Sur", sector: "Utilities", mcap: "ARS 1.2T", slug: "tgs" },
  { ticker: "VALO", name: "Grupo Financiero Valores", sector: "Financials", mcap: "ARS 500B", slug: "grupo-valores" },
  { ticker: "LOMA", name: "Loma Negra", sector: "Materials", mcap: "ARS 700B", slug: "loma-negra" },
];

// ---------------------------------------------------------------------------
// Santiago (XSGO) - 5 stocks
// ---------------------------------------------------------------------------
const XSGO: ExchangeStock[] = [
  { ticker: "SQM-B", name: "SQM", sector: "Materials", mcap: "CLP 8T", slug: "sqm" },
  { ticker: "COPEC", name: "Empresas Copec", sector: "Energy", mcap: "CLP 5T", slug: "empresas-copec" },
  { ticker: "FALABELLA", name: "Falabella", sector: "Consumer Discretionary", mcap: "CLP 4T", slug: "falabella" },
  { ticker: "BSANTANDER", name: "Banco Santander Chile", sector: "Financials", mcap: "CLP 6T", slug: "santander-chile" },
  { ticker: "CENCOSUD", name: "Cencosud", sector: "Consumer Staples", mcap: "CLP 5T", slug: "cencosud" },
];

// ---------------------------------------------------------------------------
// SIX Swiss (XSWX) - 15 stocks
// ---------------------------------------------------------------------------
const XSWX: ExchangeStock[] = [
  { ticker: "NESN", name: "Nestl\u00E9 SA", sector: "Consumer Staples", mcap: "CHF 260B", slug: "nestle" },
  { ticker: "ROG", name: "Roche Holding", sector: "Healthcare", mcap: "CHF 210B", slug: "roche-holding" },
  { ticker: "NOVN", name: "Novartis AG", sector: "Healthcare", mcap: "CHF 220B", slug: "novartis" },
  { ticker: "UBSG", name: "UBS Group", sector: "Financials", mcap: "CHF 95B", slug: "ubs-group" },
  { ticker: "ZURN", name: "Zurich Insurance Group", sector: "Financials", mcap: "CHF 75B", slug: "zurich-insurance" },
  { ticker: "ABBN", name: "ABB Ltd", sector: "Industrials", mcap: "CHF 70B", slug: "abb-ltd" },
  { ticker: "SREN", name: "Swiss Re", sector: "Financials", mcap: "CHF 35B", slug: "swiss-re" },
  { ticker: "GIVN", name: "Givaudan", sector: "Materials", mcap: "CHF 42B", slug: "givaudan" },
  { ticker: "SIKA", name: "Sika AG", sector: "Materials", mcap: "CHF 44B", slug: "sika" },
  { ticker: "GEBN", name: "Geberit AG", sector: "Industrials", mcap: "CHF 18B", slug: "geberit" },
  { ticker: "LONN", name: "Lonza Group", sector: "Healthcare", mcap: "CHF 45B", slug: "lonza" },
  { ticker: "BALN", name: "Bal\u00F4ise Holding", sector: "Financials", mcap: "CHF 7B", slug: "baloise" },
  { ticker: "SCMN", name: "Swisscom AG", sector: "Communication Services", mcap: "CHF 30B", slug: "swisscom" },
  { ticker: "PGHN", name: "Partners Group", sector: "Financials", mcap: "CHF 30B", slug: "partners-group" },
  { ticker: "TEMN", name: "Temenos AG", sector: "Technology", mcap: "CHF 8B", slug: "temenos" },
];

// ---------------------------------------------------------------------------
// Borsa Italiana (XMIL) - 15 stocks
// ---------------------------------------------------------------------------
const XMIL: ExchangeStock[] = [
  { ticker: "ENEL", name: "Enel SpA", sector: "Utilities", mcap: "\u20AC65B", slug: "enel" },
  { ticker: "ENI", name: "Eni SpA", sector: "Energy", mcap: "\u20AC45B", slug: "eni" },
  { ticker: "ISP", name: "Intesa Sanpaolo", sector: "Financials", mcap: "\u20AC60B", slug: "intesa-sanpaolo" },
  { ticker: "UCG", name: "UniCredit", sector: "Financials", mcap: "\u20AC55B", slug: "unicredit" },
  { ticker: "RACE", name: "Ferrari NV", sector: "Consumer Discretionary", mcap: "\u20AC75B", slug: "ferrari" },
  { ticker: "STM", name: "STMicroelectronics", sector: "Technology", mcap: "\u20AC35B", slug: "stmicroelectronics-mil" },
  { ticker: "G", name: "Assicurazioni Generali", sector: "Financials", mcap: "\u20AC35B", slug: "generali" },
  { ticker: "CNHI", name: "CNH Industrial", sector: "Industrials", mcap: "\u20AC16B", slug: "cnh-industrial" },
  { ticker: "SRG", name: "Snam SpA", sector: "Utilities", mcap: "\u20AC16B", slug: "snam" },
  { ticker: "TEN", name: "Tenaris SA", sector: "Energy", mcap: "\u20AC15B", slug: "tenaris" },
  { ticker: "BAMI", name: "Banco BPM", sector: "Financials", mcap: "\u20AC10B", slug: "banco-bpm" },
  { ticker: "LDO", name: "Leonardo SpA", sector: "Industrials", mcap: "\u20AC14B", slug: "leonardo" },
  { ticker: "REC", name: "Recordati SpA", sector: "Healthcare", mcap: "\u20AC10B", slug: "recordati" },
  { ticker: "UNI", name: "Unipol Gruppo", sector: "Financials", mcap: "\u20AC8B", slug: "unipol" },
  { ticker: "PST", name: "Poste Italiane", sector: "Financials", mcap: "\u20AC14B", slug: "poste-italiane" },
];

// ---------------------------------------------------------------------------
// Madrid BME (XMAD) - 15 stocks
// ---------------------------------------------------------------------------
const XMAD: ExchangeStock[] = [
  { ticker: "ITX", name: "Inditex", sector: "Consumer Discretionary", mcap: "\u20AC130B", slug: "inditex" },
  { ticker: "SAN", name: "Banco Santander", sector: "Financials", mcap: "\u20AC75B", slug: "banco-santander" },
  { ticker: "IBE", name: "Iberdrola", sector: "Utilities", mcap: "\u20AC80B", slug: "iberdrola" },
  { ticker: "BBVA", name: "BBVA", sector: "Financials", mcap: "\u20AC55B", slug: "bbva" },
  { ticker: "TEF", name: "Telef\u00F3nica", sector: "Communication Services", mcap: "\u20AC25B", slug: "telefonica" },
  { ticker: "AMS", name: "Amadeus IT Group", sector: "Technology", mcap: "\u20AC32B", slug: "amadeus-it" },
  { ticker: "FER", name: "Ferrovial", sector: "Industrials", mcap: "\u20AC28B", slug: "ferrovial" },
  { ticker: "REP", name: "Repsol", sector: "Energy", mcap: "\u20AC22B", slug: "repsol" },
  { ticker: "GRF", name: "Grifols", sector: "Healthcare", mcap: "\u20AC7B", slug: "grifols" },
  { ticker: "ACS", name: "ACS Group", sector: "Industrials", mcap: "\u20AC10B", slug: "acs-group" },
  { ticker: "CLNX", name: "Cellnex Telecom", sector: "Communication Services", mcap: "\u20AC25B", slug: "cellnex-telecom" },
  { ticker: "MAP", name: "MAPFRE", sector: "Financials", mcap: "\u20AC8B", slug: "mapfre" },
  { ticker: "AENA", name: "Aena SME", sector: "Industrials", mcap: "\u20AC28B", slug: "aena" },
  { ticker: "CIE", name: "CIE Automotive", sector: "Consumer Discretionary", mcap: "\u20AC3B", slug: "cie-automotive" },
  { ticker: "CABK", name: "CaixaBank", sector: "Financials", mcap: "\u20AC38B", slug: "caixabank" },
];

// ---------------------------------------------------------------------------
// Nasdaq Stockholm (XSTO) - 15 stocks
// ---------------------------------------------------------------------------
const XSTO: ExchangeStock[] = [
  { ticker: "ATCO-A", name: "Atlas Copco", sector: "Industrials", mcap: "SEK 700B", slug: "atlas-copco" },
  { ticker: "VOLV-B", name: "Volvo Group", sector: "Industrials", mcap: "SEK 550B", slug: "volvo-group" },
  { ticker: "INVE-B", name: "Investor AB", sector: "Financials", mcap: "SEK 650B", slug: "investor-ab" },
  { ticker: "ERIC-B", name: "Ericsson", sector: "Technology", mcap: "SEK 250B", slug: "ericsson" },
  { ticker: "SEB-A", name: "SEB Group", sector: "Financials", mcap: "SEK 300B", slug: "seb-group" },
  { ticker: "SHB-A", name: "Svenska Handelsbanken", sector: "Financials", mcap: "SEK 220B", slug: "handelsbanken" },
  { ticker: "SAND", name: "Sandvik AB", sector: "Industrials", mcap: "SEK 280B", slug: "sandvik" },
  { ticker: "ESSITY-B", name: "Essity AB", sector: "Consumer Staples", mcap: "SEK 180B", slug: "essity" },
  { ticker: "HEXA-B", name: "Hexagon AB", sector: "Technology", mcap: "SEK 300B", slug: "hexagon" },
  { ticker: "ALFA", name: "Alfa Laval", sector: "Industrials", mcap: "SEK 190B", slug: "alfa-laval" },
  { ticker: "SWED-A", name: "Swedbank", sector: "Financials", mcap: "SEK 230B", slug: "swedbank" },
  { ticker: "SKA-B", name: "Skanska AB", sector: "Industrials", mcap: "SEK 100B", slug: "skanska" },
  { ticker: "TELIA", name: "Telia Company", sector: "Communication Services", mcap: "SEK 140B", slug: "telia-company" },
  { ticker: "EQT", name: "EQT AB", sector: "Financials", mcap: "SEK 200B", slug: "eqt" },
  { ticker: "ABB-SE", name: "ABB Ltd (Stockholm)", sector: "Industrials", mcap: "SEK 750B", slug: "abb-stockholm" },
];

// ---------------------------------------------------------------------------
// Oslo Bors (XOSL) - 10 stocks
// ---------------------------------------------------------------------------
const XOSL: ExchangeStock[] = [
  { ticker: "EQNR", name: "Equinor ASA", sector: "Energy", mcap: "NOK 700B", slug: "equinor" },
  { ticker: "DNB", name: "DNB Bank ASA", sector: "Financials", mcap: "NOK 350B", slug: "dnb-bank" },
  { ticker: "TEL", name: "Telenor ASA", sector: "Communication Services", mcap: "NOK 200B", slug: "telenor" },
  { ticker: "MOWI", name: "Mowi ASA", sector: "Consumer Staples", mcap: "NOK 120B", slug: "mowi" },
  { ticker: "ORK", name: "Orkla ASA", sector: "Consumer Staples", mcap: "NOK 80B", slug: "orkla" },
  { ticker: "AKRBP", name: "Aker BP", sector: "Energy", mcap: "NOK 130B", slug: "aker-bp" },
  { ticker: "YAR", name: "Yara International", sector: "Materials", mcap: "NOK 85B", slug: "yara-international" },
  { ticker: "SALM", name: "SalMar ASA", sector: "Consumer Staples", mcap: "NOK 65B", slug: "salmar" },
  { ticker: "NHY", name: "Norsk Hydro", sector: "Materials", mcap: "NOK 80B", slug: "norsk-hydro" },
  { ticker: "KOG", name: "Kongsberg Gruppen", sector: "Industrials", mcap: "NOK 100B", slug: "kongsberg-gruppen" },
];

// ---------------------------------------------------------------------------
// Warsaw (XWAR) - 10 stocks
// ---------------------------------------------------------------------------
const XWAR: ExchangeStock[] = [
  { ticker: "PKO", name: "PKO Bank Polski", sector: "Financials", mcap: "PLN 70B", slug: "pko-bank-polski" },
  { ticker: "PKN", name: "PKN Orlen", sector: "Energy", mcap: "PLN 50B", slug: "pkn-orlen" },
  { ticker: "PEO", name: "Bank Pekao", sector: "Financials", mcap: "PLN 40B", slug: "bank-pekao" },
  { ticker: "PZU", name: "PZU SA", sector: "Financials", mcap: "PLN 35B", slug: "pzu" },
  { ticker: "KGH", name: "KGHM Polska Mied\u017A", sector: "Materials", mcap: "PLN 25B", slug: "kghm" },
  { ticker: "DNP", name: "Dino Polska", sector: "Consumer Staples", mcap: "PLN 35B", slug: "dino-polska" },
  { ticker: "CCC", name: "CCC SA", sector: "Consumer Discretionary", mcap: "PLN 10B", slug: "ccc-sa" },
  { ticker: "PGE", name: "PGE Polska Grupa Energetyczna", sector: "Utilities", mcap: "PLN 20B", slug: "pge" },
  { ticker: "ALR", name: "Alior Bank", sector: "Financials", mcap: "PLN 10B", slug: "alior-bank" },
  { ticker: "CDR", name: "CD Projekt", sector: "Communication Services", mcap: "PLN 25B", slug: "cd-projekt" },
];

// ---------------------------------------------------------------------------
// Borsa Istanbul (XIST) - 10 stocks
// ---------------------------------------------------------------------------
const XIST: ExchangeStock[] = [
  { ticker: "THYAO", name: "Turkish Airlines", sector: "Industrials", mcap: "TRY 250B", slug: "turkish-airlines" },
  { ticker: "GARAN", name: "Garanti BBVA", sector: "Financials", mcap: "TRY 200B", slug: "garanti-bbva" },
  { ticker: "AKBNK", name: "Akbank", sector: "Financials", mcap: "TRY 180B", slug: "akbank" },
  { ticker: "EREGL", name: "Erdemir", sector: "Materials", mcap: "TRY 100B", slug: "erdemir" },
  { ticker: "BIMAS", name: "BIM Birle\u015Fik Ma\u011Fazalar", sector: "Consumer Staples", mcap: "TRY 150B", slug: "bim-magazalar" },
  { ticker: "TUPRS", name: "T\u00FCpra\u015F", sector: "Energy", mcap: "TRY 180B", slug: "tupras" },
  { ticker: "SISE", name: "T\u00FCrkiye \u015Ei\u015Fe ve Cam", sector: "Materials", mcap: "TRY 90B", slug: "sisecam" },
  { ticker: "ASELS", name: "Aselsan", sector: "Industrials", mcap: "TRY 150B", slug: "aselsan" },
  { ticker: "FROTO", name: "Ford Otosan", sector: "Consumer Discretionary", mcap: "TRY 160B", slug: "ford-otosan" },
  { ticker: "KCHOL", name: "Ko\u00E7 Holding", sector: "Industrials", mcap: "TRY 200B", slug: "koc-holding" },
];

// ---------------------------------------------------------------------------
// Shenzhen (XSHE) - 5 stocks
// ---------------------------------------------------------------------------
const XSHE: ExchangeStock[] = [
  { ticker: "000858", name: "Wuliangye Yibin", sector: "Consumer Staples", mcap: "\u00A5500B", slug: "wuliangye" },
  { ticker: "000333", name: "Midea Group", sector: "Consumer Discretionary", mcap: "\u00A5450B", slug: "midea-group" },
  { ticker: "002594", name: "BYD Co.", sector: "Consumer Discretionary", mcap: "\u00A5700B", slug: "byd" },
  { ticker: "000002", name: "China Vanke", sector: "Real Estate", mcap: "\u00A5100B", slug: "china-vanke" },
  { ticker: "000001", name: "Ping An Bank", sector: "Financials", mcap: "\u00A5200B", slug: "ping-an-bank" },
  { ticker: "000651", name: "Gree Electric Appliances", sector: "Consumer Discretionary", mcap: "\u00A5200B", slug: "gree-electric" },
  { ticker: "000568", name: "Luzhou Laojiao", sector: "Consumer Staples", mcap: "\u00A5300B", slug: "luzhou-laojiao" },
  { ticker: "002415", name: "Hangzhou Hikvision", sector: "Technology", mcap: "\u00A5350B", slug: "hikvision" },
  { ticker: "300750", name: "CATL", sector: "Industrials", mcap: "\u00A5900B", slug: "catl" },
  { ticker: "002352", name: "S.F. Holding", sector: "Industrials", mcap: "\u00A5200B", slug: "sf-holding" },
  { ticker: "000725", name: "BOE Technology", sector: "Technology", mcap: "\u00A5150B", slug: "boe-technology" },
  { ticker: "002714", name: "Muyuan Foods", sector: "Consumer Staples", mcap: "\u00A5200B", slug: "muyuan-foods" },
  { ticker: "300059", name: "East Money Information", sector: "Financials", mcap: "\u00A5180B", slug: "east-money" },
  { ticker: "000063", name: "ZTE Corp.", sector: "Technology", mcap: "\u00A5130B", slug: "zte-corp" },
  { ticker: "000538", name: "Yunnan Baiyao Group", sector: "Healthcare", mcap: "\u00A580B", slug: "yunnan-baiyao" },
];

// ---------------------------------------------------------------------------
// KOSDAQ (XKOS) - 10 stocks
// ---------------------------------------------------------------------------
const XKOS: ExchangeStock[] = [
  { ticker: "247540", name: "Ecopro BM", sector: "Materials", mcap: "\u20A915T", slug: "ecopro-bm" },
  { ticker: "091990", name: "Celltrion Healthcare", sector: "Healthcare", mcap: "\u20A97T", slug: "celltrion-healthcare" },
  { ticker: "263750", name: "Pearl Abyss", sector: "Communication Services", mcap: "\u20A93T", slug: "pearl-abyss" },
  { ticker: "086520", name: "Ecopro", sector: "Materials", mcap: "\u20A912T", slug: "ecopro" },
  { ticker: "196170", name: "Alteogen", sector: "Healthcare", mcap: "\u20A96T", slug: "alteogen" },
  { ticker: "328130", name: "LG Innotek", sector: "Technology", mcap: "\u20A94T", slug: "lg-innotek-kq" },
  { ticker: "293490", name: "Kakao Games", sector: "Communication Services", mcap: "\u20A92T", slug: "kakao-games" },
  { ticker: "035720", name: "Kakao Corp", sector: "Communication Services", mcap: "\u20A910T", slug: "kakao-corp-kq" },
  { ticker: "112040", name: "Wemade Co.", sector: "Communication Services", mcap: "\u20A91.5T", slug: "wemade" },
  { ticker: "357780", name: "Solus Advanced Materials", sector: "Materials", mcap: "\u20A93T", slug: "solus-advanced" },
];

// ---------------------------------------------------------------------------
// TPEx Taiwan (XTPX) - 5 stocks
// ---------------------------------------------------------------------------
const XTPX: ExchangeStock[] = [
  { ticker: "6488", name: "Global Wafers", sector: "Technology", mcap: "NT$200B", slug: "global-wafers" },
  { ticker: "5274", name: "Aspeed Technology", sector: "Technology", mcap: "NT$120B", slug: "aspeed-technology" },
  { ticker: "6547", name: "Medigen Vaccine", sector: "Healthcare", mcap: "NT$40B", slug: "medigen-vaccine" },
  { ticker: "3105", name: "Win Semiconductors", sector: "Technology", mcap: "NT$80B", slug: "win-semiconductors" },
  { ticker: "8069", name: "E Ink Holdings", sector: "Technology", mcap: "NT$110B", slug: "e-ink-holdings" },
];

// ---------------------------------------------------------------------------
// Bursa Malaysia (XKLS) - 5 stocks
// ---------------------------------------------------------------------------
const XKLS: ExchangeStock[] = [
  { ticker: "1155", name: "Maybank", sector: "Financials", mcap: "MYR 120B", slug: "maybank" },
  { ticker: "1295", name: "Public Bank", sector: "Financials", mcap: "MYR 90B", slug: "public-bank-my" },
  { ticker: "6888", name: "CIMB Group", sector: "Financials", mcap: "MYR 70B", slug: "cimb-group" },
  { ticker: "4863", name: "Telekom Malaysia", sector: "Communication Services", mcap: "MYR 25B", slug: "telekom-malaysia" },
  { ticker: "5347", name: "Tenaga Nasional", sector: "Utilities", mcap: "MYR 80B", slug: "tenaga-nasional" },
];

// ---------------------------------------------------------------------------
// SET Thailand (XBKK) - 5 stocks
// ---------------------------------------------------------------------------
const XBKK: ExchangeStock[] = [
  { ticker: "PTT", name: "PTT Public Co.", sector: "Energy", mcap: "THB 800B", slug: "ptt-pcl" },
  { ticker: "AOT", name: "Airports of Thailand", sector: "Industrials", mcap: "THB 700B", slug: "airports-of-thailand" },
  { ticker: "SCB", name: "SCB X Public Co.", sector: "Financials", mcap: "THB 400B", slug: "scbx" },
  { ticker: "GULF", name: "Gulf Energy Development", sector: "Utilities", mcap: "THB 350B", slug: "gulf-energy" },
  { ticker: "CPALL", name: "CP ALL Public Co.", sector: "Consumer Staples", mcap: "THB 500B", slug: "cp-all" },
];

// ---------------------------------------------------------------------------
// Indonesia IDX (XIDX) - 5 stocks
// ---------------------------------------------------------------------------
const XIDX: ExchangeStock[] = [
  { ticker: "BBCA", name: "Bank Central Asia", sector: "Financials", mcap: "IDR 1,100T", slug: "bank-central-asia" },
  { ticker: "BBRI", name: "Bank Rakyat Indonesia", sector: "Financials", mcap: "IDR 700T", slug: "bank-rakyat-indonesia" },
  { ticker: "TLKM", name: "Telkom Indonesia", sector: "Communication Services", mcap: "IDR 400T", slug: "telkom-indonesia" },
  { ticker: "BMRI", name: "Bank Mandiri", sector: "Financials", mcap: "IDR 500T", slug: "bank-mandiri" },
  { ticker: "ASII", name: "Astra International", sector: "Industrials", mcap: "IDR 250T", slug: "astra-international" },
];

// ---------------------------------------------------------------------------
// Egypt EGX (XCAI) - 5 stocks
// ---------------------------------------------------------------------------
const XCAI: ExchangeStock[] = [
  { ticker: "COMI", name: "Commercial International Bank", sector: "Financials", mcap: "EGP 200B", slug: "cib-egypt" },
  { ticker: "HRHO", name: "Hermes Holding (EFG Hermes)", sector: "Financials", mcap: "EGP 100B", slug: "efg-hermes" },
  { ticker: "EAST", name: "Eastern Company", sector: "Consumer Staples", mcap: "EGP 40B", slug: "eastern-company" },
  { ticker: "TMGH", name: "Talaat Moustafa Group", sector: "Real Estate", mcap: "EGP 90B", slug: "talaat-moustafa" },
  { ticker: "ABUK", name: "Abu Qir Fertilizers", sector: "Materials", mcap: "EGP 30B", slug: "abu-qir-fertilizers" },
];

// ---------------------------------------------------------------------------
// Nigeria NGX (XNSA) - 5 stocks
// ---------------------------------------------------------------------------
const XNSA: ExchangeStock[] = [
  { ticker: "DANGCEM", name: "Dangote Cement", sector: "Materials", mcap: "NGN 5T", slug: "dangote-cement" },
  { ticker: "AIRTELAFRI", name: "Airtel Africa", sector: "Communication Services", mcap: "NGN 4T", slug: "airtel-africa" },
  { ticker: "MTNN", name: "MTN Nigeria", sector: "Communication Services", mcap: "NGN 3.5T", slug: "mtn-nigeria" },
  { ticker: "GTCO", name: "Guaranty Trust Holding", sector: "Financials", mcap: "NGN 1T", slug: "gtco" },
  { ticker: "BUACEMENT", name: "BUA Cement", sector: "Materials", mcap: "NGN 3T", slug: "bua-cement" },
];

// ---------------------------------------------------------------------------
// NZX New Zealand (XNZE) - 5 stocks
// ---------------------------------------------------------------------------
const XNZE: ExchangeStock[] = [
  { ticker: "FPH", name: "Fisher & Paykel Healthcare", sector: "Healthcare", mcap: "NZ$18B", slug: "fisher-paykel-healthcare" },
  { ticker: "ATM", name: "a2 Milk Company", sector: "Consumer Staples", mcap: "NZ$7B", slug: "a2-milk" },
  { ticker: "SPK", name: "Spark New Zealand", sector: "Communication Services", mcap: "NZ$8B", slug: "spark-nz" },
  { ticker: "AIR", name: "Air New Zealand", sector: "Industrials", mcap: "NZ$3B", slug: "air-new-zealand" },
  { ticker: "MFT", name: "Mainfreight", sector: "Industrials", mcap: "NZ$6B", slug: "mainfreight" },
];

// ---------------------------------------------------------------------------
// AMEX (XASE) - 5 stocks
// ---------------------------------------------------------------------------
const XASE: ExchangeStock[] = [
  { ticker: "PHYS", name: "Sprott Physical Gold Trust", sector: "Materials", mcap: "$7B", slug: "sprott-physical-gold" },
  { ticker: "BTG", name: "B2Gold Corp.", sector: "Materials", mcap: "$5B", slug: "b2gold-corp" },
  { ticker: "IVN", name: "Ivanhoe Mines", sector: "Materials", mcap: "$8B", slug: "ivanhoe-mines" },
  { ticker: "PAAS", name: "Pan American Silver", sector: "Materials", mcap: "$8B", slug: "pan-american-silver" },
  { ticker: "IMPP", name: "Imperial Petroleum", sector: "Energy", mcap: "$200M", slug: "imperial-petroleum" },
];

// ---------------------------------------------------------------------------
// OTC Markets (OTCM) - 5 stocks
// ---------------------------------------------------------------------------
const OTCM: ExchangeStock[] = [
  { ticker: "NSRGY", name: "Nestle SA (ADR)", sector: "Consumer Staples", mcap: "$260B", slug: "nestle-otc" },
  { ticker: "RHHBY", name: "Roche Holding (ADR)", sector: "Healthcare", mcap: "$210B", slug: "roche-otc" },
  { ticker: "TOYOF", name: "Toyota Motor (OTC)", sector: "Consumer Discretionary", mcap: "¥40T", slug: "toyota-otc" },
  { ticker: "SSNLF", name: "Samsung Electronics (OTC)", sector: "Technology", mcap: "₩450T", slug: "samsung-otc" },
  { ticker: "TCEHY", name: "Tencent Holdings (ADR)", sector: "Communication Services", mcap: "HK$3.2T", slug: "tencent-otc" },
];

// ---------------------------------------------------------------------------
// TSX Venture (XTSX) - 5 stocks
// ---------------------------------------------------------------------------
const XTSX: ExchangeStock[] = [
  { ticker: "NXE", name: "NexGen Energy", sector: "Energy", mcap: "C$5B", slug: "nexgen-energy" },
  { ticker: "LAC", name: "Lithium Americas (Argentina)", sector: "Materials", mcap: "C$1B", slug: "lithium-americas" },
  { ticker: "WDO", name: "Wesdome Gold Mines", sector: "Materials", mcap: "C$2B", slug: "wesdome-gold" },
  { ticker: "MFGP", name: "MFG Blockchain", sector: "Technology", mcap: "C$50M", slug: "mfg-blockchain" },
  { ticker: "ADZN", name: "Adventus Mining", sector: "Materials", mcap: "C$200M", slug: "adventus-mining" },
];

// ---------------------------------------------------------------------------
// Frankfurt (XFRA) - 10 stocks
// ---------------------------------------------------------------------------
const XFRA: ExchangeStock[] = [
  { ticker: "DBK", name: "Deutsche Bank", sector: "Financials", mcap: "\u20AC25B", slug: "deutsche-bank-fra" },
  { ticker: "BAYN", name: "Bayer AG", sector: "Healthcare", mcap: "\u20AC30B", slug: "bayer-fra" },
  { ticker: "VOW", name: "Volkswagen AG", sector: "Consumer Discretionary", mcap: "\u20AC55B", slug: "volkswagen-fra" },
  { ticker: "DPW", name: "Deutsche Post DHL", sector: "Industrials", mcap: "\u20AC45B", slug: "deutsche-post-fra" },
  { ticker: "HEN", name: "Henkel AG", sector: "Consumer Staples", mcap: "\u20AC30B", slug: "henkel-fra" },
  { ticker: "LIN-FRA", name: "Linde plc (Frankfurt)", sector: "Materials", mcap: "\u20AC190B", slug: "linde-fra" },
  { ticker: "PUM", name: "Puma SE", sector: "Consumer Discretionary", mcap: "\u20AC7B", slug: "puma" },
  { ticker: "LEG", name: "LEG Immobilien", sector: "Real Estate", mcap: "\u20AC5B", slug: "leg-immobilien" },
  { ticker: "EVK", name: "Evonik Industries", sector: "Materials", mcap: "\u20AC10B", slug: "evonik" },
  { ticker: "DAI", name: "Daimler Truck Holding", sector: "Industrials", mcap: "\u20AC28B", slug: "daimler-truck" },
];

// ---------------------------------------------------------------------------
// Helsinki (XHEL) - 10 stocks
// ---------------------------------------------------------------------------
const XHEL: ExchangeStock[] = [
  { ticker: "NOKIA", name: "Nokia Oyj", sector: "Technology", mcap: "\u20AC20B", slug: "nokia-hel" },
  { ticker: "NDA-FI", name: "Nordea Bank", sector: "Financials", mcap: "\u20AC40B", slug: "nordea-hel" },
  { ticker: "SAMPO", name: "Sampo Oyj", sector: "Financials", mcap: "\u20AC22B", slug: "sampo-hel" },
  { ticker: "KNEBV", name: "KONE Oyj", sector: "Industrials", mcap: "\u20AC27B", slug: "kone-hel" },
  { ticker: "UPM", name: "UPM-Kymmene", sector: "Materials", mcap: "\u20AC18B", slug: "upm-hel" },
  { ticker: "FORTUM", name: "Fortum Oyj", sector: "Utilities", mcap: "\u20AC14B", slug: "fortum" },
  { ticker: "NESTE", name: "Neste Oyj", sector: "Energy", mcap: "\u20AC16B", slug: "neste" },
  { ticker: "WRT1V", name: "Wartsila Oyj", sector: "Industrials", mcap: "\u20AC10B", slug: "wartsila" },
  { ticker: "ELISA", name: "Elisa Oyj", sector: "Communication Services", mcap: "\u20AC8B", slug: "elisa" },
  { ticker: "ORNAV", name: "Orion Oyj", sector: "Healthcare", mcap: "\u20AC6B", slug: "orion-oyj" },
];

// ---------------------------------------------------------------------------
// Tel Aviv (XTAE) - 10 stocks
// ---------------------------------------------------------------------------
const XTAE: ExchangeStock[] = [
  { ticker: "TEVA", name: "Teva Pharmaceutical", sector: "Healthcare", mcap: "ILS 60B", slug: "teva-pharmaceutical" },
  { ticker: "CHKP", name: "Check Point Software", sector: "Technology", mcap: "ILS 75B", slug: "check-point-software" },
  { ticker: "NICE", name: "NICE Systems", sector: "Technology", mcap: "ILS 50B", slug: "nice-systems" },
  { ticker: "LUMI", name: "Bank Leumi", sector: "Financials", mcap: "ILS 55B", slug: "bank-leumi" },
  { ticker: "ESLT", name: "Elbit Systems", sector: "Industrials", mcap: "ILS 35B", slug: "elbit-systems" },
  { ticker: "ICL", name: "ICL Group", sector: "Materials", mcap: "ILS 30B", slug: "icl-group" },
  { ticker: "BEZQ", name: "Bezeq", sector: "Communication Services", mcap: "ILS 15B", slug: "bezeq" },
  { ticker: "HARL", name: "Bank Hapoalim", sector: "Financials", mcap: "ILS 60B", slug: "bank-hapoalim" },
  { ticker: "DSCT", name: "Israel Discount Bank", sector: "Financials", mcap: "ILS 25B", slug: "israel-discount-bank" },
  { ticker: "AZRG", name: "Azrieli Group", sector: "Real Estate", mcap: "ILS 28B", slug: "azrieli-group" },
];

// ---------------------------------------------------------------------------
// Qatar (XQAT) - 5 stocks
// ---------------------------------------------------------------------------
const XQAT: ExchangeStock[] = [
  { ticker: "QNBK", name: "Qatar National Bank", sector: "Financials", mcap: "QAR 160B", slug: "qatar-national-bank" },
  { ticker: "QIBK", name: "Qatar Islamic Bank", sector: "Financials", mcap: "QAR 40B", slug: "qatar-islamic-bank" },
  { ticker: "IQCD", name: "Industries Qatar", sector: "Industrials", mcap: "QAR 60B", slug: "industries-qatar" },
  { ticker: "MARK", name: "Masraf Al Rayan", sector: "Financials", mcap: "QAR 30B", slug: "masraf-al-rayan" },
  { ticker: "ORDS", name: "Ooredoo Qatar", sector: "Communication Services", mcap: "QAR 30B", slug: "ooredoo-qatar" },
];

// ---------------------------------------------------------------------------
// Dubai (XDFM) - 5 stocks
// ---------------------------------------------------------------------------
const XDFM: ExchangeStock[] = [
  { ticker: "ENBD", name: "Emirates NBD", sector: "Financials", mcap: "AED 110B", slug: "emirates-nbd" },
  { ticker: "EMAAR", name: "Emaar Properties", sector: "Real Estate", mcap: "AED 60B", slug: "emaar-properties" },
  { ticker: "DIB", name: "Dubai Islamic Bank", sector: "Financials", mcap: "AED 45B", slug: "dubai-islamic-bank" },
  { ticker: "DEWA", name: "DEWA", sector: "Utilities", mcap: "AED 90B", slug: "dewa-dubai" },
  { ticker: "EIT", name: "Emirates Integrated Telecom", sector: "Communication Services", mcap: "AED 50B", slug: "emirates-integrated" },
];

// ---------------------------------------------------------------------------
// Nairobi (XNAI) - 5 stocks
// ---------------------------------------------------------------------------
const XNAI: ExchangeStock[] = [
  { ticker: "SCOM", name: "Safaricom PLC", sector: "Communication Services", mcap: "KES 600B", slug: "safaricom-kenya" },
  { ticker: "EQTY", name: "Equity Group Holdings", sector: "Financials", mcap: "KES 200B", slug: "equity-group-kenya" },
  { ticker: "KCB", name: "KCB Group", sector: "Financials", mcap: "KES 120B", slug: "kcb-group" },
  { ticker: "EABL", name: "East African Breweries", sector: "Consumer Staples", mcap: "KES 100B", slug: "eabl-kenya" },
  { ticker: "BAMB", name: "Bamburi Cement", sector: "Materials", mcap: "KES 25B", slug: "bamburi-cement" },
];

// ---------------------------------------------------------------------------
// Copenhagen (Nasdaq Copenhagen uses XCSE MIC - same as Canadian Securities Exchange)
// We differentiate by data; this is the Danish exchange
// ---------------------------------------------------------------------------
const XCSE_DK: ExchangeStock[] = [
  { ticker: "NOVO-B", name: "Novo Nordisk", sector: "Healthcare", mcap: "DKK 3.5T", slug: "novo-nordisk-cse" },
  { ticker: "MAERSK-B", name: "A.P. Moller-Maersk", sector: "Industrials", mcap: "DKK 250B", slug: "ap-moller-maersk" },
  { ticker: "VWS", name: "Vestas Wind Systems", sector: "Industrials", mcap: "DKK 180B", slug: "vestas-wind" },
  { ticker: "CARL-B", name: "Carlsberg", sector: "Consumer Staples", mcap: "DKK 120B", slug: "carlsberg-cse" },
  { ticker: "PNDORA", name: "Pandora A/S", sector: "Consumer Discretionary", mcap: "DKK 100B", slug: "pandora-cse" },
  { ticker: "ORSTED", name: "\u00D8rsted A/S", sector: "Utilities", mcap: "DKK 180B", slug: "orsted" },
  { ticker: "DSV", name: "DSV A/S", sector: "Industrials", mcap: "DKK 350B", slug: "dsv" },
  { ticker: "COLO-B", name: "Coloplast", sector: "Healthcare", mcap: "DKK 160B", slug: "coloplast" },
  { ticker: "GN", name: "GN Store Nord", sector: "Healthcare", mcap: "DKK 25B", slug: "gn-store-nord" },
  { ticker: "DEMANT", name: "Demant A/S", sector: "Healthcare", mcap: "DKK 60B", slug: "demant" },
  { ticker: "FLS", name: "FLSmidth", sector: "Industrials", mcap: "DKK 25B", slug: "flsmidth" },
  { ticker: "ROCK-B", name: "Rockwool A/S", sector: "Materials", mcap: "DKK 50B", slug: "rockwool" },
  { ticker: "JYSK", name: "Jyske Bank", sector: "Financials", mcap: "DKK 30B", slug: "jyske-bank" },
  { ticker: "AMBU-B", name: "Ambu A/S", sector: "Healthcare", mcap: "DKK 20B", slug: "ambu" },
  { ticker: "TRYG", name: "Tryg A/S", sector: "Financials", mcap: "DKK 50B", slug: "tryg" },
];

// ---------------------------------------------------------------------------
// Moscow (XMOS) - 5 stocks
// ---------------------------------------------------------------------------
const XMOS: ExchangeStock[] = [
  { ticker: "GAZP", name: "Gazprom", sector: "Energy", mcap: "RUB 3.5T", slug: "gazprom" },
  { ticker: "SBER", name: "Sberbank", sector: "Financials", mcap: "RUB 6T", slug: "sberbank" },
  { ticker: "LKOH", name: "Lukoil", sector: "Energy", mcap: "RUB 4T", slug: "lukoil" },
  { ticker: "ROSN", name: "Rosneft", sector: "Energy", mcap: "RUB 5T", slug: "rosneft" },
  { ticker: "NVTK", name: "Novatek", sector: "Energy", mcap: "RUB 3T", slug: "novatek" },
];

// =============================================================================
// exchangeStocks - master object keyed by MIC code
// =============================================================================
export const exchangeStocks: Record<string, ExchangeStock[]> = {
  XNYS,
  XNAS,
  XLON,
  XJPX,
  XSHG,
  XHKG,
  XPAR,
  XAMS,
  XETR,
  BVMF,
  XSAU,
  XASX,
  XKRX,
  XTAI,
  XSES,
  XJSE,
  XBOM,
  XNSE,
  XTSE,
  XMEX,
  XBUE,
  XSGO,
  XSWX,
  XMIL,
  XMAD,
  XSTO,
  XOSL,
  XWAR,
  XIST,
  XSHE,
  XKOS,
  XTPX,
  XKLS,
  XBKK,
  XIDX,
  XCAI,
  XNSA,
  XNZE,
  XASE,
  OTCM,
  XTSX,
  XFRA,
  XHEL,
  XTAE,
  XQAT,
  XDFM,
  XNAI,
  XCSE: XCSE_DK,
  XMOS,
};

// =============================================================================
// Helper functions
// =============================================================================

/**
 * Get all stocks listed on a given exchange by MIC code.
 */
export function getStocksByExchange(mic: string): ExchangeStock[] {
  return exchangeStocks[mic] ?? [];
}

/**
 * Search all exchanges for a stock by its slug.
 * Returns the stock with its exchange MIC code attached, or undefined.
 */
export function getExchangeStockBySlug(
  slug: string
): (ExchangeStock & { exchangeMic: string }) | undefined {
  for (const [mic, stocks] of Object.entries(exchangeStocks)) {
    const found = stocks.find((s) => s.slug === slug);
    if (found) {
      return { ...found, exchangeMic: mic };
    }
  }
  return undefined;
}

// =============================================================================
// Brand Colors - Tailwind gradient classes for stock card branding
// Maps slug -> { from, to } gradient stops
// =============================================================================
export const brandColors: Record<string, { from: string; to: string }> = {
  // -------------------------------------------------------------------------
  // NYSE (XNYS) - 50 stocks
  // -------------------------------------------------------------------------
  "berkshire-hathaway": { from: "from-blue-950", to: "to-blue-800" },
  "jpmorgan-chase": { from: "from-blue-900", to: "to-blue-700" },
  "visa-inc": { from: "from-blue-800", to: "to-yellow-500" },
  "unitedhealth-group": { from: "from-teal-700", to: "to-blue-600" },
  "exxon-mobil": { from: "from-red-700", to: "to-red-500" },
  "walmart-inc": { from: "from-blue-700", to: "to-yellow-500" },
  "procter-gamble": { from: "from-blue-800", to: "to-blue-500" },
  "mastercard-inc": { from: "from-red-600", to: "to-orange-500" },
  "home-depot": { from: "from-orange-700", to: "to-orange-500" },
  "johnson-johnson": { from: "from-red-700", to: "to-red-400" },
  "chevron-corp": { from: "from-blue-800", to: "to-red-600" },
  "merck-co": { from: "from-teal-700", to: "to-teal-500" },
  "coca-cola": { from: "from-red-700", to: "to-red-500" },
  "abbvie-inc": { from: "from-blue-900", to: "to-blue-600" },
  "bank-of-america": { from: "from-red-800", to: "to-blue-700" },
  "oracle-corp": { from: "from-red-700", to: "to-red-500" },
  "salesforce-inc": { from: "from-blue-600", to: "to-cyan-400" },
  "pepsico-inc": { from: "from-blue-700", to: "to-red-500" },
  "thermo-fisher": { from: "from-teal-700", to: "to-emerald-500" },
  "abbott-laboratories": { from: "from-blue-800", to: "to-teal-500" },
  "walt-disney": { from: "from-blue-800", to: "to-blue-500" },
  "philip-morris": { from: "from-green-800", to: "to-green-600" },
  "ibm-corp": { from: "from-blue-800", to: "to-blue-500" },
  "ge-aerospace": { from: "from-blue-700", to: "to-sky-500" },
  "rtx-corp": { from: "from-slate-700", to: "to-blue-600" },
  "eli-lilly": { from: "from-red-700", to: "to-red-500" },
  "goldman-sachs": { from: "from-blue-900", to: "to-blue-700" },
  "morgan-stanley": { from: "from-blue-800", to: "to-blue-500" },
  "american-express": { from: "from-blue-700", to: "to-blue-400" },
  "blackrock-inc": { from: "from-gray-900", to: "to-gray-700" },
  "caterpillar-inc": { from: "from-yellow-600", to: "to-yellow-400" },
  "deere-company": { from: "from-green-700", to: "to-yellow-500" },
  "nextera-energy": { from: "from-blue-700", to: "to-green-500" },
  "lowes-companies": { from: "from-blue-800", to: "to-blue-500" },
  "united-parcel-service": { from: "from-amber-700", to: "to-amber-500" },
  "union-pacific": { from: "from-yellow-600", to: "to-blue-700" },
  "medtronic-plc": { from: "from-blue-700", to: "to-blue-400" },
  "charles-schwab": { from: "from-blue-700", to: "to-cyan-500" },
  "cigna-group": { from: "from-blue-700", to: "to-orange-500" },
  "automatic-data-processing": { from: "from-red-700", to: "to-red-400" },
  "stryker-corp": { from: "from-blue-800", to: "to-blue-500" },
  "prologis-inc": { from: "from-blue-800", to: "to-blue-500" },
  "american-tower": { from: "from-blue-700", to: "to-blue-400" },
  "southern-company": { from: "from-blue-700", to: "to-sky-500" },
  "duke-energy": { from: "from-blue-800", to: "to-cyan-500" },
  "colgate-palmolive": { from: "from-red-700", to: "to-red-400" },
  "altria-group": { from: "from-blue-900", to: "to-blue-600" },
  "sp-global": { from: "from-red-700", to: "to-blue-600" },
  "intercontinental-exchange": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // Nasdaq (XNAS) - 50 stocks
  // -------------------------------------------------------------------------
  "apple-inc": { from: "from-gray-900", to: "to-gray-700" },
  "microsoft-corp": { from: "from-sky-600", to: "to-blue-500" },
  "nvidia-corp": { from: "from-green-700", to: "to-green-500" },
  "amazon-com": { from: "from-orange-500", to: "to-yellow-500" },
  "alphabet-inc": { from: "from-blue-500", to: "to-red-500" },
  "meta-platforms": { from: "from-blue-600", to: "to-indigo-500" },
  "tesla-inc": { from: "from-red-700", to: "to-red-500" },
  "broadcom-inc": { from: "from-red-700", to: "to-red-400" },
  "costco-wholesale": { from: "from-red-700", to: "to-blue-600" },
  "netflix-inc": { from: "from-red-700", to: "to-black" },
  "amd": { from: "from-green-800", to: "to-green-500" },
  "adobe-inc": { from: "from-red-700", to: "to-red-500" },
  "qualcomm-inc": { from: "from-blue-800", to: "to-blue-500" },
  "linde-plc": { from: "from-stone-600", to: "to-blue-500" },
  "cisco-systems": { from: "from-blue-700", to: "to-blue-400" },
  "texas-instruments": { from: "from-red-800", to: "to-red-500" },
  "intuit-inc": { from: "from-green-700", to: "to-blue-500" },
  "intuitive-surgical": { from: "from-teal-600", to: "to-blue-500" },
  "amgen-inc": { from: "from-blue-800", to: "to-blue-500" },
  "booking-holdings": { from: "from-blue-800", to: "to-blue-500" },
  "applied-materials": { from: "from-orange-600", to: "to-amber-500" },
  "pdd-holdings": { from: "from-red-600", to: "to-orange-400" },
  "vertex-pharmaceuticals": { from: "from-teal-700", to: "to-emerald-500" },
  "palo-alto-networks": { from: "from-red-700", to: "to-orange-500" },
  "micron-technology": { from: "from-blue-700", to: "to-indigo-500" },
  "lam-research": { from: "from-blue-700", to: "to-purple-500" },
  "synopsys-inc": { from: "from-purple-700", to: "to-purple-400" },
  "cadence-design-systems": { from: "from-green-700", to: "to-green-400" },
  "kla-corp": { from: "from-blue-700", to: "to-blue-400" },
  "regeneron-pharmaceuticals": { from: "from-blue-800", to: "to-yellow-500" },
  "fortinet-inc": { from: "from-red-700", to: "to-red-400" },
  "moderna-inc": { from: "from-blue-700", to: "to-cyan-400" },
  "crowdstrike-holdings": { from: "from-red-700", to: "to-red-500" },
  "workday-inc": { from: "from-orange-600", to: "to-orange-400" },
  "airbnb-inc": { from: "from-rose-600", to: "to-pink-400" },
  "mercadolibre-inc": { from: "from-yellow-500", to: "to-blue-600" },
  "arm-holdings": { from: "from-blue-700", to: "to-cyan-500" },
  "monster-beverage": { from: "from-green-700", to: "to-green-400" },
  "cintas-corp": { from: "from-blue-800", to: "to-blue-500" },
  "charter-communications": { from: "from-blue-700", to: "to-blue-400" },
  "marvell-technology": { from: "from-red-700", to: "to-red-400" },
  "idexx-laboratories": { from: "from-blue-700", to: "to-blue-400" },
  "atlassian-corp": { from: "from-blue-700", to: "to-blue-400" },
  "zscaler-inc": { from: "from-blue-700", to: "to-blue-400" },
  "dexcom-inc": { from: "from-teal-600", to: "to-teal-400" },
  "biogen-inc": { from: "from-blue-800", to: "to-blue-500" },
  "illumina-inc": { from: "from-green-700", to: "to-blue-500" },
  "enphase-energy": { from: "from-orange-600", to: "to-orange-400" },
  "ansys-inc": { from: "from-yellow-600", to: "to-yellow-400" },

  // -------------------------------------------------------------------------
  // London (XLON) - 50 stocks
  // -------------------------------------------------------------------------
  "shell-plc": { from: "from-yellow-600", to: "to-red-600" },
  "astrazeneca": { from: "from-purple-800", to: "to-purple-500" },
  "hsbc-holdings": { from: "from-red-800", to: "to-red-500" },
  "unilever-plc": { from: "from-blue-800", to: "to-blue-500" },
  "bp-plc": { from: "from-green-700", to: "to-yellow-500" },
  "rio-tinto": { from: "from-red-700", to: "to-stone-500" },
  "gsk-plc": { from: "from-orange-600", to: "to-orange-400" },
  "diageo": { from: "from-blue-900", to: "to-amber-600" },
  "relx-plc": { from: "from-slate-700", to: "to-orange-500" },
  "lseg": { from: "from-blue-900", to: "to-blue-600" },
  "barclays": { from: "from-cyan-700", to: "to-blue-500" },
  "lloyds-banking": { from: "from-green-800", to: "to-green-500" },
  "anglo-american-lon": { from: "from-stone-700", to: "to-stone-500" },
  "rolls-royce": { from: "from-blue-900", to: "to-slate-600" },
  "glencore": { from: "from-stone-700", to: "to-zinc-500" },
  "vodafone-group": { from: "from-red-700", to: "to-red-400" },
  "national-grid": { from: "from-blue-700", to: "to-cyan-500" },
  "bae-systems": { from: "from-red-800", to: "to-slate-600" },
  "prudential-plc": { from: "from-red-700", to: "to-gray-600" },
  "compass-group": { from: "from-blue-800", to: "to-blue-500" },
  "associated-british-foods": { from: "from-green-700", to: "to-green-500" },
  "bt-group": { from: "from-indigo-700", to: "to-indigo-500" },
  "legal-general": { from: "from-blue-800", to: "to-blue-500" },
  "antofagasta": { from: "from-stone-600", to: "to-amber-500" },
  "sage-group": { from: "from-green-700", to: "to-green-400" },
  "experian": { from: "from-blue-700", to: "to-indigo-500" },
  "ferguson-enterprises": { from: "from-blue-800", to: "to-blue-500" },
  "ashtead-group": { from: "from-blue-700", to: "to-blue-400" },
  "crh-plc": { from: "from-blue-900", to: "to-blue-600" },
  "natwest-group": { from: "from-purple-700", to: "to-purple-500" },
  "tesco": { from: "from-blue-800", to: "to-red-500" },
  "wizz-air": { from: "from-pink-600", to: "to-purple-500" },
  "standard-chartered": { from: "from-green-700", to: "to-blue-600" },
  "intercontinental-hotels": { from: "from-green-800", to: "to-green-500" },
  "wpp-plc": { from: "from-slate-700", to: "to-slate-500" },
  "sse-plc": { from: "from-blue-700", to: "to-cyan-500" },
  "severn-trent": { from: "from-blue-600", to: "to-teal-500" },
  "reckitt-benckiser": { from: "from-pink-700", to: "to-pink-400" },
  "scottish-mortgage": { from: "from-blue-900", to: "to-blue-600" },
  "imperial-brands": { from: "from-blue-800", to: "to-slate-600" },
  "hargreaves-lansdown": { from: "from-blue-800", to: "to-blue-500" },
  "sainsbury": { from: "from-orange-600", to: "to-orange-400" },
  "m-and-g": { from: "from-blue-700", to: "to-orange-500" },
  "persimmon": { from: "from-green-700", to: "to-green-500" },
  "pearson": { from: "from-blue-800", to: "to-blue-500" },
  "informa": { from: "from-blue-800", to: "to-blue-500" },
  "auto-trader": { from: "from-blue-700", to: "to-cyan-400" },
  "burberry-group": { from: "from-amber-800", to: "to-amber-600" },
  "mondi": { from: "from-blue-700", to: "to-green-500" },
  "smith-nephew": { from: "from-blue-800", to: "to-teal-500" },

  // -------------------------------------------------------------------------
  // Tokyo (XJPX) - 25 stocks
  // -------------------------------------------------------------------------
  "toyota-motor": { from: "from-red-700", to: "to-gray-600" },
  "sony-group": { from: "from-blue-900", to: "to-blue-600" },
  "keyence-corp": { from: "from-red-600", to: "to-blue-600" },
  "mitsubishi-ufj": { from: "from-red-800", to: "to-red-500" },
  "hitachi": { from: "from-red-700", to: "to-red-400" },
  "softbank-group": { from: "from-gray-800", to: "to-gray-500" },
  "denso-corp": { from: "from-green-700", to: "to-green-500" },
  "hoya-corp": { from: "from-blue-800", to: "to-cyan-500" },
  "shin-etsu-chemical": { from: "from-blue-700", to: "to-blue-400" },
  "recruit-holdings": { from: "from-blue-800", to: "to-blue-500" },
  "daikin-industries": { from: "from-blue-700", to: "to-sky-500" },
  "honda-motor": { from: "from-red-700", to: "to-red-400" },
  "kddi-corp": { from: "from-purple-700", to: "to-pink-500" },
  "tokyo-electron": { from: "from-blue-800", to: "to-indigo-500" },
  "komatsu": { from: "from-yellow-600", to: "to-yellow-400" },
  "takeda-pharmaceutical": { from: "from-red-700", to: "to-teal-500" },
  "nidec-corp": { from: "from-green-700", to: "to-green-500" },
  "tokio-marine": { from: "from-blue-800", to: "to-blue-500" },
  "ntt-corp": { from: "from-blue-700", to: "to-blue-400" },
  "daiichi-sankyo": { from: "from-teal-700", to: "to-teal-500" },
  "panasonic-holdings": { from: "from-blue-900", to: "to-blue-600" },
  "nintendo": { from: "from-red-600", to: "to-red-400" },
  "itochu-corp": { from: "from-blue-800", to: "to-red-500" },
  "mitsubishi-corp": { from: "from-red-800", to: "to-red-500" },
  "seven-i-holdings": { from: "from-green-700", to: "to-orange-500" },

  // -------------------------------------------------------------------------
  // Shanghai (XSHG) - 25 stocks
  // -------------------------------------------------------------------------
  "icbc": { from: "from-red-800", to: "to-red-500" },
  "kweichow-moutai": { from: "from-red-800", to: "to-amber-500" },
  "agricultural-bank-china": { from: "from-green-800", to: "to-green-500" },
  "china-construction-bank": { from: "from-blue-800", to: "to-blue-500" },
  "petrochina": { from: "from-red-800", to: "to-yellow-500" },
  "china-merchants-bank": { from: "from-red-700", to: "to-red-400" },
  "ping-an-insurance": { from: "from-orange-700", to: "to-orange-500" },
  "china-yangtze-power": { from: "from-blue-700", to: "to-cyan-500" },
  "bank-of-china": { from: "from-red-800", to: "to-red-500" },
  "sinopec": { from: "from-red-700", to: "to-blue-500" },
  "china-life-insurance": { from: "from-green-800", to: "to-green-500" },
  "inner-mongolia-yili": { from: "from-blue-700", to: "to-green-500" },
  "jiangsu-hengrui": { from: "from-teal-700", to: "to-emerald-500" },
  "wuxi-apptec": { from: "from-blue-700", to: "to-teal-500" },
  "longi-green-energy": { from: "from-green-700", to: "to-green-400" },
  "wanhua-chemical": { from: "from-stone-700", to: "to-stone-500" },
  "citic-securities": { from: "from-red-800", to: "to-red-600" },
  "industrial-bank": { from: "from-blue-800", to: "to-blue-500" },
  "anhui-conch-cement": { from: "from-stone-700", to: "to-zinc-500" },
  "china-tourism-duty-free": { from: "from-blue-700", to: "to-purple-500" },
  "china-state-construction": { from: "from-blue-800", to: "to-blue-500" },
  "spdb": { from: "from-blue-700", to: "to-blue-400" },
  "china-pacific-insurance": { from: "from-blue-800", to: "to-blue-600" },
  "saic-motor": { from: "from-blue-700", to: "to-blue-500" },
  "smic": { from: "from-blue-800", to: "to-indigo-500" },

  // -------------------------------------------------------------------------
  // Hong Kong (XHKG) - 25 stocks
  // -------------------------------------------------------------------------
  "tencent-holdings": { from: "from-blue-700", to: "to-green-500" },
  "alibaba-group": { from: "from-orange-600", to: "to-orange-400" },
  "hsbc-holdings-hk": { from: "from-red-800", to: "to-red-500" },
  "ccb-hk": { from: "from-blue-800", to: "to-blue-500" },
  "aia-group": { from: "from-red-700", to: "to-pink-500" },
  "meituan": { from: "from-yellow-500", to: "to-yellow-400" },
  "icbc-hk": { from: "from-red-800", to: "to-red-500" },
  "china-mobile": { from: "from-blue-700", to: "to-green-500" },
  "ping-an-hk": { from: "from-orange-700", to: "to-orange-400" },
  "hkex": { from: "from-blue-900", to: "to-blue-700" },
  "cnooc": { from: "from-blue-800", to: "to-red-500" },
  "xiaomi-corp": { from: "from-orange-600", to: "to-orange-400" },
  "anta-sports": { from: "from-red-700", to: "to-red-400" },
  "galaxy-entertainment": { from: "from-yellow-600", to: "to-amber-400" },
  "techtronic-industries": { from: "from-red-700", to: "to-gray-500" },
  "sands-china": { from: "from-red-800", to: "to-gold-500" },
  "hang-seng-bank": { from: "from-red-700", to: "to-red-400" },
  "sun-hung-kai-properties": { from: "from-blue-700", to: "to-cyan-400" },
  "sunny-optical": { from: "from-blue-700", to: "to-blue-400" },
  "geely-automobile": { from: "from-blue-800", to: "to-blue-500" },
  "jd-com": { from: "from-red-700", to: "to-red-400" },
  "cmb-hk": { from: "from-red-700", to: "to-red-400" },
  "ck-infrastructure": { from: "from-blue-700", to: "to-cyan-400" },
  "mtr-corp": { from: "from-red-700", to: "to-red-400" },
  "netease": { from: "from-red-700", to: "to-red-400" },

  // -------------------------------------------------------------------------
  // Euronext Paris (XPAR) - 10 stocks
  // -------------------------------------------------------------------------
  "lvmh": { from: "from-amber-800", to: "to-yellow-600" },
  "totalenergies": { from: "from-red-700", to: "to-blue-600" },
  "loreal": { from: "from-purple-800", to: "to-purple-500" },
  "hermes-international": { from: "from-orange-700", to: "to-orange-500" },
  "schneider-electric": { from: "from-green-700", to: "to-green-500" },
  "sanofi": { from: "from-purple-700", to: "to-purple-400" },
  "air-liquide": { from: "from-blue-800", to: "to-blue-500" },
  "bnp-paribas": { from: "from-green-800", to: "to-green-500" },
  "safran": { from: "from-blue-800", to: "to-sky-500" },
  "dassault-systemes": { from: "from-blue-700", to: "to-blue-400" },

  // -------------------------------------------------------------------------
  // Euronext Amsterdam (XAMS) - 10 stocks
  // -------------------------------------------------------------------------
  "asml-holding": { from: "from-blue-800", to: "to-cyan-500" },
  "adyen": { from: "from-green-700", to: "to-green-400" },
  "heineken": { from: "from-green-800", to: "to-green-500" },
  "philips": { from: "from-blue-800", to: "to-blue-500" },
  "ing-group": { from: "from-orange-600", to: "to-orange-400" },
  "nn-group": { from: "from-orange-700", to: "to-orange-500" },
  "wolters-kluwer": { from: "from-blue-800", to: "to-teal-500" },
  "randstad": { from: "from-blue-700", to: "to-blue-400" },
  "asm-international": { from: "from-blue-800", to: "to-indigo-500" },
  "ahold-delhaize": { from: "from-blue-700", to: "to-blue-400" },

  // -------------------------------------------------------------------------
  // Deutsche Borse Xetra (XETR) - 10 stocks
  // -------------------------------------------------------------------------
  "sap-se": { from: "from-blue-800", to: "to-blue-500" },
  "siemens-ag": { from: "from-teal-700", to: "to-teal-500" },
  "allianz-se": { from: "from-blue-900", to: "to-blue-700" },
  "deutsche-telekom": { from: "from-pink-700", to: "to-pink-500" },
  "mercedes-benz": { from: "from-gray-800", to: "to-gray-500" },
  "munich-re": { from: "from-blue-800", to: "to-blue-500" },
  "bmw-ag": { from: "from-blue-800", to: "to-blue-500" },
  "basf-se": { from: "from-blue-800", to: "to-blue-400" },
  "infineon-technologies": { from: "from-blue-700", to: "to-blue-400" },
  "adidas-ag": { from: "from-gray-900", to: "to-gray-600" },

  // -------------------------------------------------------------------------
  // B3 Brazil (BVMF) - 10 stocks
  // -------------------------------------------------------------------------
  "petrobras": { from: "from-green-800", to: "to-yellow-500" },
  "vale-sa": { from: "from-green-700", to: "to-green-400" },
  "itau-unibanco": { from: "from-orange-700", to: "to-blue-600" },
  "ambev": { from: "from-red-700", to: "to-red-400" },
  "bradesco": { from: "from-red-800", to: "to-red-500" },
  "b3-sa": { from: "from-blue-800", to: "to-blue-500" },
  "weg-sa": { from: "from-blue-700", to: "to-blue-400" },
  "btg-pactual": { from: "from-blue-900", to: "to-blue-700" },
  "banco-do-brasil": { from: "from-yellow-600", to: "to-blue-700" },
  "suzano": { from: "from-green-700", to: "to-green-400" },

  // -------------------------------------------------------------------------
  // Tadawul (XSAU) - 10 stocks
  // -------------------------------------------------------------------------
  "saudi-aramco": { from: "from-green-800", to: "to-green-500" },
  "al-rajhi-bank": { from: "from-blue-800", to: "to-blue-500" },
  "saudi-national-bank": { from: "from-green-700", to: "to-blue-500" },
  "stc": { from: "from-purple-700", to: "to-purple-500" },
  "sabic": { from: "from-blue-800", to: "to-blue-600" },
  "maaden": { from: "from-amber-700", to: "to-amber-500" },
  "saudi-electricity": { from: "from-blue-700", to: "to-green-500" },
  "alinma-bank": { from: "from-green-700", to: "to-green-500" },
  "riyad-bank": { from: "from-blue-800", to: "to-blue-500" },
  "jarir": { from: "from-yellow-700", to: "to-yellow-500" },

  // -------------------------------------------------------------------------
  // ASX (XASX) - 10 stocks
  // -------------------------------------------------------------------------
  "bhp-group": { from: "from-orange-700", to: "to-orange-500" },
  "commonwealth-bank": { from: "from-yellow-600", to: "to-black" },
  "csl-ltd": { from: "from-red-700", to: "to-red-400" },
  "nab": { from: "from-red-800", to: "to-red-500" },
  "westpac": { from: "from-red-700", to: "to-red-400" },
  "anz-group": { from: "from-blue-800", to: "to-blue-500" },
  "macquarie-group": { from: "from-gray-800", to: "to-gray-500" },
  "wesfarmers": { from: "from-red-700", to: "to-red-500" },
  "woolworths-group": { from: "from-green-700", to: "to-green-400" },
  "woodside-energy": { from: "from-red-700", to: "to-orange-500" },

  // -------------------------------------------------------------------------
  // KRX (XKRX) - 10 stocks
  // -------------------------------------------------------------------------
  "samsung-electronics": { from: "from-blue-800", to: "to-blue-500" },
  "sk-hynix": { from: "from-red-700", to: "to-red-400" },
  "lg-energy-solution": { from: "from-red-700", to: "to-gray-500" },
  "samsung-biologics": { from: "from-blue-700", to: "to-teal-500" },
  "hyundai-motor": { from: "from-blue-800", to: "to-blue-500" },
  "naver-corp": { from: "from-green-700", to: "to-green-400" },
  "celltrion": { from: "from-blue-700", to: "to-blue-400" },
  "kb-financial": { from: "from-yellow-700", to: "to-amber-500" },
  "samsung-sdi": { from: "from-blue-800", to: "to-blue-600" },
  "posco-holdings": { from: "from-blue-900", to: "to-blue-600" },

  // -------------------------------------------------------------------------
  // TWSE (XTAI) - 10 stocks
  // -------------------------------------------------------------------------
  "tsmc": { from: "from-red-800", to: "to-red-500" },
  "hon-hai-foxconn": { from: "from-blue-800", to: "to-blue-500" },
  "mediatek": { from: "from-yellow-700", to: "to-yellow-500" },
  "delta-electronics": { from: "from-red-700", to: "to-red-400" },
  "cathay-financial": { from: "from-green-800", to: "to-green-500" },
  "fubon-financial": { from: "from-blue-700", to: "to-blue-400" },
  "ctbc-financial": { from: "from-red-700", to: "to-blue-500" },
  "chunghwa-telecom": { from: "from-blue-700", to: "to-sky-400" },
  "formosa-plastics": { from: "from-red-700", to: "to-red-500" },
  "nan-ya-plastics": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // SGX (XSES) - 10 stocks
  // -------------------------------------------------------------------------
  "dbs-group": { from: "from-red-700", to: "to-red-400" },
  "ocbc-bank": { from: "from-red-800", to: "to-red-500" },
  "uob": { from: "from-blue-800", to: "to-blue-500" },
  "singtel": { from: "from-red-700", to: "to-red-400" },
  "wilmar-international": { from: "from-green-700", to: "to-green-400" },
  "capitaland-investment": { from: "from-blue-700", to: "to-cyan-400" },
  "keppel-corp": { from: "from-blue-800", to: "to-blue-500" },
  "singapore-airlines": { from: "from-blue-800", to: "to-yellow-500" },
  "jardine-matheson": { from: "from-blue-900", to: "to-blue-600" },
  "mapletree-logistics": { from: "from-green-700", to: "to-cyan-500" },

  // -------------------------------------------------------------------------
  // JSE (XJSE) - 10 stocks
  // -------------------------------------------------------------------------
  "naspers": { from: "from-blue-800", to: "to-blue-500" },
  "anglo-american-jse": { from: "from-red-700", to: "to-stone-500" },
  "firstrand": { from: "from-blue-900", to: "to-blue-700" },
  "standard-bank": { from: "from-blue-800", to: "to-blue-500" },
  "capitec-bank": { from: "from-blue-700", to: "to-blue-400" },
  "absa-group": { from: "from-red-700", to: "to-red-400" },
  "richemont-jse": { from: "from-gray-800", to: "to-gray-500" },
  "gold-fields": { from: "from-yellow-700", to: "to-amber-500" },
  "sasol": { from: "from-blue-800", to: "to-green-500" },
  "shoprite": { from: "from-red-700", to: "to-red-400" },

  // -------------------------------------------------------------------------
  // BSE India (XBOM) - 10 stocks
  // -------------------------------------------------------------------------
  "reliance-industries-bse": { from: "from-blue-800", to: "to-blue-500" },
  "tcs-bse": { from: "from-blue-800", to: "to-indigo-500" },
  "hdfc-bank-bse": { from: "from-blue-800", to: "to-blue-500" },
  "infosys-bse": { from: "from-blue-700", to: "to-blue-400" },
  "icici-bank-bse": { from: "from-orange-700", to: "to-orange-400" },
  "bharti-airtel-bse": { from: "from-red-700", to: "to-red-400" },
  "itc-bse": { from: "from-blue-800", to: "to-blue-500" },
  "sbi-bse": { from: "from-blue-800", to: "to-blue-500" },
  "hul-bse": { from: "from-blue-700", to: "to-blue-400" },
  "bajaj-finance-bse": { from: "from-blue-900", to: "to-blue-600" },

  // -------------------------------------------------------------------------
  // NSE India (XNSE) - 10 stocks
  // -------------------------------------------------------------------------
  "reliance-industries": { from: "from-blue-800", to: "to-blue-500" },
  "tcs": { from: "from-blue-800", to: "to-indigo-500" },
  "hdfc-bank": { from: "from-blue-800", to: "to-blue-500" },
  "infosys": { from: "from-blue-700", to: "to-blue-400" },
  "icici-bank": { from: "from-orange-700", to: "to-orange-400" },
  "bharti-airtel": { from: "from-red-700", to: "to-red-400" },
  "itc-ltd": { from: "from-blue-800", to: "to-blue-500" },
  "sbi": { from: "from-blue-800", to: "to-blue-500" },
  "hindustan-unilever": { from: "from-blue-700", to: "to-blue-400" },
  "bajaj-finance": { from: "from-blue-900", to: "to-blue-600" },

  // -------------------------------------------------------------------------
  // TSX (XTSE) - 10 stocks
  // -------------------------------------------------------------------------
  "royal-bank-canada": { from: "from-blue-800", to: "to-yellow-500" },
  "td-bank": { from: "from-green-800", to: "to-green-500" },
  "shopify": { from: "from-green-600", to: "to-green-400" },
  "canadian-national-railway": { from: "from-red-700", to: "to-red-400" },
  "enbridge": { from: "from-yellow-600", to: "to-amber-500" },
  "brookfield-corp": { from: "from-blue-900", to: "to-blue-600" },
  "bce-inc": { from: "from-green-700", to: "to-green-400" },
  "barrick-gold": { from: "from-yellow-700", to: "to-yellow-500" },
  "manulife-financial": { from: "from-green-700", to: "to-green-400" },
  "suncor-energy": { from: "from-orange-700", to: "to-red-500" },

  // -------------------------------------------------------------------------
  // BMV Mexico (XMEX) - 5 stocks
  // -------------------------------------------------------------------------
  "america-movil": { from: "from-blue-700", to: "to-blue-400" },
  "walmart-mexico": { from: "from-blue-700", to: "to-yellow-500" },
  "femsa": { from: "from-amber-700", to: "to-amber-500" },
  "banorte": { from: "from-red-800", to: "to-red-500" },
  "cemex": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // Buenos Aires (XBUE) - 5 stocks
  // -------------------------------------------------------------------------
  "grupo-galicia": { from: "from-orange-700", to: "to-orange-400" },
  "ypf": { from: "from-blue-800", to: "to-sky-500" },
  "banco-macro": { from: "from-blue-800", to: "to-blue-500" },
  "pampa-energia": { from: "from-blue-700", to: "to-green-500" },
  "central-puerto": { from: "from-blue-700", to: "to-cyan-400" },

  // -------------------------------------------------------------------------
  // Santiago (XSGO) - 5 stocks
  // -------------------------------------------------------------------------
  "sqm": { from: "from-blue-800", to: "to-blue-500" },
  "empresas-copec": { from: "from-red-700", to: "to-orange-500" },
  "falabella": { from: "from-green-700", to: "to-green-400" },
  "santander-chile": { from: "from-red-700", to: "to-red-400" },
  "cencosud": { from: "from-red-700", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // SIX Swiss (XSWX) - 5 stocks
  // -------------------------------------------------------------------------
  "nestle": { from: "from-gray-800", to: "to-gray-500" },
  "roche-holding": { from: "from-blue-700", to: "to-blue-400" },
  "novartis": { from: "from-orange-700", to: "to-orange-400" },
  "ubs-group": { from: "from-red-800", to: "to-red-500" },
  "zurich-insurance": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // Borsa Italiana (XMIL) - 5 stocks
  // -------------------------------------------------------------------------
  "enel": { from: "from-blue-700", to: "to-purple-500" },
  "eni": { from: "from-yellow-600", to: "to-yellow-400" },
  "intesa-sanpaolo": { from: "from-green-800", to: "to-green-500" },
  "unicredit": { from: "from-red-700", to: "to-red-400" },
  "ferrari": { from: "from-red-700", to: "to-yellow-500" },

  // -------------------------------------------------------------------------
  // Madrid BME (XMAD) - 5 stocks
  // -------------------------------------------------------------------------
  "inditex": { from: "from-gray-900", to: "to-gray-600" },
  "banco-santander": { from: "from-red-700", to: "to-red-400" },
  "iberdrola": { from: "from-green-700", to: "to-green-400" },
  "bbva": { from: "from-blue-800", to: "to-blue-500" },
  "telefonica": { from: "from-blue-700", to: "to-green-500" },

  // -------------------------------------------------------------------------
  // Nasdaq Stockholm (XSTO) - 5 stocks
  // -------------------------------------------------------------------------
  "atlas-copco": { from: "from-blue-800", to: "to-blue-500" },
  "volvo-group": { from: "from-blue-900", to: "to-blue-600" },
  "investor-ab": { from: "from-blue-800", to: "to-blue-500" },
  "ericsson": { from: "from-blue-700", to: "to-blue-400" },
  "seb-group": { from: "from-green-800", to: "to-green-500" },

  // -------------------------------------------------------------------------
  // Oslo Bors (XOSL) - 5 stocks
  // -------------------------------------------------------------------------
  "equinor": { from: "from-red-700", to: "to-orange-500" },
  "dnb-bank": { from: "from-green-800", to: "to-green-500" },
  "telenor": { from: "from-blue-700", to: "to-blue-400" },
  "mowi": { from: "from-blue-700", to: "to-cyan-400" },
  "orkla": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // Warsaw (XWAR) - 5 stocks
  // -------------------------------------------------------------------------
  "pko-bank-polski": { from: "from-blue-800", to: "to-blue-500" },
  "pkn-orlen": { from: "from-red-700", to: "to-red-400" },
  "bank-pekao": { from: "from-red-700", to: "to-red-400" },
  "pzu": { from: "from-blue-800", to: "to-blue-500" },
  "kghm": { from: "from-orange-700", to: "to-amber-500" },

  // -------------------------------------------------------------------------
  // Borsa Istanbul (XIST) - 5 stocks
  // -------------------------------------------------------------------------
  "turkish-airlines": { from: "from-red-700", to: "to-red-400" },
  "garanti-bbva": { from: "from-green-800", to: "to-green-500" },
  "akbank": { from: "from-red-800", to: "to-red-500" },
  "erdemir": { from: "from-stone-700", to: "to-stone-500" },
  "bim-magazalar": { from: "from-red-700", to: "to-red-400" },

  // -------------------------------------------------------------------------
  // Shenzhen (XSHE) - 5 stocks
  // -------------------------------------------------------------------------
  "wuliangye": { from: "from-red-800", to: "to-red-500" },
  "midea-group": { from: "from-blue-700", to: "to-blue-400" },
  "byd": { from: "from-red-700", to: "to-blue-500" },
  "china-vanke": { from: "from-red-700", to: "to-green-500" },
  "ping-an-bank": { from: "from-orange-700", to: "to-orange-400" },

  // -------------------------------------------------------------------------
  // KOSDAQ (XKOS) - 5 stocks
  // -------------------------------------------------------------------------
  "ecopro-bm": { from: "from-green-700", to: "to-green-400" },
  "celltrion-healthcare": { from: "from-blue-700", to: "to-teal-400" },
  "pearl-abyss": { from: "from-purple-700", to: "to-indigo-400" },
  "ecopro": { from: "from-green-700", to: "to-green-500" },
  "alteogen": { from: "from-teal-700", to: "to-teal-400" },

  // -------------------------------------------------------------------------
  // TPEx Taiwan (XTPX) - 5 stocks
  // -------------------------------------------------------------------------
  "global-wafers": { from: "from-blue-700", to: "to-blue-400" },
  "aspeed-technology": { from: "from-blue-800", to: "to-indigo-500" },
  "medigen-vaccine": { from: "from-teal-700", to: "to-emerald-400" },
  "win-semiconductors": { from: "from-blue-700", to: "to-blue-400" },
  "e-ink-holdings": { from: "from-gray-800", to: "to-gray-500" },

  // -------------------------------------------------------------------------
  // Bursa Malaysia (XKLS) - 5 stocks
  // -------------------------------------------------------------------------
  "maybank": { from: "from-yellow-600", to: "to-yellow-400" },
  "public-bank-my": { from: "from-pink-700", to: "to-pink-400" },
  "cimb-group": { from: "from-red-800", to: "to-red-500" },
  "telekom-malaysia": { from: "from-blue-700", to: "to-blue-400" },
  "tenaga-nasional": { from: "from-blue-800", to: "to-yellow-500" },

  // -------------------------------------------------------------------------
  // SET Thailand (XBKK) - 5 stocks
  // -------------------------------------------------------------------------
  "ptt-pcl": { from: "from-blue-800", to: "to-blue-500" },
  "airports-of-thailand": { from: "from-purple-700", to: "to-purple-400" },
  "scbx": { from: "from-purple-800", to: "to-purple-500" },
  "gulf-energy": { from: "from-blue-700", to: "to-green-500" },
  "cp-all": { from: "from-red-700", to: "to-orange-400" },

  // -------------------------------------------------------------------------
  // Indonesia IDX (XIDX) - 5 stocks
  // -------------------------------------------------------------------------
  "bank-central-asia": { from: "from-blue-800", to: "to-blue-500" },
  "bank-rakyat-indonesia": { from: "from-blue-700", to: "to-blue-400" },
  "telkom-indonesia": { from: "from-red-700", to: "to-red-400" },
  "bank-mandiri": { from: "from-blue-800", to: "to-yellow-500" },
  "astra-international": { from: "from-blue-800", to: "to-blue-500" },

  // -------------------------------------------------------------------------
  // Egypt EGX (XCAI) - 5 stocks
  // -------------------------------------------------------------------------
  "cib-egypt": { from: "from-blue-800", to: "to-blue-500" },
  "efg-hermes": { from: "from-green-800", to: "to-green-500" },
  "eastern-company": { from: "from-green-700", to: "to-green-400" },
  "talaat-moustafa": { from: "from-cyan-700", to: "to-cyan-400" },
  "abu-qir-fertilizers": { from: "from-stone-700", to: "to-stone-400" },

  // -------------------------------------------------------------------------
  // Nigeria NGX (XNSA) - 5 stocks
  // -------------------------------------------------------------------------
  "dangote-cement": { from: "from-blue-800", to: "to-blue-500" },
  "airtel-africa": { from: "from-red-700", to: "to-red-400" },
  "mtn-nigeria": { from: "from-yellow-600", to: "to-yellow-400" },
  "gtco": { from: "from-orange-700", to: "to-orange-400" },
  "bua-cement": { from: "from-blue-700", to: "to-stone-400" },

  // -------------------------------------------------------------------------
  // NZX New Zealand (XNZE) - 5 stocks
  // -------------------------------------------------------------------------
  "fisher-paykel-healthcare": { from: "from-teal-700", to: "to-emerald-400" },
  "a2-milk": { from: "from-purple-700", to: "to-purple-400" },
  "spark-nz": { from: "from-yellow-600", to: "to-green-500" },
  "air-new-zealand": { from: "from-blue-900", to: "to-blue-600" },
  "mainfreight": { from: "from-red-700", to: "to-red-400" },

  // XASE (AMEX)
  "sprott-physical-gold": { from: "from-yellow-700", to: "to-yellow-500" },
  "b2gold-corp": { from: "from-yellow-600", to: "to-yellow-400" },
  "ivanhoe-mines": { from: "from-red-700", to: "to-orange-500" },
  "pan-american-silver": { from: "from-gray-700", to: "to-gray-500" },
  "imperial-petroleum": { from: "from-blue-800", to: "to-blue-500" },

  // OTCM
  "nestle-otc": { from: "from-gray-800", to: "to-gray-500" },
  "roche-otc": { from: "from-blue-700", to: "to-blue-400" },
  "toyota-otc": { from: "from-red-700", to: "to-gray-600" },
  "samsung-otc": { from: "from-blue-800", to: "to-blue-500" },
  "tencent-otc": { from: "from-blue-700", to: "to-green-500" },

  // XTSX
  "nexgen-energy": { from: "from-yellow-600", to: "to-green-500" },
  "lithium-americas": { from: "from-blue-700", to: "to-green-400" },
  "wesdome-gold": { from: "from-yellow-700", to: "to-yellow-500" },
  "mfg-blockchain": { from: "from-purple-700", to: "to-purple-400" },
  "adventus-mining": { from: "from-orange-700", to: "to-amber-500" },

  // XFRA
  "deutsche-bank-fra": { from: "from-blue-900", to: "to-blue-600" },
  "bayer-fra": { from: "from-teal-700", to: "to-teal-500" },
  "volkswagen-fra": { from: "from-blue-800", to: "to-blue-500" },
  "deutsche-post-fra": { from: "from-yellow-600", to: "to-red-500" },
  "henkel-fra": { from: "from-red-700", to: "to-red-400" },

  // XHEL
  "nokia-hel": { from: "from-blue-800", to: "to-blue-500" },
  "nordea-hel": { from: "from-blue-700", to: "to-blue-400" },
  "sampo-hel": { from: "from-red-700", to: "to-red-400" },
  "kone-hel": { from: "from-blue-800", to: "to-blue-500" },
  "upm-hel": { from: "from-green-700", to: "to-green-400" },

  // XTAE
  "teva-pharmaceutical": { from: "from-blue-700", to: "to-cyan-500" },
  "check-point-software": { from: "from-purple-700", to: "to-pink-500" },
  "nice-systems": { from: "from-blue-800", to: "to-blue-500" },
  "bank-leumi": { from: "from-blue-700", to: "to-blue-400" },
  "elbit-systems": { from: "from-blue-900", to: "to-blue-600" },

  // XQAT
  "qatar-national-bank": { from: "from-red-700", to: "to-red-400" },
  "qatar-islamic-bank": { from: "from-green-700", to: "to-green-400" },
  "industries-qatar": { from: "from-blue-700", to: "to-blue-400" },
  "masraf-al-rayan": { from: "from-green-800", to: "to-green-500" },
  "ooredoo-qatar": { from: "from-red-700", to: "to-red-400" },

  // XDFM
  "emirates-nbd": { from: "from-blue-700", to: "to-blue-400" },
  "emaar-properties": { from: "from-teal-700", to: "to-teal-400" },
  "dubai-islamic-bank": { from: "from-green-700", to: "to-green-400" },
  "dewa-dubai": { from: "from-blue-800", to: "to-cyan-500" },
  "emirates-integrated": { from: "from-blue-900", to: "to-blue-600" },

  // XNAI
  "safaricom-kenya": { from: "from-green-700", to: "to-green-400" },
  "equity-group-kenya": { from: "from-red-700", to: "to-orange-500" },
  "kcb-group": { from: "from-blue-800", to: "to-green-500" },
  "eabl-kenya": { from: "from-amber-700", to: "to-amber-500" },
  "bamburi-cement": { from: "from-gray-700", to: "to-gray-500" },

  // XCSE (Denmark)
  "novo-nordisk-cse": { from: "from-blue-700", to: "to-blue-400" },
  "ap-moller-maersk": { from: "from-blue-900", to: "to-blue-600" },
  "vestas-wind": { from: "from-blue-700", to: "to-cyan-400" },
  "carlsberg-cse": { from: "from-green-800", to: "to-green-500" },
  "pandora-cse": { from: "from-pink-700", to: "to-pink-400" },

  // XMOS
  "gazprom": { from: "from-blue-800", to: "to-blue-500" },
  "sberbank": { from: "from-green-800", to: "to-green-500" },
  "lukoil": { from: "from-red-700", to: "to-red-400" },
  "rosneft": { from: "from-blue-700", to: "to-yellow-500" },
  "novatek": { from: "from-blue-800", to: "to-blue-600" },
};

// =============================================================================
// Stock Domains - Maps slug -> company domain for Clearbit logo API
// =============================================================================
export const stockDomains: Record<string, string> = {
  // NYSE
  "berkshire-hathaway": "berkshirehathaway.com",
  "jpmorgan-chase": "jpmorganchase.com",
  "visa-inc": "visa.com",
  "unitedhealth-group": "unitedhealthgroup.com",
  "exxon-mobil": "exxonmobil.com",
  "walmart-inc": "walmart.com",
  "procter-gamble": "pg.com",
  "mastercard-inc": "mastercard.com",
  "home-depot": "homedepot.com",
  "johnson-johnson": "jnj.com",
  "chevron-corp": "chevron.com",
  "merck-co": "merck.com",
  "coca-cola": "coca-colacompany.com",
  "abbvie-inc": "abbvie.com",
  "bank-of-america": "bankofamerica.com",
  "oracle-corp": "oracle.com",
  "salesforce-inc": "salesforce.com",
  "pepsico-inc": "pepsico.com",
  "thermo-fisher": "thermofisher.com",
  "abbott-laboratories": "abbott.com",
  "walt-disney": "thewaltdisneycompany.com",
  "philip-morris": "pmi.com",
  "ibm-corp": "ibm.com",
  "ge-aerospace": "geaerospace.com",
  "rtx-corp": "rtx.com",
  // Nasdaq
  "apple-inc": "apple.com",
  "microsoft-corp": "microsoft.com",
  "nvidia-corp": "nvidia.com",
  "amazon-com": "amazon.com",
  "alphabet-inc": "google.com",
  "meta-platforms": "meta.com",
  "tesla-inc": "tesla.com",
  "broadcom-inc": "broadcom.com",
  "costco-wholesale": "costco.com",
  "netflix-inc": "netflix.com",
  "amd": "amd.com",
  "adobe-inc": "adobe.com",
  "qualcomm-inc": "qualcomm.com",
  "linde-plc": "linde.com",
  "cisco-systems": "cisco.com",
  "texas-instruments": "ti.com",
  "intuit-inc": "intuit.com",
  "intuitive-surgical": "intuitive.com",
  "amgen-inc": "amgen.com",
  "booking-holdings": "bookingholdings.com",
  "applied-materials": "appliedmaterials.com",
  "pdd-holdings": "pddholdings.com",
  "vertex-pharmaceuticals": "vrtx.com",
  "palo-alto-networks": "paloaltonetworks.com",
  "micron-technology": "micron.com",
  // London
  "shell-plc": "shell.com",
  "astrazeneca": "astrazeneca.com",
  "hsbc-holdings": "hsbc.com",
  "unilever-plc": "unilever.com",
  "bp-plc": "bp.com",
  "rio-tinto": "riotinto.com",
  "gsk-plc": "gsk.com",
  "diageo": "diageo.com",
  "relx-plc": "relx.com",
  "lseg": "lseg.com",
  "barclays": "barclays.com",
  "lloyds-banking": "lloydsbankinggroup.com",
  "rolls-royce": "rolls-royce.com",
  "glencore": "glencore.com",
  "vodafone-group": "vodafone.com",
  "national-grid": "nationalgrid.com",
  "bae-systems": "baesystems.com",
  "compass-group": "compass-group.com",
  "bt-group": "bt.com",
  "sage-group": "sage.com",
  // Tokyo
  "toyota-motor": "toyota.com",
  "sony-group": "sony.com",
  "keyence-corp": "keyence.com",
  "hitachi": "hitachi.com",
  "softbank-group": "softbank.jp",
  "honda-motor": "honda.com",
  "nintendo": "nintendo.com",
  "panasonic-holdings": "panasonic.com",
  "takeda-pharmaceutical": "takeda.com",
  "tokyo-electron": "tel.com",
  // Shanghai & HK
  "tencent-holdings": "tencent.com",
  "alibaba-group": "alibaba.com",
  "xiaomi-corp": "mi.com",
  "jd-com": "jd.com",
  "netease": "netease.com",
  "meituan": "meituan.com",
  "byd": "byd.com",
  // Europe
  "lvmh": "lvmh.com",
  "totalenergies": "totalenergies.com",
  "loreal": "loreal.com",
  "hermes-international": "hermes.com",
  "schneider-electric": "se.com",
  "sanofi": "sanofi.com",
  "air-liquide": "airliquide.com",
  "bnp-paribas": "group.bnpparibas",
  "safran": "safran-group.com",
  "dassault-systemes": "3ds.com",
  "asml-holding": "asml.com",
  "adyen": "adyen.com",
  "heineken": "heineken.com",
  "philips": "philips.com",
  "ing-group": "ing.com",
  "sap-se": "sap.com",
  "siemens-ag": "siemens.com",
  "allianz-se": "allianz.com",
  "deutsche-telekom": "telekom.com",
  "mercedes-benz": "mercedes-benz.com",
  "bmw-ag": "bmw.com",
  "basf-se": "basf.com",
  "infineon-technologies": "infineon.com",
  "adidas-ag": "adidas.com",
  "nestle": "nestle.com",
  "roche-holding": "roche.com",
  "novartis": "novartis.com",
  "ubs-group": "ubs.com",
  "zurich-insurance": "zurich.com",
  "ferrari": "ferrari.com",
  "enel": "enel.com",
  "eni": "eni.com",
  "inditex": "inditex.com",
  "iberdrola": "iberdrola.com",
  "atlas-copco": "atlascopco.com",
  "volvo-group": "volvogroup.com",
  "ericsson": "ericsson.com",
  "equinor": "equinor.com",
  // Americas (non-US)
  "shopify": "shopify.com",
  "royal-bank-canada": "rbc.com",
  "td-bank": "td.com",
  "enbridge": "enbridge.com",
  "barrick-gold": "barrick.com",
  "petrobras": "petrobras.com.br",
  "vale-sa": "vale.com",
  "ambev": "ambev.com.br",
  // Asia-Pacific
  "samsung-electronics": "samsung.com",
  "sk-hynix": "skhynix.com",
  "hyundai-motor": "hyundai.com",
  "naver-corp": "navercorp.com",
  "tsmc": "tsmc.com",
  "mediatek": "mediatek.com",
  "dbs-group": "dbs.com",
  "singtel": "singtel.com",
  "bhp-group": "bhp.com",
  "commonwealth-bank": "commbank.com.au",
  "csl-ltd": "csl.com",
  // India
  "reliance-industries": "ril.com",
  "tcs": "tcs.com",
  "hdfc-bank": "hdfcbank.com",
  "infosys": "infosys.com",
  "icici-bank": "icicibank.com",
  // Middle East & Africa
  "saudi-aramco": "aramco.com",
  "naspers": "naspers.com",
  "safaricom-kenya": "safaricom.co.ke",
  // New exchange stocks
  "teva-pharmaceutical": "tevapharm.com",
  "check-point-software": "checkpoint.com",
  "novo-nordisk-cse": "novonordisk.com",
  "vestas-wind": "vestas.com",
  "nokia-hel": "nokia.com",
  "emirates-nbd": "emiratesnbd.com",
  "qatar-national-bank": "qnb.com",
  "deutsche-bank-fra": "db.com",
  "bayer-fra": "bayer.com",
  "volkswagen-fra": "volkswagen.com",
  // New NYSE stocks
  "eli-lilly": "lilly.com",
  "goldman-sachs": "goldmansachs.com",
  "morgan-stanley": "morganstanley.com",
  "american-express": "americanexpress.com",
  "blackrock-inc": "blackrock.com",
  "caterpillar-inc": "caterpillar.com",
  "deere-company": "deere.com",
  "nextera-energy": "nexteraenergy.com",
  "lowes-companies": "lowes.com",
  "united-parcel-service": "ups.com",
  "union-pacific": "up.com",
  "medtronic-plc": "medtronic.com",
  "charles-schwab": "schwab.com",
  "cigna-group": "cigna.com",
  "automatic-data-processing": "adp.com",
  "stryker-corp": "stryker.com",
  "prologis-inc": "prologis.com",
  "american-tower": "americantower.com",
  "southern-company": "southerncompany.com",
  "duke-energy": "duke-energy.com",
  "colgate-palmolive": "colgatepalmolive.com",
  "altria-group": "altria.com",
  "sp-global": "spglobal.com",
  "intercontinental-exchange": "ice.com",
  // New Nasdaq stocks
  "lam-research": "lamresearch.com",
  "synopsys-inc": "synopsys.com",
  "cadence-design-systems": "cadence.com",
  "kla-corp": "kla.com",
  "regeneron-pharmaceuticals": "regeneron.com",
  "fortinet-inc": "fortinet.com",
  "moderna-inc": "modernatx.com",
  "crowdstrike-holdings": "crowdstrike.com",
  "workday-inc": "workday.com",
  "airbnb-inc": "airbnb.com",
  "mercadolibre-inc": "mercadolibre.com",
  "arm-holdings": "arm.com",
  "monster-beverage": "monsterbevcorp.com",
  "cintas-corp": "cintas.com",
  "charter-communications": "charter.com",
  "marvell-technology": "marvell.com",
  "idexx-laboratories": "idexx.com",
  "atlassian-corp": "atlassian.com",
  "zscaler-inc": "zscaler.com",
  "dexcom-inc": "dexcom.com",
  "biogen-inc": "biogen.com",
  "illumina-inc": "illumina.com",
  "enphase-energy": "enphase.com",
  "ansys-inc": "ansys.com",
  // New London stocks
  "experian": "experian.com",
  "tesco": "tesco.com",
  "standard-chartered": "sc.com",
  "intercontinental-hotels": "ihgplc.com",
  "reckitt-benckiser": "reckitt.com",
  "pearson": "pearson.com",
  "burberry-group": "burberryplc.com",
  // New European stocks
  "credit-agricole": "credit-agricole.com",
  "essilorluxottica": "essilorluxottica.com",
  "kering": "kering.com",
  "capgemini": "capgemini.com",
  "danone": "danone.com",
  "vinci": "vinci.com",
  "pernod-ricard": "pernod-ricard.com",
  "saint-gobain": "saint-gobain.com",
  "michelin": "michelin.com",
  "prosus": "prosus.com",
  "akzo-nobel": "akzonobel.com",
  "abn-amro": "abnamro.com",
  // New Asian stocks
  "catl": "catl.com",
  "boe-technology": "boe.com",
  "hikvision": "hikvision.com",
  "zte-corp": "zte.com.cn",
  "sf-holding": "sf-express.com",
};
