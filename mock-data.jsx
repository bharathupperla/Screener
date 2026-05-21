// Mock data + simulated scanner service for Momentum Matrix
// All data is for UI demonstration only — not real market data.

const NIFTY500_SAMPLE = [
  "RELIANCE.NS", "TATASTEEL.NS", "HDFCBANK.NS", "INFY.NS", "LT.NS",
  "TCS.NS", "ICICIBANK.NS", "AXISBANK.NS", "SBIN.NS", "HINDALCO.NS",
  "BHARTIARTL.NS", "MARUTI.NS", "BAJFINANCE.NS", "ADANIENT.NS", "WIPRO.NS",
];

const US_SAMPLE = ["VRT", "GEV", "JPM", "IBM", "NVDA", "MSFT", "AMD", "PLTR"];

// Top result cards / table rows — neutral language only
const MOCK_RESULTS = [
  {
    rank: 1,
    ticker: "VRT",
    name: "Vertiv Holdings",
    sector: "Power & Cooling Infra",
    price: 132.84,
    pe: 18.42,
    volRatio: 4.73,
    rsi: 71.4,
    momentum: 92,
    reason: "Strong volume expansion with durable RSI uptrend and disciplined valuation.",
    spark: [42, 45, 44, 48, 51, 50, 54, 58, 61, 60, 66, 71, 74, 78, 82],
  },
  {
    rank: 2,
    ticker: "GEV",
    name: "GE Vernova",
    sector: "Electrification",
    price: 218.06,
    pe: 19.71,
    volRatio: 3.91,
    rsi: 68.2,
    momentum: 86,
    reason: "Sustained accumulation across multiple sessions; RSI holding above neutral band.",
    spark: [50, 49, 52, 55, 54, 58, 62, 60, 64, 67, 69, 72, 70, 74, 78],
  },
  {
    rank: 3,
    ticker: "PLTR",
    name: "Palantir Technologies",
    sector: "Enterprise AI",
    price: 24.91,
    pe: 19.95,
    volRatio: 3.18,
    rsi: 63.7,
    momentum: 79,
    reason: "Relative volume above 3× session average with constructive momentum profile.",
    spark: [40, 42, 41, 45, 48, 47, 51, 54, 53, 56, 58, 60, 63, 65, 68],
  },
  {
    rank: 4,
    ticker: "HINDALCO.NS",
    name: "Hindalco Industries",
    sector: "Aluminum",
    price: 642.30,
    pe: 17.84,
    volRatio: 2.86,
    rsi: 61.2,
    momentum: 74,
    reason: "Volume confirmation alongside steady RSI improvement.",
    spark: [44, 46, 48, 47, 50, 52, 51, 54, 57, 56, 60, 62, 61, 64, 66],
  },
  {
    rank: 5,
    ticker: "AMD",
    name: "Advanced Micro Devices",
    sector: "Semiconductors",
    price: 168.42,
    pe: 19.28,
    volRatio: 2.41,
    rsi: 58.9,
    momentum: 68,
    reason: "Above-trend session volume; momentum profile remains positive.",
    spark: [52, 51, 54, 53, 55, 57, 56, 59, 60, 58, 62, 63, 61, 64, 65],
  },
  {
    rank: 6,
    ticker: "TATASTEEL.NS",
    name: "Tata Steel",
    sector: "Metals & Mining",
    price: 158.92,
    pe: 16.05,
    volRatio: 2.08,
    rsi: 55.1,
    momentum: 61,
    reason: "Meets all three filters; momentum profile near filter threshold.",
    spark: [48, 50, 49, 51, 50, 53, 52, 54, 55, 53, 56, 58, 56, 59, 60],
  },
];

const SUMMARY = {
  scanned: 500,
  volPass: 18,
  rsiPass: 12,
  pePass: 6,
  lastRefreshed: "2026-05-18 14:42:08 IST",
  cacheStatus: "Fresh",
  durationMs: 4380,
};

const LOADING_MESSAGES = [
  "Preparing market universe",
  "Analyzing volume expansion",
  "Calculating RSI momentum",
  "Applying valuation discipline",
  "Ranking candidates",
  "Building signal matrix",
  "Finalizing dashboard",
];

const MOCK_ERROR = {
  title: "Scan could not complete",
  message:
    "The screener received an unexpected response while assembling the market universe. Retry the scan or adjust your inputs.",
  code: "MM_E_UNIVERSE_TIMEOUT",
  detail:
    "TimeoutError: universe.fetch() exceeded 8000ms while resolving 500 constituents. Cached snapshot is older than allowed window. Stack: at MockScanner.run (mockScanner.ts:42)",
};

// Heatstrip data — universe distribution by sector for the dashboard ribbon
const SECTOR_HEAT = [
  { name: "Power Infra",      pass: 4, total: 28 },
  { name: "Semis",            pass: 3, total: 41 },
  { name: "Enterprise AI",    pass: 3, total: 22 },
  { name: "Metals",           pass: 2, total: 34 },
  { name: "Banks",            pass: 1, total: 58 },
  { name: "Energy",           pass: 1, total: 26 },
  { name: "Consumer",         pass: 2, total: 47 },
  { name: "Healthcare",       pass: 1, total: 39 },
  { name: "Industrials",      pass: 1, total: 45 },
];

window.MM_DATA = {
  NIFTY500_SAMPLE,
  US_SAMPLE,
  MOCK_RESULTS,
  SUMMARY,
  LOADING_MESSAGES,
  MOCK_ERROR,
  SECTOR_HEAT,
};
