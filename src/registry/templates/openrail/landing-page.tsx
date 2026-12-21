"use client";

import "./tokens.css";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  Lock,
  Menu,
  Plug,
  ShoppingCart,
  Store,
  Wallet,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const H2 = "text-[clamp(28px,4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]";
const H2_CARD = "text-[clamp(24px,2.6vw,32px)] leading-[1.05] font-extrabold tracking-[-0.03em]";
const BODY_L = "text-[18px] leading-7 font-normal text-[var(--or-muted)]";
const BODY = "text-[15px] leading-6 font-normal text-[var(--or-muted)]";

const CHAINS = {
  ethereum: "Ethereum",
  base: "Base",
  arbitrum: "Arbitrum",
  optimism: "Optimism",
  polygon: "Polygon",
  bnb: "BNB Chain",
  solana: "Solana",
  near: "NEAR",
} as const;

type ChainId = keyof typeof CHAINS;

const CHAIN_FILE: Record<ChainId, string> = {
  ethereum: "ethereum",
  base: "base",
  arbitrum: "arbitrum",
  optimism: "optimism",
  polygon: "polygon",
  bnb: "bsc",
  solana: "solana",
  near: "near",
};

const COIN_FILE: Record<string, string> = {
  USDC: "usdc",
  USDT: "usdt",
  ETH: "ethereum",
  SOL: "solana",
  NEAR: "near",
};

const CHAIN_COLOR: Record<string, string> = {
  base: "#0052ff",
  arbitrum: "#28a0f0",
  ethereum: "#627eea",
  optimism: "#ff0420",
  polygon: "#8247e5",
  bnb: "#f0b90b",
  solana: "#14f195",
  near: "#00c08b",
};

function ChainIcon({ chain, size = 20 }: { chain: ChainId; size?: number }) {
  return (
    <img
      src={`/images/templates/openrail/icons/${CHAIN_FILE[chain]}.svg`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="block shrink-0 rounded-full"
    />
  );
}

function CoinIcon({ asset, size = 20 }: { asset: string; size?: number }) {
  const file = COIN_FILE[asset.toUpperCase()];
  if (!file) return null;
  return (
    <img
      src={`/images/templates/openrail/icons/${file}.svg`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="block shrink-0 rounded-full"
    />
  );
}

function Brand({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <img
      src="/images/templates/openrail/brand/wordmark.svg"
      alt="Openrail"
      className={className}
    />
  );
}

function BrandMark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <img
      src="/images/templates/openrail/brand/mark.svg"
      alt=""
      aria-hidden
      className={className}
    />
  );
}

function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (el === null || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - start) / 1400);
          setValue(to * (1 - Math.pow(1 - k, 3)));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  const text = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${to.toFixed(decimals)}${suffix}`}>
      <span aria-hidden className="tabular-nums">
        {prefix}
        {text}
        {suffix}
      </span>
    </span>
  );
}

function Toast({
  title,
  sub,
  amount,
  chain,
  className = "",
}: {
  title: string;
  sub: string;
  amount: string;
  chain: ChainId;
  className?: string;
}) {
  return (
    <div
      className={`flex w-[290px] items-center gap-3 rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] px-3.5 py-3 text-left ${className}`}
    >
      <ChainIcon chain={chain} size={28} />
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold text-[var(--or-text)]">{title}</p>
        <p className="text-[11.5px] text-[var(--or-muted)]">{sub}</p>
      </div>
      <span className="tabular-nums text-[13px] font-medium text-[var(--or-success-text)]">
        {amount}
      </span>
    </div>
  );
}

interface GlobeScene {
  dispose(): void;
  setColors(c: Record<string, string>): void;
}

function globeColors(): Record<string, string> {
  return {
    ink: "#F4F4FF",
    dim: "#7C82FF",
    accent: "#D6D8FF",
    mint: "#D6D8FF",
    bg: "#3F46FE",
  };
}

function OpenRailGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<GlobeScene | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const [THREE, world] = await Promise.all([
        import("three/webgpu"),
        import("@/registry/openrail-globe/world.js"),
      ]);
      if (cancelled || canvas.current === null) return;
      const s = (await world.mount(canvas.current, {
        THREE,
        iconBase: "/images/templates/openrail/icons/",
        colors: globeColors,
        onRequest({ x, y }: { x: number; y: number }) {
          const chip = document.createElement("div");
          chip.className = "or-globe-chip";
          chip.innerHTML = "<i></i>payment <b>settled</b>";
          chip.style.left = `${x}px`;
          chip.style.top = `${y}px`;
          box.current?.append(chip);
          setTimeout(() => chip.remove(), 2500);
        },
      })) as GlobeScene;
      if (cancelled) {
        s.dispose();
        return;
      }
      scene.current = s;
      setReady(true);
    })().catch(() => undefined);
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div ref={box} className="relative aspect-square w-full">
      {ready ? null : (
        <svg
          viewBox="0 0 400 400"
          aria-hidden
          fill="none"
          stroke="currentColor"
          className="absolute inset-[8%] text-[var(--or-border)]"
        >
          <circle cx="200" cy="200" r="150" />
          <ellipse cx="200" cy="200" rx="60" ry="150" />
          <ellipse cx="200" cy="200" rx="115" ry="150" />
          <path d="M50 200h300M70 125h260M70 275h260" />
          <ellipse
            cx="200"
            cy="200"
            rx="190"
            ry="54"
            transform="rotate(-18 200 200)"
            strokeDasharray="3 6"
          />
        </svg>
      )}
      <canvas
        ref={canvas}
        role="img"
        aria-label="A globe of payments arriving from many chains and settling. Drag to spin, tap to send one."
        className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
    </div>
  );
}

const SAMPLE_PAYMENTS = [
  { type: "Checkout paid", amount_usd: "128.40", tx: "4wFEBE6KaMvdXU1TwH8SmdC7NGDA3q5T", date: "Nov 18, 2026" },
  { type: "Invoice payment booked", amount_usd: "240.00", tx: "5bLrANGUiNQjPzRVscgTrfxRUV9bofifo", date: "Nov 17, 2026" },
  { type: "Checkout paid", amount_usd: "74.50", tx: "Eo1rLiwGmD6o4ufiLAPTHbF6vLhCvszX", date: "Nov 16, 2026" },
  { type: "Checkout paid", amount_usd: "112.00", tx: "1U5V144RTPyF8aATsAgzHAbg8YeZx23Y", date: "Nov 15, 2026" },
  { type: "Invoice payment booked", amount_usd: "185.10", tx: "Fwdo6CjVKRdEP5XNr3FpiRBFuf3QERU1", date: "Nov 14, 2026" },
  { type: "Checkout paid", amount_usd: "96.00", tx: "8kQmN2PxL9tVzR4sYwBcD1eFgHjKmNpQ", date: "Nov 13, 2026" },
  { type: "Invoice payment booked", amount_usd: "164.00", tx: "3zXcV7BnM5kLqW2pRtYuI9oPaSdFgHjK", date: "Nov 12, 2026" },
];

function FauxDashboard() {
  const bars = [18, 42, 26, 64, 38, 88, 56];
  const slices: [ChainId, number][] = [
    ["arbitrum", 34],
    ["polygon", 22],
    ["base", 18],
    ["near", 16],
    ["solana", 10],
  ];
  let acc = 0;
  return (
    <div className="overflow-hidden rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)]">
      <div className="flex h-11 items-center gap-3 border-b border-[var(--or-border)] px-4">
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-3 rounded-full bg-[#ff5f57]" />
          <i className="size-3 rounded-full bg-[#febc2e]" />
          <i className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex h-7 w-full max-w-[360px] items-center justify-center gap-1.5 rounded-lg bg-[var(--or-surface-2)] text-[12px] text-[var(--or-muted)]">
          <Lock aria-hidden size={11} /> openrail.incepture.dev/app
        </span>
      </div>
      <div className="flex">
        <aside className="hidden w-[200px] shrink-0 border-r border-[var(--or-border)] p-4 md:block">
          <p className="mb-4 text-[15px] font-bold tracking-tight">Openrail</p>
          {[
            [LayoutGrid, "Dashboard", true],
            [FileText, "Invoices", false],
            [Wallet, "Cash out", false],
            [Plug, "API Integration", false],
          ].map(([Icon, label, on]) => {
            const I = Icon as typeof LayoutGrid;
            return (
              <p
                key={label as string}
                className={`mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] ${
                  on
                    ? "bg-[var(--or-accent)] text-[var(--or-on-accent)]"
                    : "text-[var(--or-muted)]"
                }`}
              >
                <I aria-hidden size={15} /> {label as string}
              </p>
            );
          })}
        </aside>
        <div className="min-w-0 flex-1 space-y-3 bg-[var(--or-bg)] p-4">
          <p className="text-[17px] font-semibold">Welcome back, Belmonte Apparels</p>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--or-border)] bg-[var(--or-surface)] p-3">
              <p className="text-[11.5px] text-[var(--or-muted)]">Revenue this month</p>
              <p className="text-[26px] leading-8 font-bold">
                <CountUp to={1000} decimals={2} prefix="$" />
              </p>
              <p className="text-[11px] text-[var(--or-success-text)]">+ every payment proven on NEAR</p>
            </div>
            <div className="rounded-xl border border-[var(--or-border)] bg-[var(--or-surface)] p-3">
              <p className="text-[11.5px] text-[var(--or-muted)]">Weekly activity</p>
              <div className="mt-1 flex h-[38px] items-end gap-1" aria-hidden>
                {bars.map((h, i) => (
                  <i
                    key={i}
                    className="flex-1 rounded-sm bg-[var(--or-accent)]/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--or-border)] bg-[var(--or-surface)] p-3">
              <p className="text-[11.5px] text-[var(--or-muted)]">Payments</p>
              <p className="text-[26px] leading-8 font-bold">
                <CountUp to={17} />
              </p>
              <p className="text-[11px] text-[var(--or-muted)]">invoices and checkouts</p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[var(--or-border)] bg-[var(--or-surface)] p-3">
              <svg viewBox="0 0 36 36" className="size-12 -rotate-90" aria-hidden>
                {slices.map(([c, p]) => {
                  const el = (
                    <circle
                      key={c}
                      cx="18"
                      cy="18"
                      r="15.9"
                      fill="none"
                      strokeWidth="5"
                      stroke={CHAIN_COLOR[c]}
                      strokeDasharray={`${p} ${100 - p}`}
                      strokeDashoffset={-acc}
                    />
                  );
                  acc += p;
                  return el;
                })}
              </svg>
              <div>
                <p className="text-[11.5px] text-[var(--or-muted)]">Clients paid from</p>
                <p className="text-[13px] font-semibold">5 chains</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-[var(--or-border)] bg-[var(--or-surface)]">
            <p className="border-b border-[var(--or-border)] px-3 py-2.5 text-[13px] font-semibold">
              Inflow
            </p>
            <table className="w-full text-[12.5px]">
              <tbody>
                {SAMPLE_PAYMENTS.slice(0, 5).map((r) => (
                  <tr key={r.tx} className="border-b border-[var(--or-border)] last:border-0">
                    <td className="px-3 py-2">
                      {r.type === "Checkout paid" ? "Store customer" : "Client"}
                    </td>
                    <td className="px-3 py-2 text-[var(--or-accent-text)]">
                      {r.type === "Checkout paid" ? "Checkout" : "Invoice"}
                    </td>
                    <td className="hidden px-3 py-2 font-mono text-[11.5px] text-[var(--or-muted)] sm:table-cell">
                      {r.tx.slice(0, 10)}…
                    </td>
                    <td className="tabular-nums px-3 py-2 text-right font-medium">
                      ${r.amount_usd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function FauxInvoice({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[300px] rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-4 text-[var(--or-text)] ${className}`}
    >
      <p className="text-[11.5px] text-[var(--or-muted)]">Invoice #4802461</p>
      <p className="tabular-nums mt-1 text-[28px] leading-8 font-bold">$240.00</p>
      <p className="text-[11.5px] text-[var(--or-muted)]">Due Nov 20, 2026 · Belmonte Apparels</p>
      <div className="mt-3 space-y-1.5 border-t border-[var(--or-border)] pt-3 text-[12.5px]">
        <p className="flex justify-between">
          <span>Linen shirt × 4</span>
          <span className="tabular-nums">$180.00</span>
        </p>
        <p className="flex justify-between">
          <span>Delivery</span>
          <span className="tabular-nums">$60.00</span>
        </p>
      </div>
      <p className="mt-3 text-[11.5px] text-[var(--or-muted)]">Pay from</p>
      <div className="mt-1.5 flex -space-x-1.5">
        {(
          ["near", "base", "arbitrum", "solana", "ethereum", "polygon", "optimism", "bnb"] as const
        ).map((c) => (
          <span key={c} className="rounded-full ring-2 ring-[var(--or-surface)]">
            <ChainIcon chain={c} size={22} />
          </span>
        ))}
      </div>
    </div>
  );
}

function FauxPay({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[300px] rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-4 text-[var(--or-text)] ${className}`}
    >
      <div className="mb-3 flex rounded-full bg-[var(--or-surface-2)] p-1 text-[12.5px] font-medium">
        <span className="flex-1 rounded-full bg-[var(--or-surface)] py-1.5 text-center">Wallet</span>
        <span className="flex-1 py-1.5 text-center text-[var(--or-muted)]">Exchange</span>
        <span className="flex-1 py-1.5 text-center text-[var(--or-muted)]">Split</span>
      </div>
      <div className="mb-2 rounded-xl border border-[var(--or-border)] px-3 py-2">
        <p className="text-[10.5px] text-[var(--or-muted)]">Pay with</p>
        <p className="flex items-center gap-2 text-[13.5px] font-medium">
          <CoinIcon asset="USDC" size={18} /> USDC
          <ChevronDown aria-hidden size={14} className="ml-auto text-[var(--or-muted)]" />
        </p>
      </div>
      <div className="mb-2 rounded-xl border border-[var(--or-border)] px-3 py-2">
        <p className="text-[10.5px] text-[var(--or-muted)]">Network</p>
        <p className="flex items-center gap-2 text-[13.5px] font-medium">
          <ChainIcon chain="near" size={18} /> NEAR
          <ChevronDown aria-hidden size={14} className="ml-auto text-[var(--or-muted)]" />
        </p>
      </div>
      <p className="mt-3 rounded-full bg-[var(--or-accent)] py-2.5 text-center text-[13px] font-semibold text-[var(--or-on-accent)]">
        Get price
      </p>
    </div>
  );
}

function CoinCards({ className = "" }: { className?: string }) {
  const cards: [ChainId, string, string][] = [
    ["near", "USDC", "from-[#00c08b] to-[#3f46fe]"],
    ["base", "USDC", "from-[#0052ff] to-[#7b8bff]"],
    ["solana", "USDT", "from-[#9945ff] to-[#14f195]"],
  ];
  return (
    <div className={`relative h-[240px] w-[380px] max-w-full ${className}`}>
      {cards.map(([c, coin, g], i) => (
        <div
          key={c}
          className={`absolute top-0 h-[200px] w-[150px] rounded-2xl bg-gradient-to-br p-4 text-white ${g}`}
          style={{ left: i * 112, top: i * 12, transform: `rotate(${(i - 1) * 6}deg)` }}
        >
          <span className="inline-block rounded-full bg-white/90 p-0.5">
            <ChainIcon chain={c} size={22} />
          </span>
          <p className="mt-16 text-[26px] leading-none font-extrabold tracking-tight">{coin}</p>
          <p className="mt-1 text-[11px] font-medium opacity-90">on {CHAINS[c]}</p>
        </div>
      ))}
    </div>
  );
}

function FauxAgent({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[300px] rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-4 font-mono text-[11.5px] text-[var(--or-text)] ${className}`}
    >
      <p className="text-[var(--or-muted)]">agent → openrail.create_invoice</p>
      <pre className="mt-2 whitespace-pre-wrap text-[var(--or-text)]">{`{ "client": "Northwind",
  "amount_usd": "250.00",
  "due": "2026-12-01" }`}</pre>
      <p className="mt-2 flex items-center gap-1.5 font-sans text-[12px] text-[var(--or-success-text)]">
        <CheckCircle2 aria-hidden size={14} /> Pay link ready
      </p>
    </div>
  );
}

const WORLD_MAP = [
  "                                                            ",
  "         ......        ..     .......................       ",
  "      ..............  ....   ..........................     ",
  "     ...............   ..   ............................    ",
  "      .............         ...........................     ",
  "       ...........         ............................     ",
  "        .........          ...... ......................    ",
  "         ......            .....   .................  .     ",
  "          ....              .....   ...............         ",
  "           ...               ....    ....   .......         ",
  "            ....              ...           .....   ...     ",
  "             .....             .              ..    ....    ",
  "             ......                                .....    ",
  "              .....                                 ...     ",
  "              ....                                          ",
  "              ..                                            ",
];

const FEATURE_CARDS = [
  {
    id: "dashboards",
    title: "Dashboards And Analytics",
    card: "Revenue, activity, top clients and chains, from the payments booked onchain.",
    icon: BarChart3,
  },
  {
    id: "stores",
    title: "Store Integrations",
    card: "A Shopify app and a WooCommerce plugin; any other store with one API call.",
    icon: Store,
  },
  {
    id: "confidential",
    title: "Confidential Payouts",
    card: "Move payments to a confidential balance on NEAR Intents and withdraw to any chain.",
    icon: Lock,
  },
  {
    id: "statements",
    title: "Statements",
    card: "Download a statement for any period; its fingerprint proves the file was not edited.",
    icon: FileSpreadsheet,
  },
  {
    id: "api",
    title: "API And Webhooks",
    card: "OpenAPI, API keys and signed webhooks for every invoice and checkout event.",
    icon: Code2,
  },
  {
    id: "checkout",
    title: "A Hosted Checkout",
    card: "A hosted checkout for any store, paid from any chain; your store hears back by webhook.",
    icon: ShoppingCart,
  },
  {
    id: "receipts",
    title: "Receipts",
    card: "A receipt page and PDF for every payment, with the explorer links and the terms fingerprint.",
    icon: FileCheck2,
  },
  {
    id: "agents",
    title: "Made For AI Agents",
    card: "An MCP server for your AI agent. It reads and prepares; you approve in your wallet.",
    icon: Bot,
  },
];

const RING_SCREENS = [
  {
    title: "Dashboard and analytics",
    description: "Revenue by month, weekly activity, top clients, and where each client paid from.",
    image: "/images/templates/openrail/landing/invoices.webp",
  },
  {
    title: "Statements",
    description: "A PDF for any period, every payment listed, with a fingerprint you can check.",
    image: "/images/templates/openrail/landing/statements.webp",
  },
  {
    title: "Cash out",
    description: "Send USDC from your balance to any chain you choose, in one signature.",
    image: "/images/templates/openrail/landing/public_payout.webp",
  },
  {
    title: "Confidential balance",
    description: "Payments move to a balance only you can see, and leave it when you say.",
    image: "/images/templates/openrail/landing/confidential.webp",
  },
  {
    title: "Payout settings",
    description: "Choose when held payments move: after each payment, daily, weekly or monthly.",
    image: "/images/templates/openrail/landing/payout_settings.webp",
  },
  {
    title: "API keys and webhooks",
    description: "Signed webhooks tell your store the moment an order is paid.",
    image: "/images/templates/openrail/landing/webhooks.webp",
  },
];

function ShowcaseRing() {
  const n = RING_SCREENS.length;
  const step = 360 / n;
  const stage = useRef<HTMLDivElement>(null);
  const rot = useRef(0);
  const target = useRef(0);
  const drag = useRef<{ x: number; start: number; v: number; t: number } | null>(null);
  const touchedAt = useRef(0);
  const [active, setActive] = useState(0);
  const [width, setWidth] = useState(640);

  useEffect(() => {
    const on = () => setWidth(Math.min(680, Math.max(280, window.innerWidth * 0.62)));
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const radius = width / 2 / Math.tan(Math.PI / n) + 40;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = rot.current;
    const frame = () => {
      if (drag.current === null) {
        rot.current += (target.current - rot.current) * (reduce ? 1 : 0.09);
      }
      const speed = Math.abs(rot.current - last);
      last = rot.current;
      const el = stage.current;
      if (el !== null) {
        el.style.transform = `translateZ(${-radius}px) rotateY(${-rot.current * step}deg)`;
        el.style.setProperty(
          "--ring-blur",
          speed > 0.004 && !reduce ? `blur(${Math.min(5, speed * 50).toFixed(2)}px)` : "none"
        );
      }
      const idx = ((Math.round(rot.current) % n) + n) % n;
      setActive((a) => (a === idx ? a : idx));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const auto = reduce
      ? 0
      : window.setInterval(() => {
          if (performance.now() - touchedAt.current > 6000 && drag.current === null) {
            target.current += 1;
          }
        }, 4200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(auto);
    };
  }, [n, radius, step]);

  const go = useCallback((d: number) => {
    touchedAt.current = performance.now();
    target.current = Math.round(target.current) + d;
  }, []);

  return (
    <div
      className="relative rounded-3xl outline-none select-none focus-visible:ring-2 focus-visible:ring-[var(--or-accent)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="The app, screen by screen"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        className="relative mx-auto h-[min(62vw,460px)] cursor-grab touch-pan-y [perspective:1800px] active:cursor-grabbing overflow-hidden"
        onPointerDown={(e) => {
          touchedAt.current = performance.now();
          drag.current = { x: e.clientX, start: rot.current, v: 0, t: performance.now() };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d === null) return;
          const next = d.start - (e.clientX - d.x) / (width * 0.9);
          const now = performance.now();
          d.v = (next - rot.current) / Math.max(1, now - d.t);
          d.t = now;
          rot.current = next;
        }}
        onPointerUp={() => {
          const d = drag.current;
          drag.current = null;
          if (d !== null) target.current = Math.round(rot.current + d.v * 220);
        }}
        onPointerCancel={() => {
          drag.current = null;
          target.current = Math.round(rot.current);
        }}
      >
        <div
          ref={stage}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
          style={{ width: 0, height: 0 }}
        >
          {RING_SCREENS.map((it, i) => (
            <figure
              key={it.title}
              aria-hidden={i !== active}
              className="absolute overflow-hidden rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] [backface-visibility:hidden]"
              style={{
                width,
                height: width * 0.62,
                left: -width / 2,
                top: -(width * 0.62) / 2,
                transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                filter: "var(--ring-blur, none)",
              }}
            >
              <img
                src={it.image}
                alt={it.title}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            </figure>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-[640px] items-center justify-between gap-4 px-4">
        <button
          type="button"
          aria-label="Previous screen"
          onClick={() => go(-1)}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--or-border)] hover:bg-[var(--or-surface-2)] cursor-pointer"
        >
          <ChevronLeft aria-hidden size={18} />
        </button>
        <div className="min-h-[72px] text-center" aria-live="polite">
          <p className="text-[18px] leading-[26px] font-semibold">{RING_SCREENS[active]?.title}</p>
          <p className="mt-1 text-[15px] leading-6 text-[var(--or-muted)]">
            {RING_SCREENS[active]?.description}
          </p>
        </div>
        <button
          type="button"
          aria-label="Next screen"
          onClick={() => go(1)}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--or-border)] hover:bg-[var(--or-surface-2)] cursor-pointer"
        >
          <ChevronRight aria-hidden size={18} />
        </button>
      </div>
    </div>
  );
}

const QA = [
  {
    q: "Who holds the money?",
    a: "Nobody but you. A payment lands in the invoice's own account on NEAR and the contract moves it only to the business that issued it. Openrail's services hold gas, never your funds.",
  },
  {
    q: "Which chains and coins can my clients pay with?",
    a: "USDC and USDT from NEAR, Base, Arbitrum, Ethereum, Solana, Polygon, Optimism and BNB Chain, plus ETH, SOL and NEAR. You receive USDC on the chain you choose.",
  },
  {
    q: "What does it cost?",
    a: "0.25% per payment. Network fees are tiny and the swap fee is shown before your client pays. No monthly fee.",
  },
  {
    q: "How do I know a payment is real?",
    a: "Every payment is booked by the contract openrail.near on NEAR mainnet. Each receipt links to the transactions on the explorer, and the Proof page lists recent ones.",
  },
  {
    q: "Can I keep my balance confidential?",
    a: "Yes. Turn on the confidential balance and payments move to NEAR Intents' confidential balance, which only you can see. Withdraw from it to any supported chain.",
  },
  {
    q: "Does it work with my store?",
    a: "There is a WooCommerce plugin and a Shopify app. Any other store or app creates a checkout with one API call and gets a signed webhook when it is paid.",
  },
  {
    q: "Can an AI agent use it?",
    a: "Yes. The MCP server lets an agent issue invoices, open checkouts and check what was paid, with the same rules as the API.",
  },
];

export function OpenRailNav({ basePath = "/templates/openrail/preview" }: { basePath?: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  const menus = [
    {
      label: "Features",
      items: [
        { label: "All features", href: `${basePath}/features`, note: "Everything Openrail does, screen by screen" },
        { label: "Invoices", href: `${basePath}/features#invoices`, note: "Bill a client; they pay from any chain" },
        { label: "Checkout", href: `${basePath}/checkout`, note: "A hosted stablecoin checkout for stores" },
        { label: "Confidential payouts", href: `${basePath}/features#confidential`, note: "A balance only you can see" },
        { label: "Agent MCP", href: `${basePath}/agents`, note: "Let an AI agent issue and track payments" },
      ],
    },
    {
      label: "Use cases",
      items: [
        { label: "Shopify", href: `${basePath}/use-cases#shopify`, note: "The Shopify app, proven on a real store" },
        { label: "WooCommerce", href: `${basePath}/use-cases#woocommerce`, note: "The WordPress plugin, proven on a real store" },
      ],
    },
    {
      label: "Developers",
      items: [
        { label: "Overview", href: `${basePath}/developers`, note: "Quickstart, API and docs on one page" },
        { label: "API reference", href: `${basePath}/docs`, note: "OpenAPI 3.1, every route" },
        { label: "Documentation", href: `${basePath}/docs`, note: "How it is built, part by part" },
        { label: "Live Receipt", href: `${basePath}/receipt`, note: "Cryptographic payment receipt page" },
      ],
    },
  ];

  return (
    <div className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
      <header
        className="relative mx-auto flex h-16 max-w-[1240px] items-center gap-6 rounded-full border border-[var(--or-glass-border)] px-3 backdrop-blur-md sm:px-4"
        style={{ backgroundColor: "var(--or-glass-bg)" }}
      >
        <Link href={basePath} aria-label="Openrail home" className="shrink-0">
          <Brand className="h-8 w-auto" />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-1 rounded-full p-1 lg:flex">
          {menus.map((m) => (
            <div
              key={m.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(m.label)}
              onMouseLeave={() => setOpenMenu((o) => (o === m.label ? null : o))}
            >
              <button
                type="button"
                aria-expanded={openMenu === m.label}
                onClick={() => setOpenMenu((o) => (o === m.label ? null : m.label))}
                className={`flex h-10 items-center gap-1 rounded-full px-4 text-[14px] font-medium transition-colors cursor-pointer ${
                  openMenu === m.label
                    ? "bg-[var(--or-accent)] text-[var(--or-on-accent)]"
                    : "text-[var(--or-text)] hover:bg-[var(--or-surface-2)]"
                }`}
              >
                {m.label}
                <ChevronDown
                  aria-hidden
                  size={14}
                  className={`transition-transform ${openMenu === m.label ? "rotate-180" : ""}`}
                />
              </button>
              {openMenu === m.label && (
                <div className="absolute top-full left-1/2 w-[320px] -translate-x-1/2 pt-3">
                  <ul className="rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-2 shadow-xl">
                    {m.items.map((it) => (
                      <li key={it.label}>
                        <Link
                          href={it.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--or-surface-2)]"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-[14px] font-semibold">{it.label}</span>
                            <span className="block text-[13px] leading-5 text-[var(--or-muted)]">
                              {it.note}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link
            href={`${basePath}/how-it-works`}
            className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--or-surface-2)]"
          >
            How it works
          </Link>
          <Link
            href={`${basePath}/proof`}
            className="flex h-10 items-center rounded-full px-4 text-[14px] font-medium hover:bg-[var(--or-surface-2)]"
          >
            Proof
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <Link
            href={`${basePath}/app`}
            className="hidden h-11 items-center rounded-full bg-[var(--or-accent)] px-5 text-[14px] font-semibold text-[var(--or-on-accent)] hover:bg-[var(--or-accent-hover)] sm:inline-flex"
          >
            Open the app
          </Link>
          <button
            type="button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-[var(--or-border)] lg:hidden cursor-pointer"
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobile && (
          <div className="absolute inset-x-0 top-[72px] rounded-2xl border border-[var(--or-border)] bg-[var(--or-surface)] p-4 shadow-xl lg:hidden">
            <div className="flex flex-col gap-1.5">
              <Link href={`${basePath}/features`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">Features</Link>
              <Link href={`${basePath}/use-cases`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">Use cases</Link>
              <Link href={`${basePath}/developers`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">Developers</Link>
              <Link href={`${basePath}/agents`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">Agent MCP</Link>
              <Link href={`${basePath}/how-it-works`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">How it works</Link>
              <Link href={`${basePath}/proof`} onClick={() => setMobile(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-[var(--or-surface-2)]">Proof</Link>
              <Link
                href={`${basePath}/app`}
                onClick={() => setMobile(false)}
                className="mt-2 flex h-11 items-center justify-center rounded-full bg-[var(--or-accent)] text-[14px] font-semibold text-[var(--or-on-accent)]"
              >
                Open the app
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export function OpenRailFooter({ basePath = "/templates/openrail/preview" }: { basePath?: string }) {
  const cols = [
    {
      label: "Features",
      items: [
        { label: "All features", href: `${basePath}/features` },
        { label: "Invoices", href: `${basePath}/features#invoices` },
        { label: "Checkout", href: `${basePath}/checkout` },
        { label: "Confidential payouts", href: `${basePath}/features#confidential` },
        { label: "Agent MCP", href: `${basePath}/agents` },
      ],
    },
    {
      label: "Use cases",
      items: [
        { label: "Shopify", href: `${basePath}/use-cases#shopify` },
        { label: "WooCommerce", href: `${basePath}/use-cases#woocommerce` },
      ],
    },
    {
      label: "Developers",
      items: [
        { label: "Overview", href: `${basePath}/developers` },
        { label: "Documentation", href: `${basePath}/docs` },
        { label: "Live Receipt", href: `${basePath}/receipt` },
      ],
    },
  ];
  return (
    <footer className="border-t border-[var(--or-border)]">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Brand className="h-8 w-auto" />
          <p className="mt-4 max-w-[30ch] text-[14px] leading-6 text-[var(--or-muted)]">
            Stablecoin invoices and checkout, booked on NEAR.
          </p>
        </div>
        {cols.map((m) => (
          <div key={m.label}>
            <p className="text-[14px] font-medium text-[var(--or-muted)]">{m.label}</p>
            <ul className="mt-3 space-y-2">
              {m.items.map((it) => (
                <li key={it.label}>
                  <Link href={it.href} className="text-[14px] hover:text-[var(--or-accent-text)]">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-[14px] font-medium text-[var(--or-muted)]">More</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <Link href={`${basePath}/how-it-works`} className="hover:text-[var(--or-accent-text)]">
                How it works
              </Link>
            </li>
            <li>
              <Link href={`${basePath}/proof`} className="hover:text-[var(--or-accent-text)]">
                Proof
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between border-t border-[var(--or-border)] px-4 py-6 text-[13px] text-[var(--or-muted)] sm:px-6">
        <span>© 2026 Openrail</span>
        <Link href={`${basePath}/docs`} className="hover:text-[var(--or-text)]">
          Documentation
        </Link>
      </div>
      <div className="mx-auto max-w-[1240px] overflow-hidden px-4 pt-6 pb-10 sm:px-6">
        <p
          aria-hidden
          className="flex items-end justify-center leading-[0.8] font-extrabold tracking-[-0.04em] text-[var(--or-accent)] [font-variant-caps:all-small-caps] text-[clamp(72px,19vw,240px)] select-none"
        >
          openrail
          <span className="mb-[0.06em] ml-[0.04em] inline-block size-[0.14em] rounded-full bg-[var(--or-accent)]" />
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--or-border)] pt-5 text-[13px] font-light text-[var(--or-muted)]">
          <p>
            Payments are booked by{" "}
            <code className="font-mono text-[var(--or-text)]">openrail.near</code> on NEAR mainnet.
          </p>
          <p>MIT licensed</p>
        </div>
      </div>
    </footer>
  );
}

export function SettlementRailLanding({
  basePath = "/templates/openrail/preview",
  heroOnly = false,
}: {
  basePath?: string;
  heroOnly?: boolean;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const marks: ({ key: string; label: string; chain: ChainId } | { key: string; label: string; coin: string })[] = [
    ...(
      ["near", "base", "arbitrum", "ethereum", "solana", "polygon", "optimism", "bnb"] as ChainId[]
    ).map((c) => ({ key: c, label: CHAINS[c], chain: c })),
    { key: "usdc", label: "USDC", coin: "USDC" },
    { key: "usdt", label: "USDT", coin: "USDT" },
  ];
  const marqueeMarks = [...marks, ...marks, ...marks];
  const proofLoop = [...SAMPLE_PAYMENTS, ...SAMPLE_PAYMENTS];

  return (
    <div className="or-root min-h-screen bg-[var(--or-bg)] text-[var(--or-text)] antialiased">
      {/* 1. Sticky Pill Navbar */}
      <OpenRailNav basePath={basePath} />

      <main>
        {/* 2. Hero with 3D Interactive Globe */}
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(var(--or-border)_1px,transparent_1px),linear-gradient(90deg,var(--or-border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]"
          />
          <div className="mx-auto max-w-[1240px] px-4 pt-10 pb-8 sm:px-6 sm:pt-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] p-1 pr-3 text-[13px] font-medium">
                  <span className="rounded-full bg-[var(--or-accent)] px-2.5 py-1 text-[var(--or-on-accent)]">
                    Built on NEAR
                  </span>
                  <span className="text-[var(--or-accent-text)]">
                    Stablecoin payments for businesses
                  </span>
                </p>
                <h1 className="mt-6 text-[clamp(38px,4.6vw,64px)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--or-text)]">
                  Get Paid In Stablecoins.{" "}
                  <span className="block text-[var(--or-accent)]">From Any Chain.</span>
                </h1>
                <p className={`mt-6 max-w-[52ch] ${BODY_L}`}>
                  Invoices and checkout for businesses. Clients pay from eight chains; you receive
                  USDC where you choose, and every payment is proven on NEAR.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={`${basePath}/app`}
                    className="group inline-flex h-14 items-center gap-3 rounded-full bg-[var(--or-accent)] py-2 pr-2 pl-6 text-[15px] font-medium text-[var(--or-on-accent)] hover:bg-[var(--or-accent-hover)]"
                  >
                    Start for free
                    <span className="grid size-10 place-items-center rounded-full bg-[var(--or-on-accent)] text-[var(--or-accent)] transition-transform group-hover:rotate-45">
                      <ArrowUpRight aria-hidden size={18} />
                    </span>
                  </Link>
                  <Link
                    href={`${basePath}/demo`}
                    className="inline-flex h-14 items-center gap-2 rounded-full border border-[var(--or-border)] bg-[var(--or-surface)] px-6 text-[15px] font-medium hover:bg-[var(--or-surface-2)]"
                  >
                    <LayoutDashboard aria-hidden size={18} className="text-[var(--or-accent)]" />{" "}
                    See the live demo
                  </Link>
                </div>
              </div>
              <div className="mx-auto w-full max-w-[620px] lg:-mr-6">
                {heroOnly ? (
                  <div className="relative aspect-square w-full flex items-center justify-center">
                    <svg
                      viewBox="0 0 400 400"
                      aria-hidden
                      fill="none"
                      stroke="currentColor"
                      className="h-[82%] w-[82%] text-[var(--or-accent)]/40"
                    >
                      <circle cx="200" cy="200" r="150" strokeWidth="1.5" />
                      <ellipse cx="200" cy="200" rx="60" ry="150" />
                      <ellipse cx="200" cy="200" rx="115" ry="150" />
                      <path d="M50 200h300M70 125h260M70 275h260" />
                      <ellipse
                        cx="200"
                        cy="200"
                        rx="190"
                        ry="54"
                        transform="rotate(-18 200 200)"
                        strokeDasharray="4 6"
                      />
                    </svg>
                  </div>
                ) : (
                  <OpenRailGlobe />
                )}
              </div>
            </div>
          </div>
        </section>

        {!heroOnly && (
          <>
            {/* 3. Chains & Coins Marquee */}
            <section
              aria-label="Chains and coins clients pay with"
              className="border-y border-[var(--or-border)] bg-[var(--or-surface)] py-10"
            >
              <p className="text-center text-[14px] leading-5 font-medium text-[var(--or-muted)]">
                Clients pay from the chain their money is on
              </p>
              <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
                <ul className="flex w-max gap-14 motion-safe:animate-[or-marquee-left_40s_linear_infinite]">
                  {marqueeMarks.map((m, i) => (
                    <li
                      key={`${m.key}-${i}`}
                      className="flex w-[96px] shrink-0 flex-col items-center gap-3"
                    >
                      {"chain" in m ? (
                        <ChainIcon chain={m.chain} size={56} />
                      ) : (
                        <CoinIcon asset={m.coin} size={56} />
                      )}
                      <span className="text-[14px] font-medium whitespace-nowrap">{m.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 4. Dashboard Shot with Floating Toasts */}
            <section aria-label="The Openrail dashboard" className="px-4 pt-24 pb-28 sm:px-6">
              <div className="relative mx-auto max-w-[1080px]">
                <FauxDashboard />
                <Toast
                  className="absolute -top-12 -left-10 hidden xl:flex shadow-lg"
                  title="Order #46 paid"
                  sub="WooCommerce · from Arbitrum"
                  amount="$128.40"
                  chain="arbitrum"
                />
                <Toast
                  className="absolute -top-6 -right-10 hidden xl:flex shadow-lg"
                  title="Invoice #4802461 paid"
                  sub="Connor Wickham · from Solana"
                  amount="$240.00"
                  chain="solana"
                />
              </div>
            </section>

            {/* 5. Two Product Cards */}
            <section className="mx-auto grid max-w-[1240px] gap-5 px-4 py-12 sm:px-6 lg:grid-cols-2">
              <article
                id="invoices"
                className="h-full overflow-hidden rounded-[28px] border border-[var(--or-border)] bg-[var(--or-surface)] p-7 sm:p-9"
              >
                <h3 className={H2_CARD}>Bill Any Client, On Any Chain</h3>
                <p className={`mt-3 max-w-[46ch] ${BODY}`}>
                  Send an invoice with its lines and due date. Your client pays from the chain their
                  money is on; the payment lands in the invoice&apos;s own account on NEAR and is
                  booked to you.
                </p>
                <div className="mt-8 flex min-h-[250px] items-end justify-center">
                  <div className="relative flex w-full justify-center pt-12 xl:justify-start xl:pl-6">
                    <FauxInvoice />
                    <Toast
                      className="absolute top-0 right-0 hidden xl:flex shadow-md"
                      title="Paid in full"
                      sub="from Solana · booked on NEAR"
                      amount="$240.00"
                      chain="solana"
                    />
                  </div>
                </div>
              </article>

              <article
                id="checkout"
                className="h-full overflow-hidden rounded-[28px] border border-[var(--or-border)] bg-[var(--or-surface)] p-7 sm:p-9"
              >
                <h3 className={H2_CARD}>Accept Stablecoins At Checkout</h3>
                <p className={`mt-3 max-w-[46ch] ${BODY}`}>
                  A hosted checkout for every order: USDC or USDT from eight chains, settled in the
                  asset you choose. Ready for Shopify and WooCommerce.
                </p>
                <div className="mt-8 flex min-h-[250px] items-end justify-center">
                  <CoinCards />
                </div>
              </article>
            </section>

            {/* 6. Global By Default + Dotted World Map */}
            <section className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6" id="any-store">
              <div className="grid items-center gap-10 overflow-hidden rounded-[28px] border border-[var(--or-border)] bg-[var(--or-surface)] p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <p className="text-[14px] font-medium text-[var(--or-accent-text)]">
                    Global by default
                  </p>
                  <h2 className={`mt-3 break-words ${H2}`}>
                    Sell Everywhere. Get Paid In One Place.
                  </h2>
                  <p className={`mt-5 max-w-[48ch] ${BODY}`}>
                    A buyer in Lagos pays from Solana, one in Austin from Base, one in Seoul from
                    NEAR. You set one settlement asset and receive it, whatever chain they used. Any
                    store can do it with one API call.
                  </p>
                  <pre className="mt-6 overflow-x-auto rounded-2xl bg-[#0b0d17] p-4 text-[12.5px] leading-5 text-[#d6dbff]">{`curl -X POST $API/v1/checkouts \\
  -H "Authorization: Bearer $KEY" \\
  -d '{"order_ref":"A-1001","amount_usd":"28.00"}'`}</pre>
                </div>
                <div className="relative min-h-[340px]">
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-6 grid gap-[4px] text-[var(--or-accent)]/35 [grid-template-columns:repeat(60,minmax(0,1fr))]"
                  >
                    {WORLD_MAP.join("")
                      .split("")
                      .map((ch, i) => (
                        <i
                          key={i}
                          className={
                            ch === "." ? "aspect-square rounded-full bg-current" : "aspect-square"
                          }
                        />
                      ))}
                  </div>
                  <Toast
                    className="absolute top-0 left-0 shadow-md"
                    title="Order paid"
                    sub="Austin · from Base"
                    amount="$128.40"
                    chain="base"
                  />
                  <Toast
                    className="absolute top-[34%] left-[24%] shadow-md"
                    title="Invoice paid"
                    sub="Lagos · from Solana"
                    amount="$240.00"
                    chain="solana"
                  />
                  <Toast
                    className="absolute top-[58%] right-0 hidden sm:flex shadow-md"
                    title="Order paid"
                    sub="Seoul · from NEAR"
                    amount="$96.00"
                    chain="near"
                  />
                  <p className="tabular-nums absolute inset-x-0 bottom-0 text-center text-[13px] text-[var(--or-muted)]">
                    <CountUp
                      to={8}
                      className="text-[52px] leading-none font-bold tracking-tight text-[var(--or-text)]"
                    />{" "}
                    chains ·{" "}
                    <CountUp
                      to={19}
                      className="text-[52px] leading-none font-bold tracking-tight text-[var(--or-text)]"
                    />{" "}
                    payment routes
                  </p>
                </div>
              </div>
            </section>

            {/* 7. Built for Growth (3 Cards) */}
            <section className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6">
              <p className="text-[14px] font-medium text-[var(--or-muted)]">Built for growth</p>
              <h2 className={`mt-2 break-words ${H2}`}>Take Your Business Onchain</h2>
              <p className={`mt-4 max-w-[56ch] ${BODY}`}>
                Three ways in, one account. Every one of them books the money on NEAR, where anyone
                can check it.
              </p>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {[
                  {
                    id: "invoices-b2b",
                    title: "Sell To Businesses",
                    body: "Invoices with lines, due dates and a receipt per payment, each with its explorer links.",
                    art: <FauxInvoice className="scale-[0.82]" />,
                  },
                  {
                    id: "checkout-b2c",
                    title: "Sell To Consumers",
                    body: "A prebuilt pay page that fits one screen: pick a token and a network, see the price, pay.",
                    art: <FauxPay className="scale-[0.82]" />,
                  },
                  {
                    id: "agents",
                    title: "Let Agents Sell For You",
                    body: "An MCP server: an AI agent issues invoices, opens checkouts and checks what was paid.",
                    art: <FauxAgent className="scale-[0.82]" />,
                  },
                ].map((c) => (
                  <article key={c.id} id={c.id}>
                    <div className="grid h-[260px] place-items-center overflow-hidden rounded-[24px] bg-[var(--or-accent)]">
                      {c.art}
                    </div>
                    <h3 className={`mt-6 ${H2_CARD}`}>{c.title}</h3>
                    <p className={`mt-2 ${BODY}`}>{c.body}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* 8. Built For The Whole Money Flow (8 Feature Cards) */}
            <section id="features" className="mx-auto max-w-[1240px] px-4 sm:px-6">
              <h2 className={H2}>Built For The Whole Money Flow</h2>
              <p className={`mt-4 max-w-[60ch] ${BODY}`}>
                Getting paid is the start. Openrail keeps the books, proves them, and moves the
                money where you want it.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FEATURE_CARDS.map((f) => {
                  const Icon = f.icon;
                  return (
                    <Link
                      key={f.id}
                      href={`${basePath}/app`}
                      className="group block h-full rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-6 transition-colors hover:border-[var(--or-accent)]"
                    >
                      <span className="grid size-11 place-items-center rounded-xl bg-[var(--or-accent-soft)] text-[var(--or-accent-text)]">
                        <Icon aria-hidden size={20} />
                      </span>
                      <h3 className="mt-5 text-[18px] leading-[26px] font-semibold">{f.title}</h3>
                      <p className={`mt-2 ${BODY}`}>{f.card}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[var(--or-accent-text)]">
                        Learn more
                        <ArrowRight
                          aria-hidden
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-8 flex justify-center">
                <Link
                  href={`${basePath}/app`}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-[var(--or-accent)] py-2 pr-2 pl-6 text-[15px] font-medium text-[var(--or-on-accent)] hover:bg-[var(--or-accent-hover)]"
                >
                  See all features
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--or-on-accent)] text-[var(--or-accent)] transition-transform group-hover:rotate-45">
                    <ArrowUpRight aria-hidden size={18} />
                  </span>
                </Link>
              </div>
            </section>

            {/* 9. 3D Momentum Ring Showcase */}
            <section className="mx-auto max-w-[1240px] px-4 py-24 sm:px-6">
              <p className="text-center text-[14px] font-medium text-[var(--or-muted)]">
                Inside the app
              </p>
              <h2 className={`mt-2 text-center ${H2}`}>Everything After The Payment</h2>
              <div className="mt-12">
                <ShowcaseRing />
              </div>
            </section>

            {/* 10. Cobalt CTA Band */}
            <section className="mx-auto max-w-[1240px] px-4 sm:px-6">
              <div className="relative isolate overflow-hidden rounded-[32px] bg-[var(--or-accent)] px-6 pt-16 text-center text-[var(--or-on-accent)] sm:px-10">
                <svg
                  aria-hidden
                  viewBox="0 0 200 80"
                  className="absolute top-40 left-8 hidden w-40 text-white/70 md:block"
                >
                  <path
                    d="M2 60 C 40 10, 70 90, 100 40 S 160 0, 198 50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <h2 className={`mx-auto max-w-[18ch] ${H2}`}>
                  Stablecoin Payments For Growing Businesses
                </h2>
                <p className="mx-auto mt-5 max-w-[50ch] text-[18px] leading-7 font-normal text-white/85">
                  Start with an invoice, add a store when you are ready. No card fees, no
                  chargebacks, no custody: the money moves only as the contract allows.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    href={`${basePath}/app`}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[var(--or-accent)]"
                  >
                    Open the app <ArrowRight aria-hidden size={16} />
                  </Link>
                  <Link
                    href={`${basePath}/docs`}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white"
                  >
                    Read the docs
                  </Link>
                </div>
                <div className="relative mx-auto mt-12 flex h-[250px] max-w-[760px] items-end justify-center">
                  <CoinCards className="translate-y-6" />
                  <Toast
                    className="absolute top-2 right-0 hidden md:flex shadow-lg"
                    title="Order #47 paid"
                    sub="Shopify · from Polygon"
                    amount="$112.00"
                    chain="polygon"
                  />
                  <Toast
                    className="absolute bottom-10 left-0 hidden md:flex shadow-lg"
                    title="Invoice paid"
                    sub="from NEAR"
                    amount="$74.50"
                    chain="near"
                  />
                </div>
              </div>
            </section>

            {/* 11. Real Money, Booked On NEAR (Mocked Proof Stats) */}
            <section id="stats" className="py-24">
              <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="text-[clamp(36px,5.5vw,64px)] leading-[1.02] font-extrabold tracking-[-0.03em]">
                    Real Money,
                    <br />
                    <span className="text-[var(--or-muted)]">Booked On NEAR.</span>
                  </h2>
                  <Link
                    href={`${basePath}/receipt`}
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--or-accent-text)] hover:underline"
                  >
                    Every transaction <ArrowRight aria-hidden size={16} />
                  </Link>
                </div>
                <dl className="mt-12 grid grid-cols-1 gap-px border-y border-[var(--or-border)] bg-[var(--or-border)] sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Processed onchain, USD", to: 1000, decimals: 2, prefix: "$" },
                    { label: "Payments booked", to: 17 },
                    { label: "Invoices and checkouts", to: 24 },
                    { label: "Average payment, USD", to: 58.82, decimals: 2, prefix: "$" },
                    { label: "Chains to pay from", to: 8 },
                    { label: "Median time to booking", to: 30.5, decimals: 1, suffix: " s" },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex flex-col-reverse bg-[var(--or-bg)] py-8 sm:px-6"
                    >
                      <dt className="mt-4 font-mono text-[13px] tracking-[0.08em] text-[var(--or-muted)] uppercase">
                        {c.label}
                      </dt>
                      <dd className="tabular-nums text-[clamp(40px,5vw,60px)] leading-none font-bold tracking-[-0.02em]">
                        <CountUp
                          to={c.to}
                          decimals={c.decimals ?? 0}
                          prefix={c.prefix ?? ""}
                          suffix={c.suffix ?? ""}
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-xs text-[var(--or-muted)]">
                  Mocked from NEAR mainnet structure: bookings by <code>openrail.near</code>,
                  wired for live indexer hydration.
                </p>
              </div>
            </section>

            {/* 12. What The Chain Says (Onchain Proof Marquee) */}
            <section className="py-16">
              <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
                <h2 className={`break-words ${H2}`}>What The Chain Says</h2>
                <Link
                  href={`${basePath}/receipt`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--or-accent-text)] hover:underline"
                >
                  Every transaction <ArrowRight aria-hidden size={16} />
                </Link>
              </div>
              <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
                <ul className="flex w-max gap-5 px-4 motion-safe:animate-[or-marquee_60s_linear_infinite] hover:[animation-play-state:paused]">
                  {proofLoop.map((r, i) => (
                    <li
                      key={`${r.tx}-${i}`}
                      className="w-[330px] shrink-0 rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)] p-5"
                    >
                      <p className="tabular-nums text-[36px] leading-[1.1] font-bold">
                        ${r.amount_usd}
                      </p>
                      <p className="mt-2 text-[15px] leading-6 text-[var(--or-muted)]">
                        &ldquo;{r.type}, booked by the contract on {r.date}.&rdquo;
                      </p>
                      <div className="mt-5 flex items-center gap-3">
                        <BrandMark className="size-9" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-[12px]">{r.tx}</p>
                          <Link
                            href={`${basePath}/receipt`}
                            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--or-accent-text)] hover:underline"
                          >
                            View receipt <ExternalLink aria-hidden size={12} />
                          </Link>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 13. FAQ Accordion */}
            <section className="mx-auto grid max-w-[1240px] gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="text-[14px] font-medium text-[var(--or-muted)]">Questions</p>
                <h2 className={`mt-2 ${H2}`}>Got Questions? We&apos;ve Got Answers</h2>
                <p className={`mt-4 max-w-[40ch] ${BODY}`}>
                  Something else? The code and the docs are open on GitHub.
                </p>
              </div>
              <div className="space-y-3">
                {QA.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-[22px] border border-[var(--or-border)] bg-[var(--or-surface)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 text-left text-[15px] font-semibold cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-[var(--or-muted)] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-[15px] leading-6 text-[var(--or-muted)]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 14. Footer with Giant Wordmark */}
            <OpenRailFooter basePath={basePath} />
          </>
        )}
      </main>
    </div>
  );
}
