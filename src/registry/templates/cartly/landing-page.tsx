"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  LayoutDashboard,
  Link2,
  Lock,
  Menu,
  Package,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface ShowcaseCardItem {
  eyebrow: string;
  headline: string;
  body: string;
  mono?: boolean;
  highlight?: boolean;
}

interface ShowcaseTabConfig {
  id: "overview" | "links" | "digital" | "payouts" | "receipts";
  label: string;
  subtitle: string;
  ctaPath: string;
  ctaLabel: string;
  cards: [ShowcaseCardItem, ShowcaseCardItem, ShowcaseCardItem];
}

const SHOWCASE_TABS: readonly ShowcaseTabConfig[] = [
  {
    id: "overview",
    label: "Dashboard Overview",
    subtitle: "Live PostgreSQL telemetry | Asset-native CKB, SUSD, and CUSD accounting",
    ctaPath: "/app",
    ctaLabel: "Open Overview",
    cards: [
      {
        eyebrow: "Asset-Native Revenue",
        headline: "Per-Asset Split",
        body: "Tracks CKB, SUSD, and CUSD balances natively without mixing units or fabricating fiat conversions.",
        highlight: true,
      },
      {
        eyebrow: "52-Week Activity Heatmap",
        headline: "Live Daily Rhythm",
        body: "Real-time settlement cadence, 7d/30d/12m revenue bars, and proportional rail donuts.",
      },
      {
        eyebrow: "Instant Notifications",
        headline: "Real-Time Sale Alerts",
        body: "In-app bell alerts and optional Resend sale notifications whenever Fiber invoices settle.",
      },
    ],
  },
  {
    id: "links",
    label: "Payment Links",
    subtitle: "Product-name URLs ready for WhatsApp, Instagram, and X",
    ctaPath: "/app/products",
    ctaLabel: "Create a Link",
    cards: [
      {
        eyebrow: "Human-Readable Slugs",
        headline: "/pay/sea-fintech-ui-kit",
        body: "Generated automatically from your product name with collision-safe suffixes and 1-click copy.",
        mono: true,
      },
      {
        eyebrow: "JoyID Passkey & Fiber QR",
        headline: "5-Second Buyer Auth",
        body: "Native Nervos CCC JoyID passkey sign-in alongside standard BOLT-style Fiber QR invoices.",
        highlight: true,
      },
      {
        eyebrow: "Active / Paused Controls",
        headline: "Instant Link Toggle",
        body: "Pause sales anytime—hosted pages switch cleanly to a Sales Paused card while APIs block new orders.",
      },
    ],
  },
  {
    id: "digital",
    label: "Zero-Knowledge E2EE",
    subtitle: "2-of-2 XOR key split | 0 bytes plaintext ever touch Cartly",
    ctaPath: "/demo",
    ctaLabel: "Try E2EE Demo",
    cards: [
      {
        eyebrow: "Browser-Side Cipher",
        headline: "AES-256-GCM + SHA-256",
        body: "Files encrypt locally in the merchant browser before upload; Cartly stores only opaque ciphertext.",
        mono: true,
      },
      {
        eyebrow: "22-Char URL Fragment",
        headline: "#Y2FydGx5LWRlbW8temswMQ",
        body: "Half of the File Encryption Key stays in the # URL fragment (never transmitted to HTTP servers).",
        mono: true,
        highlight: true,
      },
      {
        eyebrow: "Merchant Key Vault",
        headline: ".txt & .json Backup",
        body: "Export and restore all product #fragment keys offline so clearing browser storage never locks you out.",
      },
    ],
  },
  {
    id: "payouts",
    label: "Fiber Payouts",
    subtitle: "Direct Fiber payment dispatch | Hosted relay or self-hosted BYO-FNN",
    ctaPath: "/app/payouts",
    ctaLabel: "Open Payouts",
    cards: [
      {
        eyebrow: "Batch CSV Queue",
        headline: "PostgreSQL-Backed Ledger",
        body: "Stage Fiber invoices or node pubkeys (keysend) in batches with validation before dispatch.",
      },
      {
        eyebrow: "Live RPC Execution",
        headline: "Approve & Send via FNN",
        body: "Executes real Fiber send_payment calls and records the on-network payment hash and fee.",
        highlight: true,
      },
      {
        eyebrow: "Bring Your Own Node",
        headline: "Custom HTTPS FNN RPC",
        body: "Point Cartly at your own self-hosted Fiber Node RPC in Settings for direct non-custodial payouts.",
        mono: true,
      },
    ],
  },
  {
    id: "receipts",
    label: "Verifiable Receipts",
    subtitle: "Cryptographic proof-of-purchase + downloadable PDF receipts",
    ctaPath: "/receipt",
    ctaLabel: "View Sample Receipt",
    cards: [
      {
        eyebrow: "Public Proof Page",
        headline: "/receipt/[orderId]",
        body: "Displays settled Fiber payment hash, SHA-256 file commitment, and copyable cryptographic IDs.",
        mono: true,
      },
      {
        eyebrow: "Instant PDF Export",
        headline: "Branded Cartly Receipt",
        body: "Zero-dependency client PDF export with full line-item totals and cryptographic verification block.",
        highlight: true,
      },
      {
        eyebrow: "Accounting Statements",
        headline: "CSV Export + Date Ranges",
        body: "Filter settled sales with a custom date-range picker and export formula-safe CSV statements.",
      },
    ],
  },
];

const FAQS = [
  {
    q: "Can Cartly see or read my digital product files?",
    a: "No—we never see your content; we only hold encrypted ciphertext. Before upload, your browser encrypts the file locally with AES-256-GCM and splits the File Encryption Key into two halves: one half stays in your payment link's # fragment (which browsers never transmit to servers), and the other half is locked behind each buyer's unique Fiber HTLC payment preimage. Even with full server access, Cartly cannot decrypt a single byte.",
  },
  {
    q: "How does Cartly work on Nervos Fiber Network?",
    a: "Cartly turns any digital file into an instant zero-knowledge hosted checkout link (/pay/[slug]) settled off-chain on Nervos Fiber Network in CKB, SUSD, or CUSD—giving you sub-second finality and fractions-of-a-cent fees—using Cartly's Pudge testnet relay for instant demos or your own self-hosted Fiber node (BYO-FNN) for non-custodial settlement.",
  },
  {
    q: "How does Zero-Knowledge Pay-to-Decrypt work for buyers?",
    a: "Having the payment link (#...) alone cannot decrypt the file until payment settles. The moment the buyer's Fiber payment completes, the HTLC payment preimage unwraps the second key share in the buyer's browser, combines it with your link key in memory, decrypts the AES-256-GCM file locally, and verifies its SHA-256 digest.",
  },
  {
    q: "How do merchants withdraw their earnings?",
    a: "From the Payouts tab, merchants see their live settled balance per asset (CKB, SUSD, CUSD) and can withdraw directly to their saved Nervos L1 wallet (ckt1…), send to a Fiber invoice/node pubkey, or run Bulk CSV payouts with verifiable Explorer links.",
  },
  {
    q: "What if a buyer closes their browser or retries during checkout?",
    a: "Cartly persists active checkout sessions in both local browser state and PostgreSQL, reconciling automatically on reload. Payment endpoints enforce unique Idempotency-Key locks so retries never create duplicate invoices or double charges.",
  },
];

const HERO_BARS = [
  { month: "Jan", height: 42 },
  { month: "Feb", height: 68 },
  { month: "Mar", height: 48 },
  { month: "Apr", height: 34 },
  { month: "May", height: 76, active: true },
  { month: "Jun", height: 84 },
  { month: "Jul", height: 44 },
  { month: "Aug", height: 38 },
  { month: "Sep", height: 54 },
];

const ECOSYSTEM_PILLS = [
  "Nervos CKB",
  "Fiber Network",
  "Zero-Knowledge E2EE",
  "SUSD & CUSD Stablecoins",
  "HTLC Preimages",
  "AES-256-GCM",
  "JoyID Passkey (CCC)",
  "BYO-FNN Self-Hosted",
  "Sub-Second Finality",
];

function CartlyLogo({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#ff9900" />
      <path
        d="M11 11.5h10.5l-1.6 6.2a2 2 0 0 1-1.94 1.5H12.8a2 2 0 0 1-1.95-1.56L9.5 11.5H7.5"
        stroke="#121110"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="23" r="1.6" fill="#121110" />
      <circle cx="19.5" cy="23" r="1.6" fill="#121110" />
    </svg>
  );
}

export function CartlyExternalNav({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  const [openMenu, setOpenMenu] = useState(false);
  const [mobile, setMobile] = useState(false);

  return (
    <div className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
      <header className="relative mx-auto flex h-16 max-w-[1240px] items-center gap-6 rounded-full border border-[var(--ct-border)] bg-[var(--ct-surface)]/85 px-3 backdrop-blur-md sm:px-4">
        <Link href={basePath} aria-label="Cartly home" className="flex shrink-0 items-center gap-2.5">
          <CartlyLogo className="size-8" />
          <span className="text-[18px] font-semibold tracking-tight text-[var(--ct-text)]">
            Cartly
          </span>
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-1 rounded-full p-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu(true)}
            onMouseLeave={() => setOpenMenu(false)}
          >
            <button
              type="button"
              aria-expanded={openMenu}
              onClick={() => setOpenMenu((v) => !v)}
              className={`flex h-10 items-center gap-1 rounded-full px-4 text-[14px] font-medium transition-colors cursor-pointer ${
                openMenu
                  ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                  : "text-[var(--ct-text)] hover:bg-[var(--ct-surface-2)]"
              }`}
            >
              Product
              <ChevronDown className={`size-3.5 transition-transform ${openMenu ? "rotate-180" : ""}`} />
            </button>
            {openMenu && (
              <div className="absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3">
                <ul className="rounded-2xl border border-[var(--ct-border)] bg-[var(--ct-surface)] p-2 shadow-xl">
                  {[
                    { label: "Digital Pay-to-Decrypt", note: "AES-256-GCM files unlocked atomically by Fiber HTLC preimages.", href: `${basePath}#how-it-works` },
                    { label: "Physical Commerce", note: "Shipping capture, atomic stock decrement, and signed webhooks.", href: `${basePath}#features` },
                    { label: "Instant Payment Links", note: "Shareable /pay/[slug] links for WhatsApp, Instagram, and X.", href: `${basePath}/pay` },
                    { label: "Live Demo Store", note: "Test a real Digital & Physical Fiber checkout end-to-end.", href: `${basePath}/demo` },
                  ].map((it) => (
                    <li key={it.label}>
                      <Link
                        href={it.href}
                        onClick={() => setOpenMenu(false)}
                        className="block rounded-xl px-3 py-2.5 hover:bg-[var(--ct-surface-2)]"
                      >
                        <span className="block text-[14px] font-semibold">{it.label}</span>
                        <span className="block text-[13px] leading-5 text-[var(--ct-muted)]">
                          {it.note}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-[var(--ct-border)] pt-1">
                    <Link
                      href={`${basePath}/app`}
                      onClick={() => setOpenMenu(false)}
                      className="block rounded-xl px-3 py-2.5 text-[14px] font-semibold text-[var(--ct-accent-text)] hover:bg-[var(--ct-surface-2)]"
                    >
                      Open Merchant Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
          <Link href={`${basePath}#how-it-works`} className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--ct-surface-2)]">
            How it works
          </Link>
          <Link href={`${basePath}/demo`} className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--ct-surface-2)]">
            Live Demo
          </Link>
          <Link href={`${basePath}/faucet`} className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--ct-surface-2)]">
            Faucet
          </Link>
          <Link href={`${basePath}/docs`} className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--ct-surface-2)]">
            Docs
          </Link>
          <Link href={`${basePath}#faq`} className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--ct-surface-2)]">
            FAQ
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <Link
            href={`${basePath}/app`}
            className="hidden h-11 items-center rounded-full bg-[var(--ct-accent)] px-5 text-[14px] font-semibold text-[var(--ct-accent-ink)] transition-colors hover:bg-[var(--ct-accent-hover)] sm:inline-flex"
          >
            Open the app
          </Link>
          <button
            type="button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-[var(--ct-border)] lg:hidden cursor-pointer"
          >
            {mobile ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>

        {mobile && (
          <div className="absolute inset-x-0 top-[72px] rounded-2xl border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4 shadow-xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              <Link href={`${basePath}#how-it-works`} onClick={() => setMobile(false)} className="flex h-10 items-center justify-center rounded-full border border-[var(--ct-border)] text-sm font-semibold">
                How it works
              </Link>
              <Link href={`${basePath}/demo`} onClick={() => setMobile(false)} className="flex h-10 items-center justify-center rounded-full border border-[var(--ct-border)] text-sm font-semibold">
                Live Demo
              </Link>
              <Link href={`${basePath}/faucet`} onClick={() => setMobile(false)} className="flex h-10 items-center justify-center rounded-full border border-[var(--ct-border)] text-sm font-semibold">
                Faucet
              </Link>
              <Link href={`${basePath}/docs`} onClick={() => setMobile(false)} className="flex h-10 items-center justify-center rounded-full border border-[var(--ct-border)] text-sm font-semibold">
                Docs
              </Link>
            </div>
            <Link
              href={`${basePath}/app`}
              onClick={() => setMobile(false)}
              className="mt-2.5 flex h-11 w-full items-center justify-center rounded-full bg-[var(--ct-accent)] text-sm font-semibold text-[var(--ct-accent-ink)]"
            >
              Open the app
            </Link>
          </div>
        )}
      </header>
    </div>
  );
}

export function CartlyLanding({
  basePath = "/templates/cartly/preview",
  heroOnly = false,
}: {
  basePath?: string;
  heroOnly?: boolean;
}) {
  const [activeTab, setActiveTab] =
    useState<(typeof SHOWCASE_TABS)[number]["id"]>("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const currentTab =
    SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      {/* 1. Top Announcement Ribbon */}
      <div className="border-b border-[var(--ct-border)] bg-[var(--ct-surface-2)] px-4 py-2 text-center text-[12px] font-medium text-[var(--ct-text)]">
        <span className="mr-2 inline-flex items-center rounded-md bg-[var(--ct-accent-container)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--ct-accent-text)]">
          New
        </span>
        <span>
          Zero-knowledge encrypted digital delivery on Nervos Fiber — we only hold ciphertext
        </span>
      </div>

      {/* 2. Floating Liquid Glass Navbar */}
      <CartlyExternalNav basePath={basePath} />

      {/* 3. Hero 2-Column Split */}
      <section className="relative overflow-hidden bg-[var(--ct-bg)] pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            {/* Left Copy + CTAs + 3 Stats */}
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--ct-muted)]">
                <span className="size-1.5 rounded-full bg-[var(--ct-accent)]" />
                Zero-knowledge commerce on Fiber
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.07] tracking-[-0.03em] text-[var(--ct-text)] sm:text-5xl lg:text-[54px]">
                Sell digital goods,
                <br />
                settle on Fiber
                <br />
                in one place
              </h1>

              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[var(--ct-muted)]">
                Hosted merchant checkout powered by Nervos Fiber Network and JoyID passkeys. Digital
                products are{" "}
                <strong className="font-semibold text-[var(--ct-text)]">
                  end-to-end encrypted in your browser
                </strong>{" "}
                between you and paid buyers—we never see your files; we only hold ciphertext until
                HTLC settlement unlocks them.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`${basePath}/demo`}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--ct-accent)] px-5 text-[14px] font-semibold text-[var(--ct-accent-ink)] shadow-sm transition-colors hover:bg-[var(--ct-accent-hover)]"
                >
                  Try Demo for Free
                </Link>
                <Link
                  href={`${basePath}/app`}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-surface)] px-4 text-[14px] font-semibold text-[var(--ct-text)] shadow-sm transition-colors hover:bg-[var(--ct-surface-2)]"
                >
                  <LayoutDashboard className="size-4 text-[var(--ct-accent)]" />
                  Open Merchant App
                </Link>
              </div>

              <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-semibold tracking-tight tabular-nums">&lt;1s</p>
                  <p className="mt-1 text-[12px] text-[var(--ct-muted)]">Fiber Settlement</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold tracking-tight tabular-nums">BYO</p>
                  <p className="mt-1 text-[12px] text-[var(--ct-muted)]">Self-Hosted FNN</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold tracking-tight tabular-nums">E2EE</p>
                  <p className="mt-1 text-[12px] text-[var(--ct-muted)]">Zero-Knowledge Files</p>
                </div>
              </div>
            </div>

            {/* Right Preview Frame */}
            <div className="rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4 shadow-sm sm:p-5">
              <div className="grid grid-cols-2 gap-3.5">
                {/* Revenue Card */}
                <div className="rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4">
                  <span className="text-[13px] font-medium">Revenue</span>
                  <p className="text-[11px] text-[var(--ct-muted)]">Last 30 days | CUSD</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
                    $42,000<span className="opacity-50">.00</span>
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[11px]">
                    <span className="rounded-full bg-[var(--ct-success-bg)] px-1.5 py-0.5 font-semibold text-[var(--ct-success)]">
                      +18%
                    </span>
                    <span className="text-[var(--ct-muted)]">+$6,400</span>
                  </div>
                  <div className="mt-3 flex justify-between text-[11px] text-[var(--ct-muted)]">
                    <span>Target $70,000</span>
                    <span className="font-semibold text-[var(--ct-text)]">61%</span>
                  </div>
                  <div className="mt-1.5 h-4 w-full overflow-hidden rounded-md bg-[var(--ct-surface-2)]">
                    <div className="h-full w-[61%] rounded-md bg-[var(--ct-accent)]" />
                  </div>
                </div>

                {/* Paid Sales Sparkline Card */}
                <div className="rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4">
                  <span className="text-[13px] font-medium">Paid Sales</span>
                  <p className="text-[11px] text-[var(--ct-muted)]">Digital &amp; Physical</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">4,210</p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[11px]">
                    <span className="rounded-full bg-[var(--ct-crypto-bg)] px-1.5 py-0.5 font-semibold text-[var(--ct-crypto)]">
                      +24%
                    </span>
                    <span className="text-[var(--ct-muted)]">Instant Fiber</span>
                  </div>
                  <svg viewBox="0 0 180 46" className="mt-3 h-10 w-full overflow-visible" aria-hidden="true">
                    <path
                      d="M2 38 Q 24 30, 42 32 T 86 24 T 132 16 T 178 6"
                      fill="none"
                      stroke="var(--ct-accent)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="132" cy="16" r="3.5" fill="var(--ct-accent)" />
                  </svg>
                </div>
              </div>

              {/* Settlement by Fulfillment Rail Bar Card */}
              <div className="mt-3.5 rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold">Settlement by Fulfillment Rail</p>
                    <p className="text-[11px] text-[var(--ct-muted)]">
                      CKB, SUSD, and CUSD channels on Nervos Fiber
                    </p>
                  </div>
                  <span className="rounded-lg border border-[var(--ct-border)] bg-[var(--ct-surface-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--ct-muted)]">
                    This Month
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-full bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]">
                      <Lock className="size-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-[var(--ct-muted)]">E2EE Digital Unlocks</p>
                      <p className="text-lg font-semibold tabular-nums">
                        $37,201<span className="opacity-50">.00</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-full bg-[var(--ct-accent-container)] text-[var(--ct-accent-text)]">
                      <Package className="size-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-[var(--ct-muted)]">Physical Orders</p>
                      <p className="text-lg font-semibold tabular-nums">
                        $4,799<span className="opacity-50">.00</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid h-28 grid-cols-9 items-end gap-2 px-1">
                  {HERO_BARS.map((bar) => (
                    <div key={bar.month} className="flex h-full flex-col items-center justify-end gap-1.5">
                      <div className="flex h-[84px] w-full items-end">
                        <div
                          className={`w-full rounded-t-md ${
                            bar.active ? "bg-[var(--ct-accent)]" : "bg-[var(--ct-surface-2)]"
                          }`}
                          style={{ height: `${Math.round((bar.height / 100) * 80)}px` }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-[var(--ct-muted)]">
                        {bar.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!heroOnly && (
        <>
          {/* 4. Ecosystem Strip */}
          <section className="border-y border-[var(--ct-border)] bg-[var(--ct-surface)] py-10">
            <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
              <p className="text-[13px] font-semibold text-[var(--ct-muted)]">
                Built natively on Nervos CKB &amp; Fiber Network primitives
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {ECOSYSTEM_PILLS.map((label) => (
                  <span
                    key={label}
                    className="rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] px-4 py-2 text-[13px] font-semibold"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Product Showcase Section */}
          <section id="features" className="py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-[11px] font-semibold text-[var(--ct-accent-text)]">
                  Merchant suite
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Powering modern merchants on Fiber
                </h2>
                <p className="mt-3 text-[15px] text-[var(--ct-muted)]">
                  One dashboard for instant hosted payment links, zero-knowledge encrypted digital
                  delivery, verifiable receipts, and Fiber payouts.
                </p>
              </div>

              {/* Tab Strip */}
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {SHOWCASE_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                          : "border border-[var(--ct-border)] bg-[var(--ct-surface)] text-[var(--ct-muted)] hover:text-[var(--ct-text)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Framed Dashboard Preview */}
              <div className="mt-8 rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)] p-4 sm:p-6">
                <div className="rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ct-border)] pb-4">
                    <div className="flex items-center gap-3">
                      <CartlyLogo className="size-8" />
                      <div>
                        <p className="text-[15px] font-semibold">
                          Nusantara Studio | {currentTab.label}
                        </p>
                        <p className="text-[12px] text-[var(--ct-muted)]">{currentTab.subtitle}</p>
                      </div>
                    </div>
                    <Link
                      href={`${basePath}${currentTab.ctaPath}`}
                      className="inline-flex h-9 items-center rounded-lg bg-[var(--ct-accent)] px-4 text-[13px] font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)]"
                    >
                      {currentTab.ctaLabel}
                    </Link>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {currentTab.cards.map((card) => (
                      <div
                        key={card.eyebrow}
                        className="rounded-[16px] border border-[var(--ct-border)] bg-[var(--ct-bg)] p-4"
                      >
                        <p className="text-[12px] text-[var(--ct-muted)]">{card.eyebrow}</p>
                        <p
                          className={`mt-1 truncate font-semibold ${
                            card.mono ? "font-mono text-[13px]" : "text-[15px]"
                          } ${card.highlight ? "text-[var(--ct-crypto)]" : "text-[var(--ct-text)]"}`}
                        >
                          {card.headline}
                        </p>
                        <p className="mt-2 text-[12px] leading-relaxed text-[var(--ct-muted)]">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3-Column Feature Highlights */}
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Lock,
                    title: "Zero-Knowledge E2EE Delivery",
                    body: "Your digital file is encrypted in your browser before upload. We never see your content—we only hold ciphertext until each paid buyer's Fiber preimage unlocks it.",
                    href: `${basePath}/demo`,
                    cta: "Test digital checkout",
                  },
                  {
                    icon: Link2,
                    title: "Instant Payment Links",
                    body: "Product-name URLs (/pay/your-product) ready for WhatsApp, Instagram, and X the second you publish.",
                    href: `${basePath}/app/products`,
                    cta: "Create a product",
                  },
                  {
                    icon: Send,
                    title: "Live Fiber Payouts & BYO-FNN",
                    body: "Test instantly on our Pudge testnet relay or connect your own HTTPS Fiber Node RPC for self-custodial payouts.",
                    href: `${basePath}/app/payouts`,
                    cta: "View payouts",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex flex-col gap-2">
                      <span className="grid size-9 place-items-center rounded-xl bg-[var(--ct-accent-container)] text-[var(--ct-accent-text)]">
                        <Icon className="size-4" />
                      </span>
                      <h3 className="mt-1 text-[16px] font-semibold">{item.title}</h3>
                      <p className="text-[14px] leading-relaxed text-[var(--ct-muted)]">
                        {item.body}
                      </p>
                      <Link
                        href={item.href}
                        className="mt-1 text-[13px] font-semibold text-[var(--ct-accent-text)] hover:underline"
                      >
                        {item.cta}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Alternating 2-Column Feature Rows (How It Works) */}
          <section id="how-it-works" className="py-12">
            <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 sm:px-6">
              {/* Row 1 */}
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div>
                  <span className="text-[11px] font-semibold text-[var(--ct-accent-text)]">
                    Zero-knowledge digital delivery
                  </span>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                    End-to-end encrypted digital products. We never see it; we only hold it.
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ct-muted)]">
                    Digital products are valuable intellectual property. When you create a{" "}
                    <strong>Digital</strong> product, your browser encrypts it with AES-256-GCM
                    before upload and splits the key into two halves: one stays in your link&apos;s{" "}
                    <code className="font-mono text-[var(--ct-text)]">#</code> key fragment (never
                    sent to Cartly), and the other is locked behind each buyer&apos;s unique Fiber
                    HTLC preimage.
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`${basePath}/demo`}
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--ct-accent)] px-5 text-[14px] font-semibold text-[var(--ct-accent-ink)] shadow-sm transition-colors hover:bg-[var(--ct-accent-hover)]"
                    >
                      Try Digital Unlock
                    </Link>
                  </div>
                </div>
                <div className="rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)] p-6 sm:p-8">
                  <div className="rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 text-center shadow-sm">
                    <p className="text-[13px] font-semibold">Cartly Server File Visibility</p>
                    <p className="mt-3 text-4xl font-semibold tabular-nums text-[var(--ct-accent)]">
                      0 bytes
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--ct-muted)]">
                      Encrypted client-side before upload | Browser-verified SHA-256 on unlock
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--ct-border)] pt-4">
                      <div>
                        <p className="text-[11px] text-[var(--ct-muted)]">Client Cipher</p>
                        <p className="font-mono text-[13px] font-semibold">AES-256-GCM</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[var(--ct-muted)]">2-of-2 Key Split</p>
                        <p className="font-mono text-[13px] font-semibold text-[var(--ct-crypto)]">
                          #Key + Fiber HTLC
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2 (Reversed) */}
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div className="order-2 rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)] p-6 sm:p-8 lg:order-1">
                  <div className="space-y-3 rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-5 shadow-sm">
                    <p className="text-[13px] font-semibold">Live Fiber Activity</p>
                    {[
                      {
                        title: "SEA Fintech UI Kit",
                        badge: "E2EE Unlocked",
                        meta: "5.00 SUSD | Preimage + E2EE key verified in 0.4s",
                        tone: "bg-[var(--ct-success-bg)] text-[var(--ct-success)]",
                      },
                      {
                        title: "Fiber Commerce Playbook",
                        badge: "Unlocked",
                        meta: "5.00 CUSD | AES-256-GCM decrypted",
                        tone: "bg-[var(--ct-accent-container)] text-[var(--ct-accent-text)]",
                      },
                      {
                        title: "Verifiable Receipt Issued",
                        badge: "SHA-256",
                        meta: "Receipt commitment anchored on Fiber",
                        tone: "bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]",
                      },
                    ].map((ev) => (
                      <div
                        key={ev.title}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold">{ev.title}</p>
                          <p className="truncate text-[11px] text-[var(--ct-muted)]">{ev.meta}</p>
                        </div>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${ev.tone}`}>
                          {ev.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <span className="text-[11px] font-semibold text-[var(--ct-accent-text)]">
                    Crash-safe commerce
                  </span>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                    State-aware checkout that never double-charges
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ct-muted)]">
                    Every checkout syncs local browser state with PostgreSQL and your Fiber node. If
                    a buyer closes their tab mid-payment or hits retry on a flaky connection,
                    idempotency keys guarantee zero duplicate payments and instant session recovery.
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`${basePath}/app`}
                      className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--ct-accent)] px-5 text-[14px] font-semibold text-[var(--ct-accent-ink)] shadow-sm transition-colors hover:bg-[var(--ct-accent-hover)]"
                    >
                      Explore Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Comparison Section */}
          <section id="comparison" className="py-16 sm:py-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="flex flex-col items-center text-center">
                <span className="inline-flex items-center rounded-full border border-[var(--ct-border)] bg-[var(--ct-surface)] px-4 py-1.5 text-[12px] font-medium text-[var(--ct-muted)]">
                  Comparison
                </span>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.1]">
                  Why get paid
                  <br />
                  <span className="text-[var(--ct-accent)]">through Cartly?</span>
                </h2>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-2">
                <div className="flex flex-col">
                  <div className="mb-4 flex h-9 items-center justify-center">
                    <h3 className="text-lg font-medium text-[var(--ct-muted)] sm:text-xl">
                      Custodial gateways
                    </h3>
                  </div>
                  <div className="flex-1 rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 sm:p-8">
                    <ul className="space-y-5">
                      {[
                        "The gateway holds your money",
                        "Percent fees and chargeback risk",
                        "Platform sees your digital files",
                        "Slow payouts and settlement delays",
                        "Proof is just the gateway's word",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-3.5 text-[15px] text-[var(--ct-muted)]">
                          <X className="size-4 shrink-0 text-[var(--ct-muted)]" />
                          <span className="line-through">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="mb-4 flex h-9 items-center justify-center gap-2.5">
                    <CartlyLogo className="size-7 rounded-lg" />
                    <h3 className="text-lg font-semibold sm:text-xl">Cartly</h3>
                  </div>
                  <div className="flex-1 rounded-[20px] border border-[var(--ct-accent)] bg-[var(--ct-surface)] p-6 shadow-sm sm:p-8">
                    <ul className="space-y-5">
                      {[
                        "Money goes straight to your Fiber node",
                        "Sub-second settlement, near-zero fees",
                        "Zero-knowledge E2EE — Cartly never sees your files",
                        "Accept CKB, SUSD, and CUSD on one link",
                        "Verifiable Fiber receipt + on-chain Spore DOB",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-3.5 text-[15px] font-medium">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]">
                            <Check className="size-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. FAQ Accordion */}
          <section id="faq" className="py-16 sm:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="text-center">
                <h2 className="text-3xl font-semibold tracking-tight">Questions and answers</h2>
                <p className="mt-2 text-[15px] text-[var(--ct-muted)]">
                  Everything you need to know about selling with Cartly on Nervos Fiber Network
                </p>
              </div>
              <div className="mt-8 space-y-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-[18px] border border-[var(--ct-border)] bg-[var(--ct-surface)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`size-4 shrink-0 text-[var(--ct-muted)] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-[14px] leading-relaxed text-[var(--ct-muted)]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 9. Final Callout Banner */}
          <section className="pb-16 pt-4">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col items-start justify-between gap-4 rounded-[22px] bg-[var(--ct-accent)] px-6 py-6 text-[var(--ct-accent-ink)] shadow-sm sm:flex-row sm:items-center sm:px-8">
                <p className="text-lg font-semibold tracking-tight sm:text-xl">
                  Zero-knowledge digital delivery, instant Fiber sales, and verifiable receipts in
                  one place
                </p>
                <Link
                  href={`${basePath}/demo`}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[var(--ct-surface)] px-4 text-[14px] font-semibold text-[var(--ct-text)] transition-colors hover:bg-[var(--ct-surface-2)]"
                >
                  Try live demo
                </Link>
              </div>
            </div>
          </section>

          {/* 10. Bottom Footer */}
          <footer className="border-t border-[var(--ct-border)] bg-[var(--ct-surface)] py-12">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3">
                <CartlyLogo className="size-9" />
                <div>
                  <p className="text-base font-semibold">Cartly</p>
                  <p className="text-[12px] text-[var(--ct-muted)]">
                    Zero-knowledge hosted merchant checkout on Nervos Fiber Network
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-6 text-[13px] font-medium text-[var(--ct-muted)]">
                <Link href={`${basePath}/demo`} className="hover:text-[var(--ct-text)]">
                  Live Demo
                </Link>
                <Link href={`${basePath}/pay`} className="hover:text-[var(--ct-text)]">
                  Hosted Checkout
                </Link>
                <Link href={`${basePath}/receipt`} className="hover:text-[var(--ct-text)]">
                  Receipts
                </Link>
                <Link href={`${basePath}/app`} className="hover:text-[var(--ct-text)]">
                  Overview
                </Link>
                <Link href={`${basePath}/app/products`} className="hover:text-[var(--ct-text)]">
                  Products
                </Link>
                <Link href={`${basePath}/app/sales`} className="hover:text-[var(--ct-text)]">
                  Sales
                </Link>
                <Link href={`${basePath}/app/payouts`} className="hover:text-[var(--ct-text)]">
                  Payouts
                </Link>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
