"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  KeyRound,
  Lock,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { CARTLY_STORE } from "./mock-data";

export interface CartlyLandingProps {
  basePath?: string;
}

const SHOWCASE_TABS = [
  {
    id: "overview",
    label: "Dashboard Overview",
    subtitle: "Asset-native CUSD, SUSD, and CKB accounting with 52-week settlement telemetry",
    cta: "app",
    ctaLabel: "Open Overview",
    cards: [
      {
        eyebrow: "Asset-Native Revenue",
        headline: "Per-Asset Split",
        body: "Track CUSD, SUSD, and CKB balances natively without mixing units or losing precision.",
        highlight: true,
      },
      {
        eyebrow: "Activity Heatmap",
        headline: "Live Daily Rhythm",
        body: "Real-time settlement cadence, weekly revenue bars, and proportional rail breakdowns.",
      },
      {
        eyebrow: "Instant Notifications",
        headline: "Real-Time Sale Alerts",
        body: "In-app bell alerts and webhook events the second a hosted checkout settles.",
      },
    ],
  },
  {
    id: "links",
    label: "Payment Links",
    subtitle: "Clean human-readable product URLs ready for social, chat, and embeds",
    cta: "pay",
    ctaLabel: "Preview Payment Link",
    cards: [
      {
        eyebrow: "Readable Slugs",
        headline: "/pay/fintech-ui-kit",
        body: "Auto-generated from product titles with collision-safe suffixes and 1-click copy.",
      },
      {
        eyebrow: "Passkey & Instant QR",
        headline: "5-Second Buyer Auth",
        body: "Fast passkey sign-in alongside instant QR invoices for zero-friction checkout.",
        highlight: true,
      },
      {
        eyebrow: "Active / Paused Controls",
        headline: "Instant Link Toggle",
        body: "Pause sales anytime—hosted pages switch cleanly to a Sales Paused card.",
      },
    ],
  },
  {
    id: "digital",
    label: "Zero-Knowledge E2EE",
    subtitle: "2-of-2 XOR key split | 0 bytes plaintext ever touch the server",
    cta: "demo",
    ctaLabel: "Try E2EE Demo",
    cards: [
      {
        eyebrow: "Browser-Side Cipher",
        headline: "AES-256-GCM + SHA-256",
        body: "Files encrypt locally in the merchant browser before upload; servers store only ciphertext.",
      },
      {
        eyebrow: "URL Fragment Split",
        headline: "#Y2FydGx5LWRlbW8temswMQ",
        body: "Half of the File Encryption Key stays in the # URL fragment, never sent over HTTP.",
        highlight: true,
      },
      {
        eyebrow: "Merchant Key Vault",
        headline: ".txt & .json Backup",
        body: "Export and restore product fragment keys offline so you never lose file access.",
      },
    ],
  },
] as const;

const CARTLY_FAQS = [
  {
    q: "How does Cartly handle digital file privacy?",
    a: "Every digital download is encrypted client-side with AES-256-GCM before upload, using a 2-of-2 key split where one half remains in the checkout URL fragment.",
  },
  {
    q: "Can I pause a payment link without deleting the product?",
    a: "Yes. Toggle any product between Active and Paused from the Products dashboard—existing receipts remain accessible while new checkouts pause immediately.",
  },
  {
    q: "How do payouts work?",
    a: "Stage single or batch CSV payouts directly from your settled balance with real-time confirmation tracking.",
  },
];

export function CartlyLanding({
  basePath = "/templates/cartly/preview",
}: CartlyLandingProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const tab = SHOWCASE_TABS[activeTab];

  const linkTo = (sub: string) =>
    basePath ? `${basePath}${sub ? `/${sub}` : ""}` : `/${sub}`;

  return (
    <div
      style={{ ["--accent" as string]: "#e47911" }}
      className="@container w-full min-h-screen bg-[#fcfbfa] dark:bg-[#121110] text-[#1c1917] dark:text-[#faf8f5] selection:bg-[#e47911] selection:text-white [&_*::selection]:bg-[#e47911] [&_*::selection]:text-white transition-colors"
    >
      {/* Top Floating Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#e6e1da] dark:border-[#332f2b] bg-[#fcfbfa]/90 dark:bg-[#121110]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 @2xl:px-8">
          <Link
            href={linkTo("")}
            className="inline-flex items-center gap-2 font-bold tracking-[-0.03em]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <span className="text-[16px]">Cartly</span>
          </Link>

          <nav className="hidden @3xl:flex items-center gap-6 text-xs font-medium text-[#57534e] dark:text-[#b8b0a6]">
            <Link href={linkTo("app")} className="hover:text-[#1c1917] dark:hover:text-white">
              Dashboard
            </Link>
            <Link href={linkTo("pay")} className="hover:text-[#1c1917] dark:hover:text-white">
              Payment Link
            </Link>
            <Link href={linkTo("demo")} className="hover:text-[#1c1917] dark:hover:text-white">
              E2EE Demo
            </Link>
            <Link href={linkTo("receipt")} className="hover:text-[#1c1917] dark:hover:text-white">
              Receipt
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] text-[#57534e] dark:text-[#b8b0a6] cursor-pointer"
            />
            <Link
              href={linkTo("app")}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] px-4 text-xs font-semibold text-white dark:text-[#121110] transition hover:bg-[#c9660a] dark:hover:bg-[#ffad33]"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 pt-14 pb-16 @3xl:pt-20 @3xl:pb-24">
        <div className="grid grid-cols-1 @4xl:grid-cols-12 items-center gap-10">
          <div className="@4xl:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e1da] dark:border-[#332f2b] bg-[#fff7e6] dark:bg-[#2c200e] px-3.5 py-1 text-xs font-semibold text-[#b85d08] dark:text-[#ffb84d]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Zero-Knowledge Digital Commerce</span>
            </span>

            <h1 className="text-4xl @2xl:text-5xl @4xl:text-[3.4rem] font-bold tracking-[-0.035em] leading-[1.05]">
              Sell digital products with instant settlement &amp;{" "}
              <span className="text-[#e47911] dark:text-[#ff9900]">zero-knowledge</span> delivery.
            </h1>

            <p className="max-w-lg text-sm @2xl:text-base leading-relaxed text-[#57534e] dark:text-[#b8b0a6]">
              Share a single payment link, settle asset-native balances in seconds, and unlock
              client-side encrypted downloads automatically upon confirmation.
            </p>

            <div className="flex flex-col @xl:flex-row items-stretch @xl:items-center gap-3 pt-1">
              <Link
                href={linkTo("app")}
                className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#121110] transition hover:bg-[#c9660a] dark:hover:bg-[#ffad33]"
              >
                <span>Launch Storefront</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={linkTo("pay")}
                className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-[10px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] px-6 py-3.5 text-sm font-semibold transition hover:bg-[#f5f2ee] dark:hover:bg-[#262320]"
              >
                <span>Try Live Checkout</span>
              </Link>
            </div>
          </div>

          {/* Right Live Merchant Telemetry Card */}
          <div className="@4xl:col-span-6">
            <div className="rounded-[22px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#e6e1da] dark:border-[#332f2b] pb-4">
                <div>
                  <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">{CARTLY_STORE.merchantName}</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">$1,000.00</p>
                </div>
                <span className="rounded-full bg-[#ecfdf3] dark:bg-[#4ade80]/15 px-3 py-1 text-xs font-semibold text-[#15803d] dark:text-[#4ade80]">
                  Settled Live
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                {[
                  { label: "CUSD", val: "640.00" },
                  { label: "SUSD", val: "360.00" },
                  { label: "Orders", val: "18" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#e6e1da] dark:border-[#332f2b] bg-[#f5f2ee] dark:bg-[#262320] p-3.5"
                  >
                    <p className="text-[11px] text-[#57534e] dark:text-[#b8b0a6]">{stat.label}</p>
                    <p className="mt-1 font-mono text-base font-bold tabular-nums">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#e6e1da] dark:border-[#332f2b] bg-[#fcfbfa] dark:bg-[#121110] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff7e6] dark:bg-[#2c200e] text-[#e47911] dark:text-[#ff9900]">
                    <Lock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">E2EE Vault Active</p>
                    <p className="font-mono text-[11px] text-[#57534e] dark:text-[#b8b0a6] truncate">
                      AES-256-GCM · 2-of-2 fragment split
                    </p>
                  </div>
                </div>
                <Link
                  href={linkTo("demo")}
                  className="shrink-0 text-xs font-semibold text-[#e47911] dark:text-[#ff9900] hover:underline"
                >
                  Inspect →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Showcase */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 py-14 space-y-8">
        <div className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em]">Built for creators &amp; teams</h2>
            <p className="mt-2 text-sm text-[#57534e] dark:text-[#b8b0a6]">{tab.subtitle}</p>
          </div>

          <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-[#f5f2ee] dark:bg-[#1c1917] p-1">
            {SHOWCASE_TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  i === activeTab
                    ? "bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]"
                    : "text-[#57534e] dark:text-[#b8b0a6] hover:text-[#1c1917] dark:hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 @3xl:grid-cols-3 gap-5">
          {tab.cards.map((card) => (
            <div
              key={card.headline}
              className={`rounded-[20px] border p-6 space-y-3 ${
                "highlight" in card && card.highlight
                  ? "border-[#e47911] dark:border-[#ff9900] bg-[#fff7e6] dark:bg-[#2c200e]"
                  : "border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917]"
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#b85d08] dark:text-[#ffb84d]">
                {card.eyebrow}
              </p>
              <h3 className="text-lg font-bold tracking-[-0.02em]">{card.headline}</h3>
              <p className="text-xs leading-relaxed text-[#57534e] dark:text-[#b8b0a6]">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ (Closed by default) */}
      <section className="mx-auto max-w-4xl px-5 @2xl:px-8 py-16 space-y-6">
        <h2 className="text-center text-3xl font-bold tracking-[-0.03em]">
          Frequently asked questions
        </h2>
        <div className="rounded-[20px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] divide-y divide-[#e6e1da] dark:divide-[#332f2b]">
          {CARTLY_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="px-6 py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#57534e] transition-transform ${
                      isOpen ? "rotate-180 text-[#e47911] dark:text-[#ff9900]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#57534e] dark:text-[#b8b0a6]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e6e1da] dark:border-[#332f2b] py-10">
        <div className="mx-auto max-w-6xl px-5 @2xl:px-8 flex flex-col @2xl:flex-row items-center justify-between gap-4 text-xs text-[#57534e] dark:text-[#b8b0a6]">
          <span className="inline-flex items-center gap-2 font-bold text-[#1c1917] dark:text-white">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            Cartly
          </span>
          <div className="flex flex-wrap gap-6">
            <Link href={linkTo("app")} className="hover:text-[#e47911] dark:hover:text-[#ff9900]">Dashboard</Link>
            <Link href={linkTo("pay")} className="hover:text-[#e47911] dark:hover:text-[#ff9900]">Payment Link</Link>
            <Link href={linkTo("demo")} className="hover:text-[#e47911] dark:hover:text-[#ff9900]">E2EE Demo</Link>
            <Link href={linkTo("receipt")} className="hover:text-[#e47911] dark:hover:text-[#ff9900]">Receipt</Link>
          </div>
          <p className="font-mono text-[11px]">© 2026 Cartly.</p>
        </div>
      </footer>
    </div>
  );
}
