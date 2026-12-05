/**
 * Reusable blog post metadata.
 *
 * This is the single source of truth for blog article metadata on ForexWizard.
 * To add a future article:
 *   1. Create the article page at src/app/blog/<slug>/page.tsx (full JSX content).
 *   2. Add a matching metadata entry to the `blogPosts` array below.
 *
 * The blog index (src/app/blog/page.tsx) reads this array to render article
 * cards, and each article page imports its own entry to drive Next.js metadata
 * + BlogPosting structured data, so titles/dates/canonicals stay consistent.
 */

export interface BlogPostAuthor {
  name: string;
  url: string;
}

export interface BlogPost {
  /** URL segment after /blog/. Must match the article folder name. */
  slug: string;
  /** SEO title (used in <title>, OG, Twitter, BlogPosting headline). */
  title: string;
  /** Meta description (used in meta, OG, Twitter, BlogPosting description). */
  description: string;
  /** Short summary shown on the blog index card. */
  cardDescription: string;
  /** Human-friendly publication date, e.g. "September 13, 2026". */
  displayDate: string;
  /** ISO 8601 publication timestamp (used in OG publishedTime + BlogPosting). */
  publishedAt: string;
  /** ISO 8601 last-modified timestamp (used in OG modifiedTime + BlogPosting). */
  modifiedAt: string;
  /** Author details (visible + structured data). */
  author: BlogPostAuthor;
  /** Site-relative OG/hero image path, e.g. "/blog/....jpg". */
  image: string;
  /** Descriptive alt text for the hero/OG image. */
  imageAlt: string;
  /** Topic tags shown on the card (also useful for future filtering). */
  tags: string[];
  /** Approximate reading time label, e.g. "8 min read". */
  readingTime: string;
  /**
   * When true, this post is consolidated into another authoritative page and
   * should be hidden from the blog index/listing. The page itself stays live
   * (static export) but its canonical points to the authoritative URL.
   */
  hidden?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "xauusd-weekly-forecast-december-7-11-2026",
    title: "XAUUSD Weekly Forecast Dec 7–11, 2026 | Gold, Fed & CPI",
    description:
      "XAUUSD weekly forecast for Dec 7–11, 2026: gold near $3,787 before the Fed decision and US CPI. Key levels, dot plot, CPI and GMT, CET, PKT times.",
    cardDescription:
      "Gold rose 3.6% last week to near $3,787 after a weak jobs report reversed an early drop. See XAUUSD levels, the Fed decision and dot plot, US CPI and GMT, CET and PKT times for Dec 7–11.",
    displayDate: "December 5, 2026",
    publishedAt: "2026-12-05T12:00:00+05:00",
    modifiedAt: "2026-12-05T22:13:40+05:00",
    author: {
      name: "Forex Wizard",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-december-7-11-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast December 7 to 11 2026 showing gold near 3787 with key support resistance levels ahead of the Fed decision, dot plot and US CPI",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "FOMC"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-november-23-27-2026",
    title: "XAUUSD Weekly Forecast Nov 23–27, 2026 | Gold Near $3,500",
    description:
      "XAUUSD weekly forecast for Nov 23–27, 2026: gold near $3,550 after its worst week in 8 months. Levels, US PCE, flash PMIs and GMT, CET, PKT times.",
    cardDescription:
      "Gold fell 8.6% last week to near $3,548, its lowest since September 2025, as hawkish Fed minutes, a strong dollar and a stock rout hit prices. See XAUUSD levels, US PCE, flash PMIs and GMT, CET and PKT times for Nov 23–27.",
    displayDate: "November 22, 2026",
    publishedAt: "2026-11-22T04:46:00+05:00",
    modifiedAt: "2026-11-22T04:46:00+05:00",
    author: {
      name: "Forex Wizard",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-november-23-27-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast November 23 to 27 2026 showing gold near 3550 after its worst week in eight months with key support resistance levels ahead of US PCE and flash PMIs",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "PCE"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-november-16-20-2026",
    title: "XAUUSD Weekly Forecast Nov 16–20, 2026 | Gold & Fed Minutes",
    description:
      "XAUUSD weekly forecast for Nov 16–20, 2026: gold near $3,880 after a one-year low. Key levels, retail sales, FOMC minutes, UK CPI and GMT, CET, PKT times.",
    cardDescription:
      "Gold closed near $3,880 after a one-year low of $3,852 as the dollar hit a 19-month high on Fed hike bets. See XAUUSD levels, FOMC minutes, US retail sales, UK CPI and GMT, CET and PKT times for Nov 16–20.",
    displayDate: "November 14, 2026",
    publishedAt: "2026-11-14T17:53:00+05:00",
    modifiedAt: "2026-11-14T17:53:00+05:00",
    author: {
      name: "Forex Wizard",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-november-16-20-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast November 16 to 20 2026 showing gold near 3880 after a one-year low with key support resistance levels ahead of FOMC minutes, US retail sales and UK CPI",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "FOMC"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-november-9-13-2026",
    title: "XAUUSD Weekly Forecast Nov 9–13, 2026 | Gold After Hot CPI",
    description:
      "XAUUSD weekly forecast for Nov 9–13, 2026, updated: gold falls below $4,000 after hot US CPI. Key levels, PPI, Fed hike odds and GMT, CET, PKT times.",
    cardDescription:
      "Gold fell below $4,000 after hot US CPI on Nov 10 and traded near $3,950 on Nov 12 with December Fed hike odds near 90%. Updated levels, PPI, GMT/CET/PKT times for Nov 9–13.",
    displayDate: "November 7, 2026",
    publishedAt: "2026-11-07T19:37:00+05:00",
    modifiedAt: "2026-11-12T16:56:00+05:00",
    author: {
      name: "Forex Wizard",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-november-9-13-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast November 9 to 13 2026 showing gold holding above 4000 with key support resistance levels ahead of US CPI and PPI",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "CPI"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-november-2-6-2026",
    title: "XAUUSD Weekly Forecast Nov 2–6, 2026 | Gold at 1-Year Low",
    description:
      "XAUUSD weekly forecast for Nov 2–6, 2026: gold hits a one-year low near $3,890. See key levels, NFP, ISM, BoE, Fed hike odds and PKT times.",
    cardDescription:
      "Gold hit a one-year low near $3,890 on Oct 30 as oil, ~5% yields and Fed hike bets hit metals. See XAUUSD levels, ISM, the US midterms, BoE and Friday's NFP for Nov 2–6.",
    displayDate: "October 31, 2026",
    publishedAt: "2026-10-31T01:40:00+05:00",
    modifiedAt: "2026-10-31T01:40:00+05:00",
    author: {
      name: "Forex Wizard",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-november-2-6-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast November 2 to 6 2026 showing gold at a one-year low with key support resistance levels ahead of US NFP, ISM, midterm elections and Bank of England catalysts",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "NFP"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-october-26-30-2026",
    title: "XAUUSD Weekly Forecast Oct 26–30, 2026 | Gold & Fed",
    description:
      "XAUUSD weekly forecast for October 26–30, 2026. Explore gold support, resistance, the Fed decision, PCE inflation and key trading scenarios.",
    cardDescription:
      "Gold fell ~3% to ~$3,994 in Oct 19–23 as hot CPI, strong data and oil fueled higher-for-longer bets. See XAUUSD levels, the Oct 28 FOMC decision, Oct 29 GDP + PCE and conditional scenarios for Oct 26–30.",
    displayDate: "October 24, 2026",
    publishedAt: "2026-10-24T12:07:00-04:00",
    modifiedAt: "2026-10-24T12:07:00-04:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-october-26-30-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast October 26 to 30 2026 showing gold key support resistance ahead of the FOMC decision with GDP and PCE catalysts",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "FOMC"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-october-19-23-2026",
    title: "XAUUSD Weekly Forecast Oct 19–23, 2026: Gold Levels After CPI",
    description:
      "XAUUSD weekly forecast for October 19–23, 2026. Explore gold support and resistance, post-CPI recovery, Fed expectations, key US data and trading scenarios.",
    cardDescription:
      "Gold rebounds after hot CPI. Kitco spot near $4,191 (Oct 16, intraday) after the Oct 14 selloff to ~$4,084. See XAUUSD key levels, China GDP, flash PMI, jobless claims and conditional scenarios for Oct 19–23.",
    displayDate: "October 16, 2026",
    publishedAt: "2026-10-16T19:55:00+05:00",
    modifiedAt: "2026-10-24T12:01:00-04:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-october-19-23-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast October 19 to 23 2026 showing gold key support resistance after CPI with China GDP and flash PMI catalysts",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "Post-CPI"],
    readingTime: "12 min read",
  },
  {
    slug: "us-cpi-october-14-2026-gold-xauusd",
    title: "US CPI October 14, 2026: Gold & XAUUSD Reaction",
    description:
      "US CPI rose to 3.7% in September 2026, sending gold lower. Explore the inflation results, XAUUSD reaction, US dollar strength and Fed outlook.",
    cardDescription:
      "September 2026 CPI hit 3.7% YoY (vs 3.6% forecast). Gold fell ~1.7% to ~$4,086 as the dollar and yields strengthened. Full analysis of the inflation data and XAUUSD impact.",
    displayDate: "October 14, 2026",
    publishedAt: "2026-10-14T19:45:00+05:00",
    modifiedAt: "2026-10-14T20:30:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/us-cpi-october-14-2026-gold-xauusd.jpg",
    imageAlt:
      "US CPI October 14 2026 gold XAUUSD reaction showing 3.7% headline inflation and the impact on gold prices, dollar and Treasury yields",
    tags: ["US CPI", "XAUUSD", "Gold", "Inflation"],
    readingTime: "8 min read",
  },
  {
    slug: "xauusd-weekly-forecast-october-12-16-2026",
    title: "XAUUSD Weekly Forecast Oct 12–16, 2026: CPI & Gold Levels",
    description:
      "XAUUSD weekly forecast for Oct 12–16, 2026: gold support and resistance, US CPI, PPI, retail sales, Fed Beige Book and bullish or bearish scenarios.",
    cardDescription:
      "Gold starts Oct 12–16 near $4,194 after rebounding from a two-month low near $4,066. See XAUUSD levels, US CPI, PPI, retail sales and conditional scenarios.",
    displayDate: "October 10, 2026",
    publishedAt: "2026-10-10T19:15:00+05:00",
    modifiedAt: "2026-10-10T19:15:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-october-12-16-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast October 12 to 16 2026 showing gold key support resistance with US CPI PPI retail sales and Fed Beige Book catalysts",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "US CPI"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-october-5-9-2026",
    title: "XAUUSD Weekly Forecast Oct 5–9, 2026: Gold Key Levels",
    description:
      "XAUUSD weekly forecast for Oct 5–9, 2026: gold support and resistance after NFP, ISM Services PMI, Fed minutes and key bullish or bearish scenarios.",
    cardDescription:
      "Gold enters October 5–9 near $4,140 after a 3.4% weekly drop and a weak +29K NFP. See XAUUSD support, resistance, FOMC minutes and conditional scenarios.",
    displayDate: "October 4, 2026",
    publishedAt: "2026-10-04T18:40:00+05:00",
    modifiedAt: "2026-10-04T18:40:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-october-5-9-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast October 5 to 9 2026 showing gold key support resistance after NFP with FOMC minutes and ISM Services PMI catalysts",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "FOMC Minutes"],
    readingTime: "11 min read",
  },
  {
    slug: "best-time-to-trade-forex",
    title: "Best Time to Trade Forex: Sessions, Overlaps & Pairs",
    description:
      "Learn the best time to trade Forex, major market sessions, London–New York overlap, active currency pairs and trading hours in Pakistan.",
    cardDescription:
      "Understand Forex trading sessions (Sydney, Tokyo, London, New York), session overlaps, active currency pairs by session, PKT trading hours and how to plan your trading day.",
    displayDate: "October 2, 2026",
    publishedAt: "2026-10-02",
    modifiedAt: "2026-10-02",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/best-time-to-trade-forex.jpg",
    imageAlt:
      "Best time to trade Forex showing major trading sessions Sydney Tokyo London New York and session overlaps",
    tags: ["Forex", "Trading Sessions", "Education", "Beginner"],
    readingTime: "12 min read",
  },
  {
    slug: "forex-risk-management-for-beginners",
    title: "Forex Risk Management for Beginners: Lot Size & Stop Loss",
    description:
      "Learn forex risk management for beginners, including position sizing, lot size, stop loss, leverage, margin, total exposure and practical risk examples.",
    cardDescription:
      "Learn how lot size, stop-loss distance, leverage, margin and total open exposure work together in a practical forex risk-management plan.",
    displayDate: "September 29, 2026",
    publishedAt: "2026-09-29",
    modifiedAt: "2026-09-29",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/forex-risk-management-for-beginners.jpg",
    imageAlt:
      "Forex risk management for beginners showing lot size stop loss and position risk",
    tags: ["Forex", "Risk Management", "Position Sizing", "Beginner"],
    readingTime: "13 min read",
  },
  {
    slug: "how-to-follow-forex-signals",
    title: "How to Follow Forex Signals: Entry Timing & Risk Guide",
    description:
      "Learn how to follow forex signals correctly, including entry ranges, late entries, stop loss, take profit, signal updates and when to skip a trade.",
    cardDescription:
      "Learn when to enter, when to skip and how to manage entry ranges, late forex signals, Stop Loss, Take Profit and signal updates.",
    displayDate: "September 27, 2026",
    publishedAt: "2026-09-27",
    modifiedAt: "2026-09-27",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/how-to-follow-forex-signals.jpg",
    imageAlt:
      "How to follow forex signals showing an entry range stop loss target and late-entry example",
    tags: ["Forex Signals", "Execution", "Risk Management", "Education"],
    readingTime: "11 min read",
  },
  {
    slug: "how-to-read-forex-signals",
    title: "How to Read Forex Signals: Entry, SL, TP & BE Explained",
    description:
      "Learn how to read forex signals step by step, including Buy/Sell, entry ranges, stop loss, TP1–TP4, break-even, late entries and common signal abbreviations.",
    cardDescription:
      "Learn how to read a forex signal step by step, including entry ranges, Stop Loss, TP1–TP4, break-even, late entries and common trading abbreviations.",
    displayDate: "September 27, 2026",
    publishedAt: "2026-09-27T10:00:00+05:00",
    modifiedAt: "2026-09-27T10:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/how-to-read-forex-signals.jpg",
    imageAlt:
      "How to read forex signals showing entry stop loss take profit and break-even terminology",
    tags: ["Forex Signals", "Beginner", "Education", "Risk Management"],
    readingTime: "12 min read",
  },
  {
    slug: "xauusd-weekly-forecast-september-28-october-2-2026",
    title: "XAUUSD Weekly Forecast Sep 28–Oct 2: Gold Key Levels",
    description:
      "XAUUSD weekly forecast for Sep 28–Oct 2, 2026 with gold key levels, support and resistance, PCE, ISM and Nonfarm Payrolls scenarios.",
    cardDescription:
      "Gold enters a major US data week below $4,300. See XAUUSD support and resistance plus PCE, ISM and Nonfarm Payrolls scenarios.",
    displayDate: "September 27, 2026",
    publishedAt: "2026-09-27T09:00:00+05:00",
    modifiedAt: "2026-09-27T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-forecast-sep-28-oct-2-2026.jpg",
    imageAlt:
      "XAUUSD weekly forecast September 28 to October 2 2026 showing gold key support resistance and US economic events",
    tags: ["XAUUSD", "Gold", "Weekly Forecast", "Nonfarm Payrolls"],
    readingTime: "10 min read",
  },
  {
    slug: "xauusd-fundamental-analysis",
    title: "XAUUSD Fundamental Analysis: What Moves Gold Prices?",
    description:
      "Learn XAUUSD fundamental analysis and how Fed policy, Treasury yields, the US dollar, inflation, jobs data and risk sentiment can influence gold prices.",
    cardDescription:
      "A deep evergreen guide to the macroeconomic forces behind gold — Federal Reserve policy, real yields, the US dollar, inflation, jobs data, geopolitics and how to combine fundamentals with technical analysis.",
    displayDate: "September 22, 2026",
    publishedAt: "2026-09-22T09:00:00+05:00",
    modifiedAt: "2026-09-22T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-fundamental-analysis.jpg",
    imageAlt:
      "XAUUSD fundamental analysis showing Federal Reserve, US dollar and Treasury yield factors affecting gold",
    tags: ["XAUUSD", "Gold", "Fundamental Analysis", "Macroeconomics"],
    readingTime: "14 min read",
  },
  {
    slug: "xauusd-weekly-outlook-september-21-25-2026",
    title: "XAUUSD Weekly Outlook: Gold Trading Plan Sep 21–25",
    description:
      "XAUUSD weekly outlook for September 21–25, 2026. Key gold support and resistance levels, market structure, economic events and trading scenarios.",
    cardDescription:
      "Key gold support and resistance zones, post-Fed market structure, PMI, new home sales and durable goods, plus bullish and bearish scenarios for the September 21–25 trading week.",
    displayDate: "September 20, 2026",
    publishedAt: "2026-09-20T09:00:00+05:00",
    modifiedAt: "2026-09-20T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-outlook-sep-21-25-2026.jpg",
    imageAlt:
      "XAUUSD weekly outlook September 21–25 2026 showing key gold support and resistance levels",
    tags: ["XAUUSD", "Gold", "Weekly Outlook", "Federal Reserve"],
    readingTime: "9 min read",
  },
  {
    slug: "xauusd-volatility-trading-sessions",
    title: "Why XAUUSD Volatility Changes by Trading Session",
    description:
      "Learn why XAUUSD volatility changes across Asian, London and New York sessions, and how liquidity, overlap and US data shape gold price action.",
    cardDescription:
      "Gold does not behave the same way throughout the day. Learn how liquidity, market participation and economic events change XAUUSD volatility across major trading sessions.",
    displayDate: "September 18, 2026",
    publishedAt: "2026-09-18T09:00:00+05:00",
    modifiedAt: "2026-09-18T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-volatility-trading-sessions.jpg",
    imageAlt:
      "XAUUSD volatility across Asian, London and New York trading sessions",
    tags: ["XAUUSD", "Gold", "Trading Sessions", "Volatility"],
    readingTime: "11 min read",
  },
  {
    slug: "xauusd-support-and-resistance",
    title: "XAUUSD Support and Resistance: How to Mark Key Levels",
    description:
      "Learn how to identify XAUUSD support and resistance, mark key gold levels, avoid false breakouts, and use market structure for better trade planning.",
    cardDescription:
      "Learn how to identify important support and resistance zones on XAUUSD and combine them with market structure, breakouts and retests.",
    displayDate: "September 15, 2026",
    publishedAt: "2026-09-15T09:00:00+05:00",
    modifiedAt: "2026-09-15T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-support-and-resistance.jpg",
    imageAlt:
      "XAUUSD support and resistance educational chart showing key gold trading zones",
    tags: ["XAUUSD", "Gold", "Support & Resistance", "Technical Analysis"],
    readingTime: "9 min read",
    // Consolidated into the authoritative /xauusd-support-resistance/ page.
    // Hidden from the blog index; canonical on the page points to the primary URL.
    hidden: true,
  },
  {
    slug: "xauusd-weekly-outlook-september-14-18-2026",
    title: "XAUUSD Weekly Outlook: Gold Trading Plan Sep 14–18",
    description:
      "XAUUSD weekly outlook for Sep 14–18, 2026, covering key gold levels, the Fed decision, US retail sales, and bullish and bearish scenarios.",
    cardDescription:
      "Key gold support and resistance levels, the September 16 Federal Reserve decision, US retail sales, and bullish/bearish scenarios for the September 14–18 trading week.",
    displayDate: "September 13, 2026",
    publishedAt: "2026-09-13T09:00:00+05:00",
    modifiedAt: "2026-09-13T09:00:00+05:00",
    author: {
      name: "ForexWizard Editorial Team",
      url: "https://forexwizard.online/about/",
    },
    image: "/blog/xauusd-weekly-outlook-sep-14-18-2026.jpg",
    imageAlt:
      "XAUUSD weekly outlook September 14–18 2026 showing key gold support and resistance levels",
    tags: ["XAUUSD", "Gold", "Weekly Outlook", "Federal Reserve"],
    readingTime: "8 min read",
  },
];

/** Look up a single blog post by slug. */
export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** All posts, newest first (array is already authored newest-first; kept explicit). */
export function getNewestBlogPosts(): BlogPost[] {
  return [...blogPosts];
}
