import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, MessageCircle, TrendingUp, TrendingDown,
  Calendar, AlertTriangle, CheckCircle2, BookOpen,
  LineChart, Layers, Activity, Minus, Coins,
} from "lucide-react";
import {
  FadeSection, FadeIn, HeroAnimation, PulsingGlow, StickyTelegramButton,
} from "@/components/fade-section";
import { CandlestickBackground } from "@/components/candlestick-background";
import { SiteFooter } from "@/components/site-footer";
import { getBlogPost } from "@/data/blog-posts";

const post = getBlogPost("xauusd-weekly-forecast-december-7-11-2026")!;
const CANONICAL = `https://forexwizard.online/blog/${post.slug}/`;
const IMAGE_URL = `https://forexwizard.online${post.image}`;
const IMAGE_BASE = post.image.replace(/\.jpg$/, "");
const HERO_WEBP_SRCSET = `${IMAGE_BASE}-640.webp 640w, ${IMAGE_BASE}-960.webp 960w, ${IMAGE_BASE}-1200.webp 1200w`;
const HERO_SIZES = "(max-width: 768px) 100vw, 768px";
const TELEGRAM_LINK = "https://t.me/ForexWizzz";

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  keywords: [
    "XAUUSD weekly forecast",
    "gold forecast this week",
    "XAUUSD analysis",
    "gold price prediction",
    "XAUUSD key levels",
    "gold price today",
    "Fed rate hike gold",
    "Fed decision gold forecast",
    "Fed dot plot gold",
    "XAUUSD support and resistance",
    "gold forecast December 2026",
    "Fed decision time UK",
    "FOMC decision time GMT",
    "FOMC decision time Pakistan",
    "US CPI time UK",
    "US CPI release time GMT",
    "US CPI time Pakistan",
    "gold price in euros",
    "gold price in pounds",
    "XAUEUR forecast",
    "XAUGBP forecast",
    "gold forecast UK",
    "XAUUSD forecast Europe",
    "gold forecast GMT time",
  ],
  authors: [{ name: post.author.name, url: post.author.url }],
  creator: "Forex Wizard",
  publisher: "Forex Wizard",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: post.title, description: post.description, type: "article",
    publishedTime: post.publishedAt, modifiedTime: post.modifiedAt,
    authors: [post.author.name], url: CANONICAL, siteName: "Forex Wizard",
    images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }],
  },
  twitter: {
    card: "summary_large_image", title: post.title, description: post.description,
    images: [post.image],
  },
};

const blogPostingStructuredData = {
  "@context": "https://schema.org", "@type": "Article",
  headline: "XAUUSD Weekly Forecast Dec 7–11, 2026: Gold Before the Fed Decision and US CPI",
  description: post.description, image: [IMAGE_URL],
  datePublished: post.publishedAt, dateModified: post.modifiedAt, mainEntityOfPage: CANONICAL,
  author: { "@type": "Organization", name: "Forex Wizard", url: post.author.url },
  publisher: {
    "@type": "Organization", name: "Forex Wizard", url: "https://forexwizard.online/",
    logo: { "@type": "ImageObject", url: "https://forexwizard.online/brand/forexwizard-logo.webp" },
  },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://forexwizard.online/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://forexwizard.online/blog/" },
    { "@type": "ListItem", position: 3, name: "XAUUSD Weekly Forecast Dec 7–11, 2026", item: CANONICAL },
  ],
};

const faqItems = [
  {
    q: "What is the XAUUSD forecast for December 7–11, 2026?",
    a: "Gold closed last week near $3,787, up about 3.6% on the week. Support is $3,740–$3,700, then $3,654–$3,630. Resistance is $3,800–$3,820 and $3,850–$3,870. The Fed decision on Wednesday and US CPI on Thursday are the key events. This is educational analysis, not a prediction.",
  },
  {
    q: "What time is the Fed decision in the UK, Europe, UAE, India and Pakistan?",
    a: "The Fed announces its decision on Wednesday, December 9 at 2:00 PM ET. That is 19:00 GMT in the UK, 20:00 CET in Europe, 23:00 in the UAE, 00:00 PKT on Thursday in Pakistan and 00:30 IST on Thursday in India. The press conference follows 30 minutes later.",
  },
  {
    q: "What time is US CPI in the UK, Europe, UAE, India and Pakistan?",
    a: "November CPI is released on Thursday, December 10 at 8:30 AM ET. That is 13:30 GMT in the UK, 14:30 CET in Europe, 17:30 in the UAE, 18:30 PKT in Pakistan and 19:00 IST in India. Weekly jobless claims come out at the same time.",
  },
  {
    q: "What is the gold price in euros and pounds this week?",
    a: "At Friday's closing exchange rates, gold was worth about €3,495 per ounce (EUR/USD near 1.0834) and about £2,916 per ounce (GBP/USD near 1.2988). These figures are calculated from XAUUSD and move with both gold and the exchange rates.",
  },
  {
    q: "Will gold go up or down after the Fed decision?",
    a: "It depends on the message. A 25 bp hike is already expected, so the dot plot and Chair Warsh's press conference matter most. A hawkish message could push gold lower, while a signal that the Fed is nearing a pause could support a further rebound. Expect sharp moves in both directions.",
  },
  {
    q: "Why did gold rise after the weak US jobs report?",
    a: "US payrolls fell by 6,000 in November against a forecast gain of about 90,000. That weakened the dollar and lowered Treasury yields, and traders trimmed bets on more hikes in 2027. A sell-off in cryptocurrencies also boosted safe-haven demand, and gold rose about $150 from its Friday low.",
  },
  {
    q: "What is the Fed dot plot and why does it matter for gold?",
    a: "The dot plot shows where each Fed official expects the interest rate to be at the end of the next few years. Traders use it to judge how many more hikes or cuts are likely. Higher expected rates tend to strengthen the dollar and pressure gold, while a lower rate path can support gold.",
  },
];

const faqPageStructuredData = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question", name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

function TelegramCTA({ text, variant = "primary", className = "" }: { text: string; variant?: "primary" | "secondary" | "gold"; className?: string }) {
  const base = "inline-flex items-center justify-center gap-2 font-bold text-base md:text-lg rounded-xl px-6 py-3.5 md:px-8 md:py-4 transition-all duration-250 cursor-pointer no-underline select-none";
  const variants: Record<string, string> = {
    primary: "bg-trading-green text-trading-dark glow-green hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(0,217,128,0.5)] active:scale-95",
    gold: "bg-trading-gold text-trading-dark glow-gold hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(255,212,59,0.5)] active:scale-95",
    secondary: "glass-strong text-trading-green border border-trading-green/30 hover:bg-trading-green/10 hover:scale-[1.03] active:scale-95",
  };
  return <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}><MessageCircle className="w-5 h-5" />{text}<ArrowRight className="w-4 h-4" /></a>;
}

const supportResistanceTable = [
  { type: "Resistance 4", zone: "$3,925–$3,960", why: "Mid-November high area and a major recovery target", tone: "green" as const },
  { type: "Resistance 3", zone: "$3,850–$3,870", why: "Former one-year-low zone, broken on Nov 18, and the Oct 30 low", tone: "green" as const },
  { type: "Resistance 2", zone: "$3,800–$3,820", why: "Round number and the first major test above Friday's high", tone: "green" as const },
  { type: "Resistance 1", zone: "$3,790–$3,800", why: "Friday's high area", tone: "green" as const },
  { type: "Current price", zone: "~$3,787", why: "Spot gold near Friday's close", tone: "muted" as const },
  { type: "Support 1", zone: "$3,730–$3,740", why: "Thursday's close and the area gold reclaimed after the jobs report", tone: "gold" as const },
  { type: "Support 2", zone: "~$3,700", why: "Psychological level", tone: "gold" as const },
  { type: "Support 3", zone: "$3,654–$3,630", why: "Nov 27 close and Friday's pre-data low", tone: "gold" as const },
  { type: "Support 4", zone: "$3,500–$3,520", why: "Round number and the Nov 20 low zone", tone: "gold" as const },
  { type: "Support 5", zone: "~$3,426", why: "Nov 25 low and the lowest price since August 2025", tone: "gold" as const },
];

const goldEurGbpTable = [
  { xauusd: "$3,870", eur: "~€3,572", gbp: "~£2,980" },
  { xauusd: "$3,820", eur: "~€3,526", gbp: "~£2,941" },
  { xauusd: "$3,787 (Friday close)", eur: "~€3,495", gbp: "~£2,916" },
  { xauusd: "$3,740", eur: "~€3,452", gbp: "~£2,880" },
  { xauusd: "$3,700", eur: "~€3,415", gbp: "~£2,849" },
  { xauusd: "$3,630", eur: "~€3,351", gbp: "~£2,795" },
];

const economicCalendar: { day: string; event: string; et: string; gmt: string; cet: string; gst: string; pkt: string; ist: string; key?: boolean }[] = [
  { day: "Mon, Dec 7", event: "Eurozone Q3 GDP (final) and employment", et: "05:00", gmt: "10:00", cet: "11:00", gst: "14:00", pkt: "15:00", ist: "15:30" },
  { day: "Tue, Dec 8", event: "US trade balance (Oct)", et: "08:30", gmt: "13:30", cet: "14:30", gst: "17:30", pkt: "18:30", ist: "19:00" },
  { day: "Wed, Dec 9", event: "Fed decision, statement and new projections (dot plot)", et: "14:00", gmt: "19:00", cet: "20:00", gst: "23:00", pkt: "00:00 (Thu)", ist: "00:30 (Thu)", key: true },
  { day: "Wed, Dec 9", event: "Fed Chair Warsh press conference", et: "14:30", gmt: "19:30", cet: "20:30", gst: "23:30", pkt: "00:30 (Thu)", ist: "01:00 (Thu)", key: true },
  { day: "Thu, Dec 10", event: "Swiss National Bank decision", et: "03:30", gmt: "08:30", cet: "09:30", gst: "12:30", pkt: "13:30", ist: "14:00" },
  { day: "Thu, Dec 10", event: "US CPI inflation (Nov) and weekly jobless claims", et: "08:30", gmt: "13:30", cet: "14:30", gst: "17:30", pkt: "18:30", ist: "19:00", key: true },
  { day: "Fri, Dec 11", event: "US government funding deadline: funding expires unless Congress acts. A lapse could disrupt affected federal services from December 12.", et: "n/a", gmt: "n/a", cet: "n/a", gst: "n/a", pkt: "n/a", ist: "n/a" },
];

const releaseTimeByCountry = [
  { city: "New York, Washington, Toronto", tz: "EST (UTC−5)", t830: "8:30 AM", t200: "2:00 PM" },
  { city: "Chicago, Dallas", tz: "CST (UTC−6)", t830: "7:30 AM", t200: "1:00 PM" },
  { city: "London, Dublin, Lisbon (UK / Ireland / Portugal)", tz: "GMT (UTC+0)", t830: "1:30 PM", t200: "7:00 PM" },
  { city: "Paris, Berlin, Frankfurt, Madrid, Rome, Zurich", tz: "CET (UTC+1)", t830: "2:30 PM", t200: "8:00 PM" },
  { city: "Lagos (Nigeria)", tz: "WAT (UTC+1)", t830: "2:30 PM", t200: "8:00 PM" },
  { city: "Athens, Cairo, Johannesburg", tz: "EET / SAST (UTC+2)", t830: "3:30 PM", t200: "9:00 PM" },
  { city: "Istanbul, Riyadh, Doha, Nairobi, Moscow", tz: "UTC+3", t830: "4:30 PM", t200: "10:00 PM" },
  { city: "Dubai, Abu Dhabi, Muscat (UAE / Oman)", tz: "GST (UTC+4)", t830: "5:30 PM", t200: "11:00 PM" },
  { city: "Karachi, Lahore, Islamabad (Pakistan)", tz: "PKT (UTC+5)", t830: "6:30 PM", t200: "12:00 AM (next day)" },
  { city: "Mumbai, Delhi (India)", tz: "IST (UTC+5:30)", t830: "7:00 PM", t200: "12:30 AM (next day)" },
  { city: "Dhaka (Bangladesh)", tz: "UTC+6", t830: "7:30 PM", t200: "1:00 AM (next day)" },
  { city: "Bangkok, Jakarta", tz: "UTC+7", t830: "8:30 PM", t200: "2:00 AM (next day)" },
  { city: "Singapore, Hong Kong, Kuala Lumpur, Manila, Perth", tz: "UTC+8", t830: "9:30 PM", t200: "3:00 AM (next day)" },
  { city: "Tokyo, Seoul", tz: "UTC+9", t830: "10:30 PM", t200: "4:00 AM (next day)" },
  { city: "Sydney, Melbourne", tz: "AEDT (UTC+11)", t830: "12:30 AM (next day)", t200: "6:00 AM (next day)" },
];

const tocItems = [
  { href: "#quick-answer", label: "Quick Answer" },
  { href: "#key-takeaways", label: "Key takeaways" },
  { href: "#forecast-review", label: "How our last forecast played out" },
  { href: "#last-week-recap", label: "The last two weeks recap" },
  { href: "#why-gold-moved", label: "Why gold moved" },
  { href: "#support-resistance", label: "Support and resistance levels" },
  { href: "#gold-in-eur-gbp", label: "Gold price in euros and pounds" },
  { href: "#economic-calendar", label: "Economic calendar (GMT, CET, PKT)" },
  { href: "#time-by-country", label: "Release times by country" },
  { href: "#scenarios", label: "Bullish, bearish and range scenarios" },
  { href: "#risk-plan", label: "Risk plan for Fed week" },
  { href: "#faq", label: "FAQ" },
];

const continueLearning = [
  { href: "/xauusd-support-resistance/", title: "XAUUSD Support and Resistance", desc: "How to identify important gold support and resistance zones for clearer trade planning.", icon: <Layers className="w-7 h-7 text-trading-gold" />, accent: "from-trading-gold/10 to-transparent" },
  { href: "/blog/xauusd-weekly-forecast-november-23-27-2026/", title: "Previous Weekly Forecast (Nov 23–27)", desc: "Our previous forecast covering the selloff toward $3,500, US PCE and the Thanksgiving-week rebound.", icon: <LineChart className="w-7 h-7 text-trading-gold" />, accent: "from-trading-gold/10 to-transparent" },
  { href: "/blog/xauusd-fundamental-analysis/", title: "XAUUSD Fundamental Analysis", desc: "How the Fed, real yields and the dollar drive gold prices over time.", icon: <Activity className="w-7 h-7 text-trading-green" />, accent: "from-trading-green/10 to-transparent" },
  { href: "/xauusd-lot-size/", title: "XAUUSD Lot Size Calculator", desc: "Work out the lot size that fits your stop-loss distance and account risk before trading volatile gold.", icon: <Coins className="w-7 h-7 text-trading-green" />, accent: "from-trading-green/10 to-transparent" },
];

export default function WeeklyForecastDec7Dec11Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageStructuredData) }} />

      <header className="relative z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold text-foreground tracking-tight no-underline hover:text-trading-green transition-colors">
            <img src="/brand/forexwizard-logo.webp" alt="ForexWizard logo" width={44} height={44} loading="eager" decoding="async" className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-lg object-cover" />
            Forex Wizard
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/forex-signals/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline hidden sm:block">Forex Signals</Link>
            <Link href="/gold-signals/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline hidden sm:block">Gold Signals</Link>
            <Link href="/xauusd-analysis/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline hidden sm:block">XAUUSD Analysis</Link>
            <Link href="/blog/" className="text-sm font-medium text-trading-gold hover:text-trading-gold/80 transition-colors no-underline">Blog</Link>
            <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-trading-green hover:text-trading-green/80 transition-colors no-underline">Join on Telegram</a>
          </nav>
        </div>
      </header>

      <main className="min-h-screen bg-trading-dark text-foreground overflow-x-hidden">
        {/* HERO */}
        <section className="relative px-4 py-16 md:py-24 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-trading-gold/5 rounded-full blur-[120px] pointer-events-none" />
          <CandlestickBackground />
          <HeroAnimation className="relative z-10 max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground/80 mb-6 flex-wrap">
              <Link href="/" className="hover:text-trading-green transition-colors no-underline">Home</Link>
              <span className="text-muted-foreground/40">/</span>
              <Link href="/blog/" className="hover:text-trading-green transition-colors no-underline">Blog</Link>
              <span className="text-muted-foreground/40">/</span>
              <span className="text-foreground/80">XAUUSD Weekly Forecast Dec 7–11</span>
            </nav>
            <FadeIn delay={0.15} className="inline-flex">
              <span className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6 text-sm text-trading-gold">
                <Calendar className="w-4 h-4" />XAUUSD Weekly Forecast · Dec 7–11, 2026
              </span>
            </FadeIn>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
              <span className="text-foreground">XAUUSD Weekly Forecast Dec 7–11, 2026: Gold Before the Fed Decision and US CPI</span>
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground/80 mb-8">
              By the Forex Wizard Team · Published December 5, 2026 · Data through Friday&apos;s close (Dec 4) · 12 min read
            </p>
            <FadeIn delay={0.3} className="mb-8">
              <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
                <picture>
                  <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes={HERO_SIZES} />
                  <img src={post.image} alt={post.imageAlt} width={1200} height={630} className="w-full h-auto block" loading="eager" fetchPriority="high" />
                </picture>
              </div>
            </FadeIn>
            <p className="text-sm text-muted-foreground/80 mb-8 italic">
              This article is educational market analysis, not financial advice or a trading signal. Prices are spot XAUUSD unless stated, and levels may differ by $10–$20 between brokers. Gold is moving unusually fast, so treat every level with extra caution.
            </p>
          </HeroAnimation>
        </section>

        {/* QUICK ANSWER + TOC */}
        <FadeSection className="py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div id="quick-answer" className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-trading-gold/50 mb-6">
              <h2 className="text-xl md:text-2xl font-extrabold mb-4">
                <span className="text-foreground">Quick Answer: </span>
                <span className="text-trading-gold text-glow-gold">Gold Forecast This Week</span>
              </h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed font-medium mb-4">
                <strong>Gold (XAUUSD) closed Friday near $3,787, up about 3.6% on the week for a second straight weekly gain, after a weak US jobs report (−6,000) reversed an early $100 drop. For Dec 7–11, support is $3,740–$3,700, then $3,654–$3,630. Resistance is $3,800–$3,820 and $3,850–$3,870. The Fed decision (Wednesday, 19:00 GMT / 20:00 CET / 00:00 PKT Thursday) and US CPI (Thursday, 13:30 GMT / 14:30 CET / 18:30 PKT) are the key events.</strong>
              </p>
              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-sm font-bold text-foreground mb-3">In this article:</p>
                <nav aria-label="Table of contents" className="flex flex-wrap gap-x-5 gap-y-2">
                  {tocItems.map(item => (
                    <a key={item.href} href={item.href} className="text-sm text-trading-green hover:text-trading-green/80 underline underline-offset-2 transition-colors">{item.label}</a>
                  ))}
                </nav>
              </div>
            </div>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              This XAUUSD weekly forecast covers the December 7–11, 2026 trading week. Gold has rebounded about 10% from its November 25 low and posted two straight weekly gains, but the bigger picture is still a market far below its January record. This week brings the Fed&apos;s last decision of 2026, with a new set of rate projections (the &quot;dot plot&quot;), followed one day later by the November US CPI report. Because the Fed decides before it sees the CPI data, the market could reprice quickly. UK and European readers will also find gold in euros and pounds and every release in local time below.
            </p>
          </div>
        </FadeSection>

        {/* KEY TAKEAWAYS */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div id="key-takeaways" className="glass-strong rounded-2xl p-6 md:p-8 gradient-border">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">Gold Price Forecast This Week: </span>
                <span className="text-trading-gold text-glow-gold">Key Takeaways</span>
              </h2>
              <ul className="space-y-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Price:</strong> Spot gold closed Friday near $3,787. It fell about $100 to $3,630 before the jobs report, then reversed and rose roughly $150 after it.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Performance:</strong> Gold gained about 3.6% last week from $3,654, its second straight weekly gain. It is about 10% above the November 25 low of $3,426, about 12% lower in 2026 and roughly a third below its January record near $5,595.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Jobs report:</strong> Nonfarm payrolls fell 6,000 in November against a forecast of about +90,000, and September and October were revised down by a combined 78,000. Unemployment fell to 4.0% because the labor force shrank, and wages rose 0.2%. The survey&apos;s response rate was low (about 57%), which adds noise.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Fed:</strong> Rates are at 3.75%–4.00%. A 25 bp hike to 4.00%–4.25% on Wednesday is still the base case. Markets still expected a quarter-point hike on December 9 after Friday&apos;s payrolls report. The jobs miss reduced expectations for more hikes in 2027.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Dollar and yields:</strong> The dollar index closed near 104.9 after hitting a 21-month high of 105.31, and had its sixth straight weekly gain, the longest in about two years. The 10-year Treasury yield is near 5.0%.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Currencies and gold in EUR/GBP:</strong> EUR/USD closed near 1.0834 and GBP/USD near 1.2988. Gold was about €3,495 and £2,916 per ounce.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">Key levels:</strong> Support is $3,740–$3,700, then $3,654–$3,630 and $3,500–$3,520. Resistance is $3,800–$3,820, $3,850–$3,870 and $3,925–$3,960.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-trading-green shrink-0 mt-1" /><span><strong className="text-foreground/90">This week&apos;s events:</strong> Eurozone GDP (Mon), Fed decision, dot plot and press conference (Wed), Swiss National Bank and US CPI (Thu) and the US government funding deadline (Fri).</span></li>
              </ul>
            </div>
          </div>
        </FadeSection>

        {/* FORECAST REVIEW */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div id="forecast-review" className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-trading-green/40">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">How Our Last Forecast Played Out</span>
              </h2>
              <div className="space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Our{" "}
                  <Link href="/blog/xauusd-weekly-forecast-november-23-27-2026/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">Nov 23–27 weekly forecast</Link>{" "}
                  described two paths. The bearish path said hot PCE or GDP data and a hawkish Fed could push gold below $3,513–$3,500 toward $3,450–$3,475 and about $3,400. The bullish path said gold could rebound from oversold levels, reclaim $3,575–$3,590 and then climb toward $3,625–$3,650 and $3,685–$3,725.
                </p>
                <p>
                  Both played out in sequence. On Wednesday, November 25, core PCE came in at 3.3% and third-quarter GDP was revised up to 4.3%. Gold fell to about $3,426, just below our $3,450–$3,475 zone and close to the $3,400 reference, then recovered more than $150 the same day. By Friday, November 27 it had closed near $3,654, above $3,625–$3,650, and it moved through $3,685–$3,725 the following week. We did not publish a forecast for November 30–December 4, so the recap below covers both weeks. Levels are reference zones, not guarantees, and markets do not always follow a plan this closely.
                </p>
              </div>
            </div>
          </div>
        </FadeSection>

        {/* LAST TWO WEEKS RECAP */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border">
              <h2 id="last-week-recap" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">What Happened to Gold in the Last Two Weeks (Nov 23–Dec 4)?</span>
              </h2>
              <div className="space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground/90">Nov 23–25:</strong> A rebound in tech stocks lifted gold about 2.7% on Monday, but it slid back on Tuesday. On Wednesday, third-quarter GDP was revised up to 4.3% from 3.4%, headline PCE inflation was 3.8% and core PCE rose to 3.3% year-on-year, above the 3.2% forecast. Gold fell to about $3,426, its lowest level since August 2025 and its first break below $3,500 since September 2025. It then rebounded more than $150 as tech stocks recovered and closed near $3,588.
                </p>
                <p>
                  <strong className="text-foreground/90">Nov 26–30:</strong> US markets were closed for Thanksgiving. Gold closed Friday, November 27 near $3,654, a weekly gain of about 3%. It ended November near $3,627, down about 6.4% for the month.
                </p>
                <p>
                  <strong className="text-foreground/90">Dec 1–3:</strong> Gold climbed through the week and rose about 2% on Thursday to close near $3,733, helped by lower jobless claims and a stable stock market.
                </p>
                <p>
                  <strong className="text-foreground/90">Friday, Dec 4:</strong> Gold fell about $100 to $3,630 before the jobs report. Nonfarm payrolls then came in at −6,000, the dollar and Treasury yields dipped, and a sell-off in cryptocurrencies added safe-haven demand. Gold reversed and closed near $3,787 after trading as high as roughly $3,790, according to InvestingLive&apos;s late-Friday wrap. For the earlier part of this move, see our{" "}
                  <Link href="/blog/xauusd-weekly-forecast-november-16-20-2026/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">Nov 16–20 weekly forecast</Link>{" "}
                  and our{" "}
                  <Link href="/blog/us-cpi-october-14-2026-gold-xauusd/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">US CPI October 14 gold analysis</Link>.
                </p>
              </div>
            </div>
          </div>
        </FadeSection>

        {/* WHY GOLD MOVED */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border">
              <h2 id="why-gold-moved" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">Why Did Gold Move? The Main Drivers</span>
              </h2>
              <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">1. An oversold rebound after a deep selloff</h3>
                  <p>Gold had fallen about 9% in one week in November and touched a one-year low on November 25. Bargain hunting, a recovery in tech stocks and short covering drove a rebound of about 10% over the next ten days.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">2. A weak jobs report cooled the 2027 outlook</h3>
                  <p>November payrolls fell 6,000 and earlier months were revised down by 78,000. The dollar and Treasury yields dipped, and traders trimmed bets on further hikes in 2027. Fed hike pricing for this week barely changed, so the effect on gold came from the outlook beyond December. Some economists urged caution, noting that November&apos;s survey response rate was low and that the figure may be revised.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">3. The Fed is still raising rates</h3>
                  <p>Third-quarter GDP growth of 4.3%, core PCE inflation of 3.3% (the highest since 2023) and a 4.0% unemployment rate keep the Fed on a tightening path. A 25 bp hike on Wednesday is the base case. Higher rates raise the opportunity cost of holding gold, which pays no interest.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">4. A strong but slightly softer dollar</h3>
                  <p>The dollar index hit a 21-month high on Friday before pulling back after the jobs data, and it is still on its sixth straight weekly gain. The euro touched its lowest level since April 2025 and sterling a 20-month low during the week. A strong dollar makes gold more expensive for buyers in other currencies.</p>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">5. Equity and crypto volatility</h3>
                  <p>In November, an equity rout forced selling in gold. On Friday, a crypto sell-off supported gold as a safe haven. The relationship between gold and risk assets has been unstable, which is why moves have been so sharp in both directions. Read our guide to{" "}
                    <Link href="/blog/xauusd-fundamental-analysis/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">XAUUSD fundamental analysis</Link>{" "}
                    to see how the Fed, real yields and the dollar drive gold.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>

        {/* SUPPORT AND RESISTANCE */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="support-resistance" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
              <span className="text-foreground">XAUUSD Support and Resistance Levels for </span>
              <span className="text-trading-gold text-glow-gold">Dec 7–11</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              Levels come from recent price action and may differ by $10–$20 between brokers. Treat them as zones, not exact lines. For how to mark these zones yourself, see our guide to{" "}
              <Link href="/xauusd-support-resistance/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">XAUUSD support and resistance</Link>.
            </p>
            <div className="hidden md:block glass-strong rounded-2xl overflow-hidden gradient-border">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-white/10">
                  <th className="text-left p-4 font-bold text-foreground">Type</th>
                  <th className="text-left p-4 font-bold text-foreground">Zone</th>
                  <th className="text-left p-4 font-bold text-foreground">Why it matters</th>
                </tr></thead>
                <tbody>
                  {supportResistanceTable.map(row => (
                    <tr key={row.type} className={`border-b border-white/5 last:border-0 ${row.type === "Current price" ? "bg-trading-gold/5" : ""}`}>
                      <td className="p-4 align-top font-medium text-foreground">{row.type}</td>
                      <td className="p-4 align-top"><span className={row.tone === "gold" ? "font-bold text-trading-gold" : row.tone === "green" ? "font-bold text-trading-green" : "font-bold text-muted-foreground"}>{row.zone}</span></td>
                      <td className="p-4 text-muted-foreground align-top">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="md:hidden space-y-4">
              {supportResistanceTable.map(row => (
                <div key={row.type} className="glass-strong rounded-2xl p-5 gradient-border">
                  <p className="text-xs text-muted-foreground mb-1">{row.type}</p>
                  <p className={`text-2xl font-extrabold mb-2 ${row.tone === "gold" ? "text-trading-gold" : row.tone === "green" ? "text-trading-green" : "text-muted-foreground"}`}>{row.zone}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{row.why}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground/90">Technical read:</strong> Gold has rebounded about 10% from its November 25 low and made two weekly gains, but it remains in a long-term downtrend and is far below its January record. Friday&apos;s reversal, a fall of about $100 before the jobs report followed by a rebound of roughly $150, shows that buyers and sellers are both active. As long as gold holds above $3,700, the recovery stays intact. A close above $3,850–$3,870 would be the first sign of a larger trend change. A drop below $3,630 would put $3,500 back in play.
              </p>
              <p>
                <strong className="text-foreground/90">Weekend gap risk:</strong> News over the weekend on the Fed, tariffs, tech stocks or the US budget can cause a gap at the Sunday market open. Check spreads and prices before placing any order in the first hour of the week.
              </p>
            </div>
          </div>
        </FadeSection>

        {/* GOLD IN EUR/GBP */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div id="gold-in-eur-gbp" className="glass-strong rounded-2xl p-6 md:p-8 gradient-border">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
                <span className="text-foreground">Gold Price in </span>
                <span className="text-trading-gold text-glow-gold">Euros and Pounds</span>
                <span className="text-foreground"> (XAUEUR and XAUGBP)</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                Gold is priced in US dollars, so its price in euros and pounds depends on XAUUSD and the exchange rate. At Friday&apos;s closing rates (EUR/USD near 1.0834 and GBP/USD near 1.2988), gold was worth about €3,495 and £2,916 per ounce. These are calculated figures, not broker quotes.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                Gold rose about 3.6% last week in dollars, and by roughly 4.5% in both euros and pounds, because both currencies fell against the dollar. EUR/USD dropped 0.8% on the week to touch its lowest since April 2025, and GBP/USD fell 0.9% to a 20-month low near 1.2940 during the week. Both the ECB and the Bank of England meet on December 17, and ECB policymaker Joachim Nagel said on Friday that more tightening may be needed.
              </p>
              <div className="hidden md:block glass rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-white/10">
                    <th className="text-left p-4 font-bold text-foreground">XAUUSD level</th>
                    <th className="text-left p-4 font-bold text-foreground">In euros (EUR/USD 1.0834)</th>
                    <th className="text-left p-4 font-bold text-foreground">In pounds (GBP/USD 1.2988)</th>
                  </tr></thead>
                  <tbody>
                    {goldEurGbpTable.map(row => (
                      <tr key={row.xauusd} className={`border-b border-white/5 last:border-0 ${row.xauusd.includes("Friday close") ? "bg-trading-gold/5" : ""}`}>
                        <td className="p-4 align-top font-medium text-foreground">{row.xauusd}</td>
                        <td className="p-4 align-top font-bold text-trading-green">{row.eur}</td>
                        <td className="p-4 align-top font-bold text-trading-gold">{row.gbp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="md:hidden space-y-3">
                {goldEurGbpTable.map(row => (
                  <div key={row.xauusd} className="glass rounded-xl p-4">
                    <p className="text-sm font-bold text-foreground mb-2">{row.xauusd}</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-muted-foreground/70 block">Euros</span><span className="text-trading-green font-bold">{row.eur}</span></div>
                      <div><span className="text-muted-foreground/70 block">Pounds</span><span className="text-trading-gold font-bold">{row.gbp}</span></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mt-5">
                The euro and pound values shift whenever EUR/USD or GBP/USD move, so recalculate before you trade. If the Fed strengthens the dollar, gold could fall more in dollar terms than in euros or pounds. The local-currency outcome depends on both XAUUSD and the exchange rate.
              </p>
            </div>
          </div>
        </FadeSection>

        {/* ECONOMIC CALENDAR */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 id="economic-calendar" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3">
              <span className="text-foreground">Economic Calendar This Week: </span>
              <span className="text-trading-gold text-glow-gold">Dec 7–11, 2026 (ET, GMT, CET and PKT)</span>
            </h2>
            <p className="text-sm text-muted-foreground/80 mb-6 leading-relaxed">
              <strong className="text-foreground/90">Time zones this week:</strong> There are no clock changes. New York is on EST, the UK is on GMT and Central Europe is on CET. New York is 5 hours behind London, 6 hours behind Central Europe and 10 hours behind Pakistan. So 8:30 AM ET = 13:30 GMT = 14:30 CET = 18:30 PKT, and 2:00 PM ET = 19:00 GMT = 20:00 CET = 00:00 PKT (next day). <strong className="text-foreground/90">The Fed decision arrives at midnight in Pakistan and at 00:30 in India.</strong>
            </p>
            <div className="hidden md:block glass-strong rounded-2xl overflow-hidden gradient-border">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[900px]">
                  <thead><tr className="border-b border-white/10">
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">Day</th>
                    <th className="text-left p-3 font-bold text-foreground">Event</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">New York (ET)</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">UK (GMT)</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">Europe (CET)</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">UAE (GST)</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">Pakistan (PKT)</th>
                    <th className="text-left p-3 font-bold text-foreground whitespace-nowrap">India (IST)</th>
                  </tr></thead>
                  <tbody>
                    {economicCalendar.map((row, i) => (
                      <tr key={i} className={`border-b border-white/5 last:border-0 ${row.key ? "bg-trading-gold/5" : ""}`}>
                        <td className="p-3 text-muted-foreground align-top whitespace-nowrap">{row.day}</td>
                        <td className={`p-3 align-top text-foreground ${row.key ? "font-bold" : "font-medium"}`}>{row.event}</td>
                        <td className="p-3 text-foreground/90 align-top">{row.et}</td>
                        <td className="p-3 text-foreground/90 align-top">{row.gmt}</td>
                        <td className="p-3 text-foreground/90 align-top">{row.cet}</td>
                        <td className="p-3 text-foreground/90 align-top">{row.gst}</td>
                        <td className="p-3 text-foreground/90 align-top font-medium">{row.pkt}</td>
                        <td className="p-3 text-foreground/90 align-top">{row.ist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="md:hidden space-y-4">
              {economicCalendar.map((row, i) => (
                <div key={i} className={`glass-strong rounded-2xl p-5 gradient-border ${row.key ? "border-l-4 border-l-trading-gold/50" : ""}`}>
                  <p className="text-xs text-muted-foreground mb-1">{row.day}</p>
                  <p className="text-base font-bold text-foreground mb-3">{row.event}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><span className="text-muted-foreground/70 block">New York (ET)</span><span className="text-foreground/90">{row.et}</span></div>
                    <div><span className="text-muted-foreground/70 block">UK (GMT)</span><span className="text-foreground/90">{row.gmt}</span></div>
                    <div><span className="text-muted-foreground/70 block">Europe (CET)</span><span className="text-foreground/90">{row.cet}</span></div>
                    <div><span className="text-muted-foreground/70 block">UAE (GST)</span><span className="text-foreground/90">{row.gst}</span></div>
                    <div><span className="text-muted-foreground/70 block">Pakistan (PKT)</span><span className="text-foreground/90 font-medium">{row.pkt}</span></div>
                    <div><span className="text-muted-foreground/70 block">India (IST)</span><span className="text-foreground/90">{row.ist}</span></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground/80 italic mt-4">
              Release times follow each agency&apos;s usual schedule, so check your platform&apos;s calendar before the event.
            </p>

            {/* Release Time by Country sub-table */}
            <div id="time-by-country" className="mt-10">
              <h3 className="text-xl md:text-2xl font-extrabold text-foreground mb-4">US Data Release Times by Country (8:30 AM ET and 2:00 PM ET)</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                Use this table for US CPI and jobless claims (Thursday, 8:30 AM New York time) and the Fed decision (Wednesday, 2:00 PM New York time). The press conference follows 30 minutes later.
              </p>
              <div className="hidden md:block glass-strong rounded-2xl overflow-hidden gradient-border">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[700px]">
                    <thead><tr className="border-b border-white/10">
                      <th className="text-left p-4 font-bold text-foreground">City / region</th>
                      <th className="text-left p-4 font-bold text-foreground whitespace-nowrap">Time zone</th>
                      <th className="text-left p-4 font-bold text-foreground whitespace-nowrap">Local time of the 8:30 AM ET release</th>
                      <th className="text-left p-4 font-bold text-foreground whitespace-nowrap">Local time of the 2:00 PM ET release (Fed decision)</th>
                    </tr></thead>
                    <tbody>
                      {releaseTimeByCountry.map((row, i) => (
                        <tr key={i} className="border-b border-white/5 last:border-0">
                          <td className="p-4 align-top font-medium text-foreground">{row.city}</td>
                          <td className="p-4 text-foreground/90 align-top whitespace-nowrap">{row.tz}</td>
                          <td className="p-4 text-trading-green align-top font-bold whitespace-nowrap">{row.t830}</td>
                          <td className="p-4 text-trading-gold align-top font-bold whitespace-nowrap">{row.t200}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="md:hidden space-y-3">
                {releaseTimeByCountry.map((row, i) => (
                  <div key={i} className="glass-strong rounded-xl p-4 gradient-border">
                    <p className="text-sm font-bold text-foreground mb-1">{row.city}</p>
                    <p className="text-xs text-muted-foreground mb-3">{row.tz}</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-muted-foreground/70 block">8:30 AM ET release</span><span className="text-trading-green font-bold">{row.t830}</span></div>
                      <div><span className="text-muted-foreground/70 block">2:00 PM ET (Fed decision)</span><span className="text-trading-gold font-bold">{row.t200}</span></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mt-5">
                <strong className="text-foreground/90">Quick rule:</strong> UK = New York + 5 hours, Central Europe = New York + 6, UAE = New York + 9, Pakistan = New York + 10, India = New York + 10.5. Use our{" "}
                <Link href="/tools/forex-market-hours/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">Forex Market Hours &amp; Live Session Clock</Link>{" "}
                to see sessions in your own time zone.
              </p>
            </div>

            <div className="mt-10 space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <h3 className="text-lg md:text-xl font-bold text-foreground">Events that matter most for gold</h3>
              <p>
                <strong className="text-foreground/90">Fed decision and dot plot (Wed, 19:00 GMT / 20:00 CET / 00:00 PKT Thursday).</strong> This is the key event. The Fed is expected to raise rates by 25 bp to 4.00%–4.25%, so the market&apos;s attention will be on the new projections and Chair Warsh&apos;s press conference. If the dot plot shows more hikes in 2027, the dollar and yields could rise and pressure gold. If the Fed signals that it is close to pausing, gold could extend its rebound. A decision to hold or to raise by 50 bp would be a surprise and cause large moves. Fed officials are in their usual quiet period before the meeting, so there are no Fed speakers before the decision.
              </p>
              <p>
                <strong className="text-foreground/90">US CPI (Thu, 13:30 GMT / 14:30 CET / 18:30 PKT).</strong> November CPI arrives the morning after the Fed decision. In October, headline CPI rose 0.4% and core CPI rose 0.3%, the third monthly core gain of 0.3% in a row. The Fed will decide without seeing this data, so a hot or cool reading can quickly change expectations for 2027.
              </p>
              <p>
                <strong className="text-foreground/90">Swiss National Bank (Thu).</strong> The SNB decision mainly affects the Swiss franc, but it can move the dollar and safe-haven flows. It is a useful reference for European traders.
              </p>
              <p>
                <strong className="text-foreground/90">US government funding deadline (Fri).</strong> Federal funding runs out at the end of Friday, December 11. A shutdown would begin on December 12 if Congress does not act, which can delay data releases and add to uncertainty.
              </p>
              <p>
                <strong className="text-foreground/90">Eurozone GDP (Mon) and ECB expectations.</strong> The final third-quarter Eurozone GDP estimate arrives on Monday. The ECB and the Bank of England both decide on December 17, and traders will watch the euro and pound for hints.
              </p>
              <p>
                <strong className="text-foreground/90">Just beyond this week:</strong> US PPI is due on December 15, US retail sales on December 16, the ECB and Bank of England decisions on December 17, the Bank of Japan on December 18 and PCE inflation on December 23.
              </p>
            </div>
          </div>
        </FadeSection>

        {/* SCENARIOS */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="scenarios" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6 text-center">
              <span className="text-foreground">Gold Price Prediction: </span>
              <span className="text-trading-gold text-glow-gold">Bullish, Bearish and Range Scenarios</span>
            </h2>
            <p className="text-sm text-muted-foreground/80 mb-6 text-center">These are conditional scenarios, not predictions or trading signals.</p>
            <div className="space-y-6">
              <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-trading-green/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-trading-green/10 flex items-center justify-center"><TrendingUp className="w-6 h-6 text-trading-green" /></div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-trading-green">Bullish scenario: a cautious Fed extends the rebound</h3>
                </div>
                <div className="space-y-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground/90">Conditions:</strong> The Fed raises by 25 bp but the dot plot and Chair Warsh signal fewer hikes in 2027 or a coming pause, US CPI comes in softer than expected, the dollar eases from its 21-month high and Treasury yields slip below 5%.</p>
                  <p><strong className="text-foreground/90">What to watch:</strong> A hold above $3,700 and a break above $3,800–$3,820 would be the first sign of strength, followed by $3,850–$3,870. A close above $3,870 would put $3,925–$3,960 in play.</p>
                  <p><strong className="text-foreground/90">Weakens this scenario:</strong> A close below $3,730.</p>
                </div>
              </div>
              <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-trading-gold/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-trading-gold/10 flex items-center justify-center"><TrendingDown className="w-6 h-6 text-trading-gold" /></div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-trading-gold">Bearish scenario: a hawkish Fed and hot CPI</h3>
                </div>
                <div className="space-y-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground/90">Conditions:</strong> The dot plot points to more hikes in 2027, Chair Warsh sounds hawkish, core CPI is 0.3% or higher again, the dollar makes fresh highs and yields rise.</p>
                  <p><strong className="text-foreground/90">What to watch:</strong> A break and close below $3,730–$3,700 would open $3,654–$3,630. A move through that area would put $3,500–$3,520 in focus, then the November 25 low near $3,426.</p>
                  <p><strong className="text-foreground/90">Weakens this scenario:</strong> A quick recovery above $3,820.</p>
                </div>
              </div>
              <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-muted-foreground/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-muted-foreground/10 flex items-center justify-center"><Minus className="w-6 h-6 text-muted-foreground" /></div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-foreground">Range scenario: whipsaw around the Fed and CPI</h3>
                </div>
                <div className="space-y-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground/90">Conditions:</strong> The Fed delivers the expected 25 bp hike with a balanced message, and CPI is close to forecasts.</p>
                  <p><strong className="text-foreground/90">What to watch:</strong> Price rotating between roughly $3,700 and $3,850, with sharp spikes at 19:00 GMT on Wednesday and 13:30 GMT on Thursday that may reverse. Friday&apos;s reversal, from a low near $3,630 to a high near $3,790, shows how quickly moves can flip in both directions.</p>
                </div>
              </div>
            </div>
          </div>
        </FadeSection>

        {/* RISK PLAN */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div id="risk-plan" className="glass-strong rounded-2xl p-6 md:p-8 gradient-border">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">How to Prepare for </span>
                <span className="text-trading-gold text-glow-gold">Fed Week</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                Gold moved in a range of about $160 in one session on Friday and has moved 2–3% in a day several times in the past three weeks. Risk control matters more than usual.
              </p>
              <ul className="space-y-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Expect fast moves and wide spreads</strong> at the Fed decision (19:00 GMT), the press conference (19:30 GMT) and US CPI (13:30 GMT on Thursday).</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Avoid trading the first minutes after a release</strong> unless you have a clear plan. Let the first reaction settle, especially during the press conference, when the tone can reverse the first move.</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Size positions for the stop-loss distance.</strong> Bigger volatility means a smaller lot size. Use our <Link href="/xauusd-lot-size/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">XAUUSD lot size calculator</Link> and read our guide to <Link href="/blog/forex-risk-management-for-beginners/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">forex risk management for beginners</Link>.</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Check your margin.</strong> Large swings with high leverage can trigger margin calls quickly. See your free margin with the <Link href="/tools/xauusd-margin-calculator/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">XAUUSD Margin &amp; Leverage Calculator</Link>.</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Plan for the late-night release.</strong> The Fed decision arrives at 20:00 CET, 23:00 in the UAE and midnight in Pakistan. Do not hold a trade you cannot watch.</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">Know your sessions.</strong> Read <Link href="/blog/xauusd-volatility-trading-sessions/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">why XAUUSD volatility changes by trading session</Link> and our <Link href="/blog/best-time-to-trade-forex/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">best time to trade forex</Link> guide.</span></li>
                <li className="flex items-start gap-2"><AlertTriangle className="w-5 h-5 text-trading-red shrink-0 mt-1" /><span><strong className="text-foreground/90">If you follow signals,</strong> read <Link href="/blog/how-to-follow-forex-signals/" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">how to follow forex signals</Link> and never risk money you cannot afford to lose.</span></li>
              </ul>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mt-5">
                For our main hub on gold market structure, visit{" "}
                <Link href="/xauusd-analysis/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">XAUUSD Analysis</Link>{" "}
                and our{" "}
                <Link href="/gold-signals/" className="text-trading-gold underline underline-offset-2 hover:text-trading-gold/80 transition-colors">Gold Signals</Link>{" "}
                page.
              </p>
            </div>
          </div>
        </FadeSection>

        {/* FAQ */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 id="faq" className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">
                <span className="text-foreground">FAQ: </span>
                <span className="text-trading-gold text-glow-gold">XAUUSD Forecast Dec 7–11, 2026</span>
              </h2>
            </div>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <details key={item.q} className="glass-strong rounded-2xl gradient-border group">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none"><h3 className="text-base font-bold text-foreground pr-4">{item.q}</h3><ArrowRight className="w-5 h-5 text-trading-gold shrink-0 transition-transform group-open:rotate-45" /></summary>
                  <div className="px-5 pb-5 -mt-2"><p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </FadeSection>

        {/* FINAL THOUGHTS + DISCLAIMER + SOURCES */}
        <FadeSection className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="glass-strong rounded-2xl p-6 md:p-8 gradient-border border-l-4 border-l-trading-gold/50">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6">
                <span className="text-foreground">Final </span>
                <span className="text-trading-gold text-glow-gold">Thoughts</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Gold enters the Fed&apos;s last meeting of the year after two weekly gains, but the dollar is near a 21-month high and the Fed is still raising rates. The decision and the dot plot on Wednesday, followed by US CPI on Thursday, are the biggest tests, and a US government funding deadline adds uncertainty on Friday. Respect the key levels, plan around the calendar in your local time (GMT, CET or PKT), keep position sizes small, and let price confirm a scenario before acting.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mt-4">
                For more educational XAUUSD analysis and weekly outlooks, join the Forex Wizard community on Telegram:{" "}
                <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">Join Forex Wizard Telegram</a>
              </p>
            </div>
            <div className="glass rounded-2xl border border-trading-red/20 p-6 md:p-8">
              <h2 className="text-lg md:text-xl font-bold text-trading-red mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5" />Risk Disclaimer</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Forex, gold and other financial markets involve significant risk of loss and are not suitable for all investors. Past performance does not guarantee future results. The content in this article is for educational and informational purposes only and should not be considered financial advice or a recommendation to buy or sell any instrument.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-lg md:text-xl font-bold text-foreground mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-trading-gold" />Sources and data</h2>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-trading-green shrink-0 mt-1" /><span><a href="https://www.bls.gov/news.release/archives/empsit_12042026.htm" target="_blank" rel="noopener noreferrer" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">U.S. Bureau of Labor Statistics, The Employment Situation, November 2026</a></span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-trading-green shrink-0 mt-1" /><span><a href="https://www.bea.gov/data/gdp/gross-domestic-product" target="_blank" rel="noopener noreferrer" className="text-trading-green underline underline-offset-2 hover:text-trading-green/80 transition-colors">U.S. Bureau of Economic Analysis</a> GDP and PCE releases</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-trading-green shrink-0 mt-1" /><span>Reuters, CNBC, Kitco and Investing.com spot data; CME FedWatch and prediction-market odds (as reported by Reuters and others); FXStreet and Reuters currency data; public economic calendars. Euro and pound gold prices are calculated from XAUUSD and the closing EUR/USD and GBP/USD rates. All figures as of December 4–5, 2026.</span></li>
              </ul>
            </div>
          </div>
        </FadeSection>

        {/* TELEGRAM CTA */}
        <FadeSection className="py-16 md:py-20 px-4">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-trading-gold/5 via-transparent to-trading-green/5 rounded-3xl blur-sm" />
            <div className="relative glass-strong rounded-3xl p-6 md:p-10 text-center gradient-border">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6"><span className="text-foreground">Follow XAU/USD on </span><span className="text-trading-green text-glow-green">Telegram</span></h2>
              <p className="text-sm md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto">Join the Forex Wizard Telegram community for educational XAU/USD market structure, key levels and trading-related education.</p>
              <PulsingGlow className="inline-block rounded-xl"><TelegramCTA text="Join Forex Wizard Telegram" variant="primary" className="text-lg md:text-xl px-10 py-5" /></PulsingGlow>
              <p className="mt-6 text-xs text-muted-foreground/80">Free to join &middot; Trading involves risk &middot; Not financial advice</p>
            </div>
          </div>
        </FadeSection>

        {/* CONTINUE LEARNING */}
        <FadeSection className="py-16 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3"><span className="text-foreground">Continue </span><span className="text-trading-gold text-glow-gold">Learning</span></h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">Explore related ForexWizard guides and tools to deepen your gold trading knowledge.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {continueLearning.map((item, i) => (
                <FadeIn key={item.href} delay={i * 0.07}>
                  <Link href={item.href} className="block h-full no-underline">
                    <div className="glass-strong rounded-2xl p-5 md:p-6 flex flex-col gap-4 gradient-border hover:scale-[1.02] transition-transform duration-250 h-full">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center`}>{item.icon}</div>
                      <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeSection>

        <SiteFooter />
      </main>
      <StickyTelegramButton href={TELEGRAM_LINK} label="Join Forex Wizard on Telegram" />
    </>
  );
}
