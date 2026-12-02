import type { Metadata } from "next";
import Link from "next/link";
import { StickyTelegramButton } from "@/components/fade-section";
import { SiteFooter } from "@/components/site-footer";
import { DrawdownCalculator } from "./drawdown-calculator";

const TELEGRAM_LINK = "https://t.me/ForexWizzz";
const CANONICAL = "https://forexwizard.online/tools/drawdown-calculator/";

export const metadata: Metadata = {
  title: "Free Drawdown Calculator for Forex & XAUUSD | Forex Wizard",
  description:
    "Free drawdown calculator: find the gain needed to recover from a drawdown, max drawdown from your trades, losing-streak drawdown and prop firm limits. No signup.",
  keywords: [
    "drawdown calculator",
    "forex drawdown calculator",
    "max drawdown calculator",
    "drawdown recovery calculator",
    "trading drawdown calculator",
    "XAUUSD drawdown calculator",
    "prop firm max drawdown calculator",
    "drawdown recovery formula",
    "losing streak drawdown",
  ],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    siteName: "Forex Wizard",
    title: "Free Drawdown Calculator for Forex & XAUUSD | Forex Wizard",
    description:
      "Calculate drawdown recovery, max drawdown from trades, losing-streak drawdown and prop firm limits. Free, instant, no login.",
    url: CANONICAL,
    images: [{ url: "/tools-og-image.jpg", width: 1200, height: 630, alt: "Free Drawdown Calculator for Forex and XAUUSD from Forex Wizard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Drawdown Calculator for Forex & XAUUSD",
    description:
      "Gain needed to recover, max drawdown from trades, losing streaks and prop firm limits.",
    images: ["/tools-og-image.jpg"],
  },
};

const webAppStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Drawdown Calculator",
  url: CANONICAL,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any (browser)",
  description:
    "Free drawdown calculator for forex and XAUUSD traders: recovery gain, max drawdown from trade results, losing-streak drawdown and prop firm drawdown limits.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: {
    "@type": "Organization",
    name: "Forex Wizard",
    url: "https://forexwizard.online/",
  },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://forexwizard.online/" },
    { "@type": "ListItem", position: 2, name: "Tools", item: "https://forexwizard.online/tools/" },
    { "@type": "ListItem", position: 3, name: "Drawdown Calculator", item: CANONICAL },
  ],
};

const faqPageStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do you calculate drawdown?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Drawdown % = (peak balance − current balance) ÷ peak balance × 100. If your account peaked at $10,000 and now stands at $8,000, the drawdown is 20%.",
      },
    },
    {
      "@type": "Question",
      name: "How much gain do I need to recover from a drawdown?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gain needed = drawdown ÷ (1 − drawdown). A 10% drawdown needs about 11.1%, 20% needs 25%, 50% needs 100% and 80% needs 400%.",
      },
    },
    {
      "@type": "Question",
      name: "What is a good max drawdown for forex trading?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no universal figure. Many traders aim to keep max drawdown under 10–20% of equity, and prop firms commonly impose limits of 5–12%. Lower risk per trade keeps drawdown smaller.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between balance drawdown and equity drawdown?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Balance drawdown counts closed trades only. Equity drawdown also includes floating profit and loss on open trades, so it can be deeper intraday. Prop firms often measure equity.",
      },
    },
    {
      "@type": "Question",
      name: "How many losses in a row does it take to hit my drawdown limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With fixed-percentage risk, losses to breach = ln(1 − limit) ÷ ln(1 − risk). Risking 1% per trade, about 11 consecutive losses reach a 10% drawdown.",
      },
    },
  ],
};

export default function DrawdownCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageStructuredData) }}
      />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-extrabold text-trading-gold tracking-tight no-underline flex items-center gap-2"
          >
            <img
              src="/brand/forexwizard-logo.webp"
              alt="ForexWizard logo"
              width={44}
              height={44}
              loading="eager"
              decoding="async"
              className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-lg object-cover"
            />
            Forex Wizard
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/forex-signals/" className="text-sm font-medium text-muted-foreground hover:text-trading-green transition-colors no-underline">Forex Signals</Link>
            <Link href="/gold-signals/" className="text-sm font-medium text-muted-foreground hover:text-trading-green transition-colors no-underline">Gold Signals</Link>
            <Link href="/xauusd-analysis/" className="text-sm font-medium text-muted-foreground hover:text-trading-green transition-colors no-underline">XAUUSD Analysis</Link>
            <Link href="/tools/" className="text-sm font-medium text-trading-green hover:text-trading-green/80 transition-colors no-underline">Trading Tools</Link>
            <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-trading-green hover:text-trading-green/80 transition-colors no-underline">Join on Telegram</a>
          </nav>
        </div>
      </header>

      <main className="min-h-screen bg-trading-dark text-foreground overflow-x-hidden">
        {/* Mobile top offset for fixed header */}
        <div className="pt-16" />
        <div className="py-8 md:py-12">
          <DrawdownCalculator />
        </div>
        <SiteFooter />
      </main>

      <StickyTelegramButton href={TELEGRAM_LINK} label="Join Forex Wizard on Telegram" />
    </>
  );
}
