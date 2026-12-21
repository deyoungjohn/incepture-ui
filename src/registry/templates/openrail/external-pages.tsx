"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSearch,
  FileText,
  KeyRound,
  Link2,
  Lock,
  Receipt,
  ShieldCheck,
  Sparkles,
  Store,
  Terminal,
  Webhook,
} from "lucide-react";
import { OpenRailFooter, OpenRailNav } from "./landing-page";
import { MOCK_ACCOUNT, MOCK_INVOICES, MOCK_PAYMENTS } from "./mock-data";

const H2 = "text-[clamp(28px,4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]";

function OpenRailShell({
  basePath = "/templates/openrail/preview",
  children,
}: {
  basePath?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="or-root min-h-screen bg-[var(--or-bg)] text-[var(--or-text)] antialiased">
      <OpenRailNav basePath={basePath} />
      <main>{children}</main>
      <OpenRailFooter basePath={basePath} />
    </div>
  );
}

/* ============================================================================
 * /features — Full Features Page (1:1 clone of openrail.incepture.dev/features)
 * ========================================================================== */
const ALL_FEATURES = [
  {
    id: "dashboards",
    title: "Dashboards And Analytics",
    subtitle:
      "Revenue by month, activity by day, top clients and the chains they pay from, all read from the payments booked onchain.",
    image: "/images/templates/openrail/landing/invoices.webp",
  },
  {
    id: "stores",
    title: "Store Integrations",
    subtitle:
      "A Shopify app and a WooCommerce plugin put stablecoins at checkout. Any other store or app does the same with one API call.",
    image: "/images/templates/openrail/landing/webhooks.webp",
  },
  {
    id: "confidential",
    title: "Confidential Payouts",
    subtitle:
      "Turn on the confidential balance and payments move into NEAR Intents' confidential balance, which only you can see. Withdraw from it to any supported chain.",
    image: "/images/templates/openrail/landing/confidential.webp",
  },
  {
    id: "statements",
    title: "Statements",
    subtitle:
      "Download a statement for any period, every payment listed. Its fingerprint proves the file was not edited after it was made.",
    image: "/images/templates/openrail/landing/statements.webp",
  },
  {
    id: "api",
    title: "API And Webhooks",
    subtitle:
      "An OpenAPI 3.1 API with keys you create and revoke, and signed webhooks for every invoice and checkout event, with a delivery log and test events.",
    image: "/images/templates/openrail/landing/webhooks.webp",
  },
  {
    id: "cash-out",
    title: "Cash Out",
    subtitle:
      "Send USDC from your balance to an address on the chain you choose, in one signature. Choose how much with the slider and see the price before you sign.",
    image: "/images/templates/openrail/landing/public_payout.webp",
  },
  {
    id: "invoices",
    title: "Invoices Paid From Any Chain",
    subtitle:
      "Send a pay link with line items and a due date. Your client pays with USDC or USDT from eight chains, or with ETH, SOL or NEAR, and you see it the moment it lands.",
    image: "/images/templates/openrail/landing/invoices.webp",
  },
  {
    id: "schedule",
    title: "Your Payout Schedule",
    subtitle:
      "Decide when held payments move: after each payment, once a day, once a week or once a month.",
    image: "/images/templates/openrail/landing/payout_settings.webp",
  },
];

export function OpenRailFeaturesPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  return (
    <OpenRailShell basePath={basePath}>
      <section className="relative isolate overflow-hidden text-center">
        <div className="mx-auto max-w-[1240px] px-4 pt-16 pb-12 sm:px-6">
          <p className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] px-3 py-1 text-[12.5px] font-medium">
            <Sparkles size={13} className="text-[var(--or-accent)]" /> Everything after the payment,
            too
          </p>
          <h1 className="mx-auto mt-6 max-w-[16ch] text-[clamp(36px,5.4vw,64px)] leading-[1.04] font-bold tracking-[-0.03em]">
            Powerful Features Built For Stablecoin Payments
          </h1>
          <p className="mx-auto mt-5 max-w-[58ch] text-[16px] leading-7 text-[var(--or-muted)]">
            Bill clients and run a checkout that takes stablecoins from any chain, then keep the
            books, prove them, and move the money where you want it.
          </p>
          <ul className="mx-auto mt-9 flex max-w-[780px] flex-wrap justify-center gap-2.5">
            {ALL_FEATURES.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="inline-flex h-10 items-center rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] px-4 text-[13px] font-medium hover:border-[var(--or-accent)] hover:text-[var(--or-accent-text)]"
                >
                  {f.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] space-y-12 px-4 py-12 pb-24 sm:px-6">
        {ALL_FEATURES.map((f) => (
          <article
            key={f.id}
            id={f.id}
            className="scroll-mt-28 overflow-hidden rounded-[28px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 sm:p-10"
          >
            <div className="max-w-2xl">
              <h2 className="text-[clamp(24px,3vw,34px)] leading-[1.1] font-extrabold tracking-[-0.03em]">
                {f.title}
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-[var(--or-muted)]">{f.subtitle}</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--or-border)] bg-[var(--or-bg)]">
              <img
                src={f.image}
                alt={f.title}
                className="w-full max-h-[460px] object-cover object-top"
              />
            </div>
          </article>
        ))}
      </section>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /use-cases — Shopify & WooCommerce (1:1 clone of openrail.incepture.dev/use-cases)
 * ========================================================================== */
const STORES = [
  {
    id: "shopify",
    name: "Shopify",
    tagline:
      "A Shopify app adds a stablecoin option at checkout and a pay block on the order page.",
    install:
      "The merchant installs the Openrail app, adds the manual payment method “Pay with stablecoins (Openrail)”, and puts the Openrail block on the Thank you and Order status pages.",
    steps: [
      "The buyer adds items to the cart and checks out, choosing “Pay with stablecoins (Openrail)”.",
      "The order is placed. The Openrail block on the order page shows “Pay with stablecoins”.",
      "The buyer picks a coin and a chain on Openrail’s hosted checkout and pays from a wallet or an exchange.",
      "The payment is booked on NEAR and Openrail’s pay page shows it as paid. Openrail sends the app a signed webhook for the order.",
    ],
    proved: [
      "A $28.00 order paid in USDT on BNB Chain, booked on NEAR mainnet",
      "The merchant still received USDC: a different coin and chain changed nothing for the store",
    ],
    limits: [
      "Not a native Shopify gateway — buyer chooses a manual payment method and pays from the order page.",
      "Buyer names are protected data, so these checkouts show “Store customer” in the dashboard.",
    ],
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    tagline:
      "A WordPress plugin makes Openrail a payment method at checkout, with the result on the order page.",
    install:
      "The merchant uploads the Openrail plugin, pastes an API key and the webhook secret in WooCommerce → Settings → Payments, and turns the method on.",
    steps: [
      "The buyer adds items to the cart and chooses “Pay with stablecoins” at checkout.",
      "The plugin creates one Openrail checkout for the order total and sends the buyer to the hosted pay page.",
      "The buyer picks a coin and a chain and pays from a wallet; the price is fixed before paying.",
      "The payment is booked on NEAR. The plugin checks the signed webhook and completes the order automatically.",
    ],
    proved: [
      "A $48.50 order paid in USDC on Arbitrum, booked on NEAR mainnet",
      "The order completed on its own from the signed webhook, with no one touching the store",
    ],
    limits: [
      "USD stores only. Partial or late payments place the order on hold for merchant review.",
      "Confirmation takes ~30–60s depending on source chain finality.",
    ],
  },
];

export function OpenRailUseCasesPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  return (
    <OpenRailShell basePath={basePath}>
      <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-10 sm:px-6">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--or-accent)]/40 bg-[var(--or-accent-soft)] px-3 py-1 text-[12.5px] font-semibold text-[var(--or-accent-text)]">
          <ShieldCheck size={14} /> Real stores · real money · NEAR mainnet
        </p>
        <h1 className="mt-5 max-w-[18ch] text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-extrabold tracking-[-0.03em]">
          Proven On Two Real Stores, With Real Payments
        </h1>
        <p className="mt-6 max-w-[64ch] text-[17px] leading-7 text-[var(--or-muted)]">
          Two real stores for Belmonte Apparels took stablecoin payments through Openrail on NEAR
          mainnet: a Shopify store and a WooCommerce store.
        </p>
      </section>

      <section className="mx-auto max-w-[1240px] space-y-10 px-4 pb-24 sm:px-6">
        {STORES.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className="scroll-mt-28 rounded-[28px] border border-[var(--or-border)] bg-[var(--or-surface)] p-7 sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className={H2}>{s.name}</h2>
                <p className="mt-2 max-w-2xl text-[15px] text-[var(--or-muted)]">{s.tagline}</p>
              </div>
              <Link
                href={`${basePath}/checkout`}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--or-accent)] px-5 text-[14px] font-semibold text-[var(--or-on-accent)]"
              >
                Try hosted checkout <ArrowUpRight size={15} />
              </Link>
            </div>

            <p className="mt-6 rounded-2xl border border-[var(--or-border)] bg-[var(--or-bg)] p-4 text-[14px] text-[var(--or-muted)]">
              <strong className="text-[var(--or-text)]">Setup:</strong> {s.install}
            </p>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-[var(--or-border)] bg-[var(--or-bg)] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--or-muted)]">
                  Flow
                </p>
                <ol className="mt-3 space-y-2.5 text-[14px] text-[var(--or-muted)]">
                  {s.steps.map((step, i) => (
                    <li key={step}>
                      <span className="font-semibold text-[var(--or-text)]">{i + 1}.</span> {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border border-[var(--or-border)] bg-[var(--or-bg)] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--or-success-text)]">
                  Proved on mainnet
                </p>
                <ul className="mt-3 space-y-2.5 text-[14px]">
                  {s.proved.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--or-success)]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[var(--or-border)] bg-[var(--or-bg)] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--or-warning)]">
                  Current limits
                </p>
                <ul className="mt-3 space-y-2.5 text-[14px] text-[var(--or-muted)]">
                  {s.limits.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <AlertTriangle size={15} className="mt-0.5 shrink-0 text-[var(--or-warning)]" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /how-it-works — 6 Steps (1:1 clone of openrail.incepture.dev/how-it-works)
 * ========================================================================== */
const HOW_STEPS = [
  {
    id: "create",
    title: "1. You ask to be paid",
    body: [
      "Sign in with a NEAR wallet. Create an invoice (client, line items, due date) or, from a store, open a checkout for an order with one API call.",
      "Each invoice or checkout gets its own account on NEAR, created by the Openrail contract (openrail.near). The account has no keys, so nobody can spend from it; only the contract's rules move what lands there.",
      "You get a pay link to send. Shopify and WooCommerce stores show it at checkout for you.",
    ],
  },
  {
    id: "pay",
    title: "2. Your client pays from any chain",
    body: [
      "On the pay page the client picks a coin and a chain: USDC or USDT on NEAR, Base, Arbitrum, Ethereum, Solana, Polygon, Optimism or BNB Chain, or ETH, SOL and NEAR.",
      "They pay from a connected wallet, or send from an exchange to a one-time deposit address. NEAR Intents swaps it to USDC on the way, and the price is shown before they pay.",
      "A payment can be split over several chains, and a partial payment is kept until the rest arrives.",
    ],
  },
  {
    id: "book",
    title: "3. The contract books it on NEAR",
    body: [
      "When the money lands in the invoice's account, the contract books it: the invoice is paid, the 0.25% fee is taken, and an event is written on NEAR mainnet.",
      "A watcher service asks the contract to book as soon as it sees the money, but anyone can call the same function, so a booking never depends on Openrail being up.",
    ],
  },
  {
    id: "receive",
    title: "4. The money reaches you",
    body: [
      "Your share is held under your own account on NEAR Intents, never by Openrail, then sent on your schedule: after each payment, daily, weekly or monthly.",
      "Choose where it goes: USDC on the chain you pick, or your confidential balance on NEAR Intents, which only you can see.",
    ],
  },
  {
    id: "records",
    title: "5. The records keep themselves",
    body: [
      "Every payment gets a receipt page and a PDF with its explorer links and the fingerprint (a hash) of the terms both sides saw.",
      "Download a statement for any period; its fingerprint proves the file was not changed.",
    ],
  },
  {
    id: "connect",
    title: "6. Your systems and agents stay in step",
    body: [
      "The REST API (OpenAPI 3.1) does everything the app does, with API keys you create and revoke.",
      "Signed webhooks tell your store or backend when an invoice is paid, partly paid, late or closed.",
      "An MCP server lets an AI agent check payments, fetch receipts, send pay links and prepare invoices; it holds no keys, and you sign.",
    ],
  },
];

export function OpenRailHowItWorksPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-[880px] px-4 pt-10 pb-24 sm:px-6">
        <p className="text-[14px] font-semibold text-[var(--or-accent-text)]">How it works</p>
        <h1 className="mt-2 text-[clamp(36px,6vw,64px)] leading-[1.02] font-extrabold tracking-[-0.03em]">
          From Pay Link To Your Wallet
        </h1>
        <p className="mt-5 text-[17px] leading-7 text-[var(--or-muted)]">
          Openrail lets a business get paid in stablecoins. You send an invoice or open a checkout;
          your client pays from the chain their money is on; a contract on NEAR books the payment
          where anyone can check it; and the money reaches you as USDC on the chain you choose.
        </p>

        <ol className="mt-12 space-y-4">
          {HOW_STEPS.map((s) => (
            <li key={s.id} id={s.id}>
              <article className="rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 sm:p-8">
                <h2 className="text-[clamp(22px,2.6vw,28px)] leading-[1.15] font-extrabold tracking-[-0.02em]">
                  {s.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {s.body.map((b) => (
                    <li key={b} className="flex gap-3 text-[15.5px] leading-7 text-[var(--or-muted)]">
                      <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[var(--or-accent)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-14 items-center rounded-full bg-[var(--or-accent)] px-6 text-[15px] font-semibold text-[var(--or-on-accent)] hover:bg-[var(--or-accent-hover)]"
          >
            Open the app
          </Link>
          <Link
            href={`${basePath}/proof`}
            className="inline-flex h-14 items-center rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] px-6 text-[15px] font-semibold hover:bg-[var(--or-surface-2)]"
          >
            Inspect onchain proof
          </Link>
        </div>
      </div>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /proof — Onchain Proof Ledger (1:1 clone of openrail.incepture.dev/proof)
 * ========================================================================== */
const PROOF_ROWS = [
  { type: "Checkout paid", amount: "128.40", chain: "Arbitrum", tx: "4wFEBE6KaMvdXU1TwH8SmdC7NGDA3q5T", date: "Nov 18, 2026" },
  { type: "Invoice payment booked", amount: "240.00", chain: "Solana", tx: "5bLrANGUiNQjPzRVscgTrfxRUV9bofifo", date: "Nov 17, 2026" },
  { type: "Checkout paid", amount: "74.50", chain: "NEAR", tx: "Eo1rLiwGmD6o4ufiLAPTHbF6vLhCvszX", date: "Nov 16, 2026" },
  { type: "Checkout paid", amount: "112.00", chain: "Polygon", tx: "1U5V144RTPyF8aATsAgzHAbg8YeZx23Y", date: "Nov 15, 2026" },
  { type: "Invoice payment booked", amount: "185.10", chain: "Base", tx: "Fwdo6CjVKRdEP5XNr3FpiRBFuf3QERU1", date: "Nov 14, 2026" },
  { type: "Checkout paid", amount: "96.00", chain: "Optimism", tx: "8kQmN2PxL9tVzR4sYwBcD1eFgHjKmNpQ", date: "Nov 13, 2026" },
  { type: "Invoice payment booked", amount: "164.00", chain: "BNB Chain", tx: "3zXcV7BnM5kLqW2pRtYuI9oPaSdFgHjK", date: "Nov 12, 2026" },
];

export function OpenRailProofPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  const [filter, setFilter] = useState<"all" | "checkout" | "invoice">("all");
  const filtered = PROOF_ROWS.filter((r) =>
    filter === "all"
      ? true
      : filter === "checkout"
      ? r.type === "Checkout paid"
      : r.type === "Invoice payment booked"
  );

  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-[1240px] px-4 pt-10 pb-24 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[14px] font-semibold text-[var(--or-accent-text)]">Proof</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--or-accent)]/40 bg-[var(--or-accent-soft)] px-3 py-1 text-[12.5px] font-semibold text-[var(--or-accent-text)]">
            Demo business · Belmonte Apparels
          </span>
        </div>
        <h1 className="mt-2 text-[clamp(36px,6vw,72px)] leading-[1] font-extrabold tracking-[-0.03em]">
          Every Payment, Onchain
        </h1>
        <p className="mt-5 max-w-[64ch] text-[16px] leading-7 text-[var(--or-muted)]">
          Transactions of <strong className="text-[var(--or-text)]">Belmonte Apparels</strong>{" "}
          booked through <code className="font-mono text-[var(--or-accent-text)]">openrail.near</code>{" "}
          on NEAR mainnet. Each row links to its cryptographic receipt.
        </p>

        <dl className="mt-8 grid max-w-[640px] grid-cols-3 gap-3">
          {[
            ["Transactions", String(PROOF_ROWS.length)],
            ["Payments booked", String(PROOF_ROWS.length)],
            ["Paid in", "$1,000.00"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-4">
              <dt className="text-[13px] text-[var(--or-muted)]">{k}</dt>
              <dd className="mt-1 text-[32px] leading-[1.1] font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex gap-2">
          {(["all", "checkout", "invoice"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                filter === f
                  ? "bg-[var(--or-accent)] text-[var(--or-on-accent)]"
                  : "border border-[var(--or-border)] bg-[var(--or-surface)] text-[var(--or-muted)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--or-border)] bg-[var(--or-surface-2)] text-xs text-[var(--or-muted)]">
              <tr>
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Source Chain</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Transaction</th>
                <th className="px-4 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--or-border)]">
              {filtered.map((r) => (
                <tr key={r.tx} className="hover:bg-[var(--or-surface-2)]/50">
                  <td className="px-4 py-3 font-medium">{r.type}</td>
                  <td className="px-4 py-3 text-[var(--or-muted)]">{r.chain}</td>
                  <td className="px-4 py-3 text-[var(--or-muted)]">{r.date}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <Link
                      href={`${basePath}/receipt`}
                      className="inline-flex items-center gap-1 text-[var(--or-accent-text)] hover:underline"
                    >
                      {r.tx.slice(0, 14)}… <ExternalLink size={12} />
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">${r.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /developers — Quickstart & API Reference (1:1 clone of openrail.incepture.dev/developers)
 * ========================================================================== */
export function OpenRailDevelopersPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  const steps = [
    {
      title: "1. Get an API key",
      body: "Sign in with a NEAR wallet, open API Integration, and create a secret key.",
      code: `export API=https://api.openrail.incepture.dev\nexport OPENRAIL_SECRET_KEY=or_sk_live_...`,
    },
    {
      title: "2. Create a checkout",
      body: "One call per order. The same order_ref returns the same checkout, so retries are safe.",
      code: `curl -s -X POST "$API/v1/checkouts" \\\n  -H "Authorization: Bearer $OPENRAIL_SECRET_KEY" \\\n  -H "Idempotency-Key: order-1042" \\\n  -d '{"order_ref":"1042","amount_usd":"48.50"}'`,
    },
    {
      title: "3. Verify signed webhooks",
      body: "Each delivery includes Openrail-Signature: t=…,v1=… (HMAC-SHA256 over timestamp + raw body).",
      code: `const expected = createHmac("sha256", secret).update(\`\${t}.\${rawBody}\`).digest("hex");\n// event.type === "checkout.paid" -> mark order paid`,
    },
  ];

  const groups = [
    {
      name: "Checkouts",
      icon: Store,
      rows: [
        ["POST", "/v1/checkouts", "Open a hosted checkout for an order"],
        ["GET", "/v1/checkouts/{id}", "A checkout, its status and payments"],
        ["POST", "/v1/checkouts/{id}/accept_late", "Keep a payment that came after expiry"],
      ],
    },
    {
      name: "Invoices",
      icon: FileText,
      rows: [
        ["POST", "/v1/invoices", "Create and issue an invoice"],
        ["GET", "/v1/invoices", "List your invoices"],
        ["GET", "/v1/invoices/{id}/pdf", "Download the invoice PDF"],
      ],
    },
    {
      name: "Webhooks & Keys",
      icon: Webhook,
      rows: [
        ["POST", "/v1/webhooks", "Register a signed webhook endpoint"],
        ["POST", "/v1/keys", "Create a scoped API key"],
      ],
    },
  ];

  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-[1160px] px-4 pt-12 pb-24 sm:px-6">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] px-3 py-1 text-xs font-semibold text-[var(--or-accent-text)]">
          <Terminal size={13} /> OpenAPI 3.1 · REST + Signed Webhooks
        </p>
        <h1 className="mt-5 text-[clamp(36px,5.4vw,64px)] leading-[1.03] font-extrabold tracking-[-0.03em]">
          Build Stablecoin Payments In Five Minutes
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-7 text-[var(--or-muted)]">
          Create a checkout with one call, get a signed webhook when it is paid, and read every
          invoice and statement over a clean REST API.
        </p>

        <div className="mt-12 space-y-6">
          {steps.map((s) => (
            <div
              key={s.title}
              className="rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6"
            >
              <h2 className="text-lg font-bold">{s.title}</h2>
              <p className="mt-1 text-sm text-[var(--or-muted)]">{s.body}</p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0b0d17] p-4 font-mono text-xs leading-relaxed text-[#d6dbff]">
                {s.code}
              </pre>
            </div>
          ))}
        </div>

        <h2 className={`mt-16 ${H2}`}>API Endpoints</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {groups.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.name}
                className="rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Icon size={18} className="text-[var(--or-accent)]" />
                  <span>{g.name}</span>
                </div>
                <ul className="mt-4 space-y-3 text-xs">
                  {g.rows.map(([method, path, desc]) => (
                    <li key={path} className="border-t border-[var(--or-border)] pt-3">
                      <span className="rounded bg-[var(--or-accent-soft)] px-1.5 py-0.5 font-mono font-semibold text-[var(--or-accent-text)]">
                        {method}
                      </span>{" "}
                      <code className="font-mono font-medium">{path}</code>
                      <p className="mt-1 text-[var(--or-muted)]">{desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /agents — Agent MCP Server (1:1 clone of openrail.incepture.dev/agents)
 * ========================================================================== */
export function OpenRailAgentsPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  const tools = [
    { icon: FileSearch, name: "list_claims", body: "Lists your invoices and checkouts, filtered by status." },
    { icon: CheckCircle2, name: "claim_status", body: "What one invoice is owed, what has been booked on NEAR, and whether it is settled." },
    { icon: Receipt, name: "receipt", body: "The receipt of a payment, with its explorer links and onchain proof." },
    { icon: Link2, name: "quote_pay_link", body: "The pay link to send a client and a live price for a chosen coin and chain." },
    { icon: KeyRound, name: "prepare_invoice", body: "Prepares a new invoice as an unsigned transaction and approval link: you sign in your wallet." },
  ];

  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-[1160px] px-4 pt-12 pb-24 sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] p-1 pr-3 text-[13px] font-medium">
          <span className="rounded-full bg-[var(--or-accent)] px-2.5 py-1 text-[var(--or-on-accent)]">
            Agent MCP
          </span>
          <span className="text-[var(--or-accent-text)]">Model Context Protocol server</span>
        </p>
        <h1 className="mt-6 max-w-[16ch] text-[clamp(36px,5vw,60px)] leading-[1.03] font-bold tracking-[-0.03em]">
          Let Your Agent Run The Books. <span className="text-[var(--or-accent)]">You Sign.</span>
        </h1>
        <p className="mt-5 max-w-[54ch] text-[17px] leading-7 text-[var(--or-muted)]">
          Connect any agent that speaks MCP to Openrail. It checks what was paid, fetches receipts,
          sends pay links and prepares invoices. It holds no keys: every invoice it prepares waits
          for your signature.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.name}
                className="rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--or-accent-soft)] text-[var(--or-accent-text)]">
                  <Icon size={18} />
                </span>
                <p className="mt-4 font-mono text-sm font-semibold">{t.name}</p>
                <p className="mt-2 text-sm text-[var(--or-muted)]">{t.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-[24px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-base font-bold">
            <Bot size={18} className="text-[var(--or-accent)]" />
            <span>MCP Client Configuration</span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0b0d17] p-4 font-mono text-xs leading-relaxed text-[#d6dbff]">{`{
  "mcpServers": {
    "openrail": {
      "command": "node",
      "args": ["<path>/services/mcp/bin/openrail-mcp.mjs"],
      "env": {
        "OPENRAIL_API_URL": "https://openrail.incepture.dev",
        "OPENRAIL_API_KEY": "<an API key from API Integration>"
      }
    }
  }
}`}</pre>
        </div>
      </div>
    </OpenRailShell>
  );
}

/* ============================================================================
 * /checkout, /receipt, /docs, /demo (existing exports upgraded with OpenRailShell)
 * ========================================================================== */
export function SettlementRailCheckoutPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  const [chain, setChain] = useState("Base");
  const [token, setToken] = useState("USDC");
  const [paid, setPaid] = useState(false);
  const checkout = MOCK_PAYMENTS[0];

  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-[24px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[var(--or-border)] pb-4">
            <div>
              <p className="text-xs font-medium text-[var(--or-muted)]">Hosted Checkout</p>
              <h1 className="mt-1 text-xl font-bold">{MOCK_ACCOUNT.businessName}</h1>
            </div>
            <span className="rounded-full bg-[var(--or-accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--or-accent-text)]">
              {checkout.reference}
            </span>
          </div>

          <div className="mt-6 flex items-baseline justify-between">
            <span className="text-sm text-[var(--or-muted)]">Amount due</span>
            <span className="text-4xl font-extrabold tabular-nums">
              ${checkout.amountUsd.toFixed(2)}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-[var(--or-muted)]">Pay with</label>
              <div className="mt-2 flex gap-2">
                {["USDC", "USDT", "ETH"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setToken(t)}
                    className={`flex-1 rounded-xl border py-2 text-xs font-semibold cursor-pointer ${
                      token === t
                        ? "border-[var(--or-accent)] bg-[var(--or-accent-soft)] text-[var(--or-accent-text)]"
                        : "border-[var(--or-border)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--or-muted)]">Network</label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Base", "Arbitrum", "Solana", "NEAR"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setChain(c)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      chain === c
                        ? "border-[var(--or-accent)] bg-[var(--or-accent-soft)] text-[var(--or-accent-text)]"
                        : "border-[var(--or-border)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[var(--or-border)] bg-[var(--or-bg)] p-4 text-xs text-[var(--or-muted)]">
            <div className="flex justify-between">
              <span>Route</span>
              <span className="font-semibold text-[var(--or-text)]">
                {token} on {chain} → USDC on NEAR
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span>Protocol fee (0.25%)</span>
              <span className="tabular-nums">$0.32</span>
            </div>
          </div>

          {paid ? (
            <div className="mt-6 rounded-xl bg-[var(--or-success)]/15 p-4 text-sm font-medium text-[var(--or-success-text)]">
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={16} /> Payment booked on NEAR mainnet
              </p>
              <Link
                href={`${basePath}/receipt`}
                className="mt-2 inline-flex items-center gap-1 text-xs underline"
              >
                Open cryptographic receipt <ArrowUpRight size={13} />
              </Link>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPaid(true)}
              className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-[var(--or-accent)] text-sm font-semibold text-[var(--or-on-accent)] hover:bg-[var(--or-accent-hover)] cursor-pointer"
            >
              Simulate {token} Payment on {chain}
            </button>
          )}
        </div>
      </div>
    </OpenRailShell>
  );
}

export function SettlementRailReceiptPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  const [copied, setCopied] = useState(false);
  const inv = MOCK_INVOICES[0];
  const hash = "4wFEBE6KaMvdXU1TwH8SmdC7NGDA3q5Tm9Qp1xR8";

  return (
    <OpenRailShell basePath={basePath}>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-[24px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--or-success)]/15 px-3 py-1 text-xs font-semibold text-[var(--or-success-text)]">
              <CheckCircle2 size={14} /> Booked on NEAR
            </span>
            <span className="font-mono text-xs text-[var(--or-muted)]">{inv.reference}</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tabular-nums">
            ${inv.amountUsd.toFixed(2)} USDC
          </h1>
          <p className="mt-1 text-sm text-[var(--or-muted)]">
            Paid by {inv.customer} to {MOCK_ACCOUNT.businessName}
          </p>

          <div className="mt-6 space-y-2.5 border-y border-[var(--or-border)] py-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--or-muted)]">Settlement Contract</span>
              <code className="font-mono">openrail.near</code>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--or-muted)]">Source Chain</span>
              <span>{inv.network}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--or-muted)]">Booking Tx</span>
              <button
                type="button"
                onClick={() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--or-accent-text)] cursor-pointer"
              >
                {hash.slice(0, 18)}… {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`${basePath}/proof`}
              className="inline-flex h-10 items-center rounded-full bg-[var(--or-accent)] px-4 text-xs font-semibold text-[var(--or-on-accent)]"
            >
              View in Proof Ledger
            </Link>
            <Link
              href={`${basePath}/app`}
              className="inline-flex h-10 items-center rounded-full border border-[var(--or-border)] px-4 text-xs font-semibold"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </div>
    </OpenRailShell>
  );
}

export function SettlementRailDocsPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  return <OpenRailDevelopersPage basePath={basePath} />;
}

export function SettlementRailDemoPage({
  basePath = "/templates/openrail/preview",
}: {
  basePath?: string;
}) {
  return <SettlementRailCheckoutPage basePath={basePath} />;
}
