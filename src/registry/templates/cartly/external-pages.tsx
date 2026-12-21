"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  FileDown,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CartlyExternalNav } from "./landing-page";
import { CARTLY_ORDERS, CARTLY_PRODUCTS } from "./mock-data";

/* ============================================================================
 * /demo — Live Demo Store (1:1 clone of cartly.incepture.dev/demo)
 * ========================================================================== */
export function CartlyDemoPage({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      <div className="border-b border-[var(--ct-border)] bg-[var(--ct-accent-container)] px-4 py-2.5 text-center text-[13px] text-[var(--ct-accent-text)]">
        Live Demo Store powered by <strong>Cartly</strong> on Nervos Fiber Network — try buying
        either encrypted digital download, then watch it settle live in the{" "}
        <Link href={`${basePath}/app`} className="font-semibold underline underline-offset-2">
          Merchant Dashboard
        </Link>
      </div>
      <CartlyExternalNav basePath={basePath} />

      <main className="mx-auto max-w-5xl px-6 pt-8 pb-20">
        <span className="inline-flex rounded-full bg-[var(--ct-crypto-bg)] px-3 py-1 text-xs font-semibold text-[var(--ct-crypto)]">
          Nervos Fiber Testnet | CKB &amp; CUSD
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Zero-knowledge digital delivery, settled over Fiber
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] text-[var(--ct-muted)]">
          Every demo product is encrypted client-side with AES-256-GCM. Paying the Fiber invoice
          reveals the HTLC preimage, which combines with the URL{" "}
          <code className="font-mono text-[13px]">#fragment</code> key to decrypt the file right
          inside your browser.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {CARTLY_PRODUCTS.slice(0, 2).map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between gap-6 rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]">
                    <Lock className="size-4" />
                  </span>
                  <span className="rounded-full bg-[var(--ct-success-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ct-success)]">
                    AES-256-GCM E2EE
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-[var(--ct-muted)]">
                  Encrypted digital download with 2-of-2 XOR key split and SHA-256 client integrity
                  verification.
                </p>
                <div className="mt-4 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] p-3 font-mono text-[11.5px] text-[var(--ct-muted)]">
                  /pay/{item.slug}#Y2FydGx5LWRlbW8temswMQ
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--ct-border)] pt-4">
                <span className="text-xl font-bold tabular-nums">
                  {item.price} {item.asset}
                </span>
                <Link
                  href={`${basePath}/pay`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)]"
                >
                  Open Hosted Checkout <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

/* ============================================================================
 * /faucet — CUSD Testnet Faucet (1:1 clone of cartly.incepture.dev/faucet)
 * ========================================================================== */
export function CartlyFaucetPage({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  const [address, setAddress] = useState("ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsqf9k8v2m");
  const [claimed, setClaimed] = useState(false);

  const recentClaims = [
    { addr: "ckt1qzda…9k8v2m", amount: "100.00 CUSD", tx: "0x8a4e…91c2", time: "2m ago" },
    { addr: "ckt1qyq9…3f7d1a", amount: "100.00 CUSD", tx: "0x4b12…08e7", time: "14m ago" },
    { addr: "ckt1qzx2…7c4b9e", amount: "100.00 CUSD", tx: "0x9f33…52a1", time: "41m ago" },
  ];

  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      <CartlyExternalNav basePath={basePath} />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ct-crypto-bg)] px-3 py-1 text-xs font-semibold text-[var(--ct-crypto)]">
          <Droplets className="size-3.5" /> Nervos Pudge Testnet · CUSD Stablecoin Faucet
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Claim Testnet CUSD for Fiber Checkout
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] text-[var(--ct-muted)]">
          Mint 100.00 test CUSD directly to your Nervos Pudge testnet address to test hosted
          checkout links, zero-knowledge E2EE unlocks, and merchant payouts.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["Drip Amount", "100.00 CUSD"],
            ["Daily Cap Remaining", "8,400 CUSD"],
            ["Total Claims", "142"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4">
              <p className="text-xs text-[var(--ct-muted)]">{k}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6">
          <label className="block text-xs font-semibold text-[var(--ct-muted)]">
            Nervos CKB Testnet Address (ckt1…)
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="h-11 flex-1 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 font-mono text-xs"
            />
            <button
              type="button"
              onClick={() => setClaimed(true)}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--ct-accent)] px-5 text-sm font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)] cursor-pointer"
            >
              Claim 100 CUSD
            </button>
          </div>
          {claimed && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--ct-success-bg)] px-4 py-3 text-xs font-medium text-[var(--ct-success)]">
              <CheckCircle2 className="size-4 shrink-0" />
              Dispatched 100.00 CUSD to {address.slice(0, 14)}… (tx 0x7c19…b4e2)
            </div>
          )}
        </div>

        <div className="mt-6 overflow-hidden rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)]">
          <div className="border-b border-[var(--ct-border)] px-5 py-3.5 text-sm font-semibold">
            Recent Testnet Claims
          </div>
          <div className="divide-y divide-[var(--ct-border)] text-xs">
            {recentClaims.map((c) => (
              <div key={c.tx} className="flex items-center justify-between px-5 py-3">
                <span className="font-mono">{c.addr}</span>
                <span className="font-semibold text-[var(--ct-crypto)]">{c.amount}</span>
                <span className="font-mono text-[var(--ct-muted)]">{c.tx}</span>
                <span className="text-[var(--ct-muted)]">{c.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ============================================================================
 * /docs — 3-Column Documentation Shell (1:1 match to cartly.incepture.dev/docs)
 * ========================================================================== */
const CARTLY_DOC_GROUPS = [
  {
    group: "Getting started",
    items: [
      { slug: "introduction", title: "Introduction", body: "Cartly is a zero-knowledge hosted merchant checkout built natively on Nervos Fiber Network. Digital files encrypt client-side with AES-256-GCM before upload so Cartly only ever holds opaque ciphertext." },
      { slug: "quickstart", title: "Quickstart", body: "Publish your first encrypted digital product in under 60 seconds: upload your file in the browser, share the generated /pay/[slug]#key link, and receive sub-second Fiber settlements." },
    ],
  },
  {
    group: "Concepts",
    items: [
      { slug: "zk-e2ee", title: "Zero-Knowledge E2EE Delivery", body: "2-of-2 XOR key splitting guarantees 0 bytes of plaintext ever touch Cartly servers. Half the key stays in your payment link's #fragment and half is wrapped behind each buyer's Fiber HTLC preimage." },
      { slug: "hosted-checkout", title: "Hosted Payment Links", body: "Human-readable /pay/[slug] URLs ready for WhatsApp, Instagram, and X with JoyID passkey sign-in and BOLT-style Fiber QR invoices." },
    ],
  },
  {
    group: "Guides",
    items: [
      { slug: "byo-fnn", title: "Self-Hosted Fiber Node (BYO-FNN)", body: "Connect your own HTTPS Fiber Node RPC in Settings for direct non-custodial payouts, batch CSV dispatch, and keysend settlements." },
      { slug: "webhooks", title: "Signed Webhooks", body: "Verify HMAC-SHA256 webhook signatures on checkout.paid events with automatic idempotency protection." },
    ],
  },
  {
    group: "Reference",
    items: [
      { slug: "cusd-xudt", title: "CUSD xUDT Token Spec", body: "CartlyUSD (CUSD) testnet xUDT type script specification and Fiber node UDT whitelist YAML configuration." },
    ],
  },
];

const FLAT_CARTLY_DOCS = CARTLY_DOC_GROUPS.flatMap((g) => g.items);

export function CartlyDocsPage({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  const [active, setActive] = useState(FLAT_CARTLY_DOCS[0].slug);
  const [query, setQuery] = useState("");
  const currentIdx = Math.max(0, FLAT_CARTLY_DOCS.findIndex((d) => d.slug === active));
  const current = FLAT_CARTLY_DOCS[currentIdx] ?? FLAT_CARTLY_DOCS[0];
  const nextDoc = FLAT_CARTLY_DOCS[currentIdx + 1] ?? null;

  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      {/* Dedicated 3-Column Docs Header (matches live cartly.incepture.dev/docs) */}
      <header className="sticky top-0 z-40 border-b border-[var(--ct-border)] bg-[var(--ct-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Link href={basePath} className="text-base font-semibold tracking-tight">
              Cartly
            </Link>
            <span className="rounded-md bg-[var(--ct-accent-container)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ct-accent-text)]">
              Docs
            </span>
          </div>
          <div className="relative hidden w-72 sm:block">
            <Search className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[var(--ct-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the docs (Ctrl K)"
              className="h-9 w-full rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] pl-8 pr-3 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`${basePath}/app`}
              className="inline-flex h-9 items-center rounded-full bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)]"
            >
              Open the app
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr_200px]">
        {/* Left Sidebar */}
        <aside className="space-y-5">
          {CARTLY_DOC_GROUPS.map((grp) => (
            <div key={grp.group}>
              <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ct-muted)]">
                {grp.group}
              </p>
              <div className="space-y-0.5">
                {grp.items
                  .filter((d) => d.title.toLowerCase().includes(query.toLowerCase()))
                  .map((d) => (
                    <button
                      key={d.slug}
                      type="button"
                      onClick={() => setActive(d.slug)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium cursor-pointer ${
                        d.slug === active
                          ? "bg-[var(--ct-accent-container)] font-semibold text-[var(--ct-accent-text)]"
                          : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)]"
                      }`}
                    >
                      <BookOpen className="size-3.5 shrink-0" />
                      {d.title}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </aside>

        {/* Center Article */}
        <main className="min-w-0 rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 sm:p-10">
          <p className="text-xs font-semibold text-[var(--ct-accent-text)]">Cartly Documentation</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{current.title}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--ct-muted)]">{current.body}</p>
          <pre className="mt-6 overflow-x-auto rounded-2xl bg-[#141210] p-4 font-mono text-xs leading-relaxed text-[#f5e7d3]">{`// Zero-knowledge 2-of-2 XOR unwrap in buyer browser
const keyShare2 = xor(wrappedShare, sha256(htlcPreimage));
const fek = xor(urlFragmentKey, keyShare2);
const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, fek, ciphertext);`}</pre>
          {nextDoc && (
            <div className="mt-8 flex justify-end border-t border-[var(--ct-border)] pt-5">
              <button
                type="button"
                onClick={() => setActive(nextDoc.slug)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ct-border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--ct-surface-2)] cursor-pointer"
              >
                Next: {nextDoc.title} <ArrowRight className="size-3.5" />
              </button>
            </div>
          )}
        </main>

        {/* Right On This Page TOC */}
        <aside className="hidden lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ct-muted)]">
            On this page
          </p>
          <ul className="mt-3 space-y-2 border-l border-[var(--ct-border)] pl-3 text-xs text-[var(--ct-muted)]">
            <li className="font-semibold text-[var(--ct-accent-text)]">Overview</li>
            <li>Key split protocol</li>
            <li>Verification</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * /pay & /receipt (existing exports upgraded)
 * ========================================================================== */
export function CartlyHostedPayPage({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  const [settled, setSettled] = useState(false);
  const product = CARTLY_PRODUCTS[0];

  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      <CartlyExternalNav basePath={basePath} />
      <main className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ct-crypto-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ct-crypto)]">
            <Lock className="size-3.5" /> Zero-Knowledge Fiber Checkout
          </span>
          <h1 className="mt-3 text-2xl font-semibold">{product.title}</h1>
          <p className="mt-1 text-sm text-[var(--ct-muted)]">
            Nusantara Studio · Settled in {product.asset} on Nervos Fiber
          </p>

          <div className="mt-6 flex items-baseline justify-between border-y border-[var(--ct-border)] py-4">
            <span className="text-sm text-[var(--ct-muted)]">Total due</span>
            <span className="text-3xl font-bold tabular-nums">
              {product.price} {product.asset}
            </span>
          </div>

          {settled ? (
            <div className="mt-6 space-y-3 rounded-2xl bg-[var(--ct-success-bg)] p-4 text-sm text-[var(--ct-success)]">
              <p className="flex items-center gap-2 font-semibold">
                <Sparkles className="size-4" /> HTLC Preimage Verified · AES-256-GCM Decrypted
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`${basePath}/receipt`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--ct-accent)] px-3.5 text-xs font-semibold text-[var(--ct-accent-ink)]"
                >
                  <FileDown className="size-3.5" /> View Verifiable Receipt
                </Link>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSettled(true)}
              className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[var(--ct-accent)] text-sm font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)] cursor-pointer"
            >
              Pay {product.price} {product.asset} &amp; Decrypt File
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export function CartlyReceiptPage({
  basePath = "/templates/cartly/preview",
}: {
  basePath?: string;
}) {
  const [copied, setCopied] = useState(false);
  const order = CARTLY_ORDERS[0];

  return (
    <div className="ct-root min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      <CartlyExternalNav basePath={basePath} />
      <main className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-[24px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ct-success-bg)] px-3 py-1 text-xs font-semibold text-[var(--ct-success)]">
              <ShieldCheck className="size-3.5" /> Fiber Proof Verified
            </span>
            <span className="font-mono text-xs text-[var(--ct-muted)]">{order.id}</span>
          </div>
          <h1 className="mt-4 text-2xl font-semibold">{order.product}</h1>
          <p className="mt-1 text-3xl font-bold tabular-nums">{order.amount}</p>

          <div className="mt-6 space-y-2.5 border-y border-[var(--ct-border)] py-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--ct-muted)]">Buyer</span>
              <span className="font-medium">{order.buyer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ct-muted)]">SHA-256 File Commitment</span>
              <button
                type="button"
                onClick={() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="inline-flex items-center gap-1 font-mono text-[var(--ct-crypto)] cursor-pointer"
              >
                9f86d081…49a2 {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Link
              href={`${basePath}/app`}
              className="inline-flex h-10 items-center rounded-xl bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)]"
            >
              Open Merchant Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
