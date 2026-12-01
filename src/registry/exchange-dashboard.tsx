"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Home,
  Lock,
  RefreshCw,
  Search,
  Users,
  Wallet,
} from "lucide-react";

export interface ExchangeDashboardProps {
  accentColor?: string;
}

const NAV_ITEMS = [
  { icon: Home, label: "Overview" },
  { icon: FileText, label: "Orders" },
  { icon: Users, label: "Referrals" },
  { icon: BarChart3, label: "Markets" },
  { icon: Lock, label: "Vault" },
  { icon: RefreshCw, label: "Swap" },
];

const WATCHLIST = [
  { symbol: "SNXXB", price: "$13.96", change: "-3.66%", positive: false, badge: "#ef4444" },
  { symbol: "MVLLB", price: "$38.90", change: "-0.48%", positive: false, badge: "#38bdf8" },
  { symbol: "CRCLB", price: "$85.77", change: "+1.16%", positive: true, badge: "#22d3ee" },
  { symbol: "CRCLon", price: "$85.81", change: "-1.20%", positive: false, badge: "#a855f7" },
];

const TOKENIZED_STOCKS = [
  {
    symbol: "CRCLB",
    name: "Circle Internet Group, Inc.",
    price: "$85.74",
    change: "+1.16%",
    positive: true,
    badge: "#22d3ee",
    spark: "M2 18 L12 15 L22 16 L32 10 L42 11 L54 4",
  },
  {
    symbol: "CRCLon",
    name: "Circle Internet Group, Inc.",
    price: "$85.78",
    change: "-1.20%",
    positive: false,
    badge: "#a855f7",
    spark: "M2 5 L14 7 L26 11 L38 14 L54 19",
  },
  {
    symbol: "AAOIB",
    name: "Applied Optoelectronics, Inc.",
    price: "$111.11",
    change: "+1.47%",
    positive: true,
    badge: "#6366f1",
    spark: "M2 16 L14 14 L26 15 L38 8 L54 6",
  },
  {
    symbol: "SKHYB",
    name: "SK Hynix",
    price: "$171.13",
    change: "-4.43%",
    positive: false,
    badge: "#f43f5e",
    spark: "M2 4 L14 8 L26 10 L40 16 L54 19",
  },
];

const ACTIVITY_ROWS = [
  {
    asset: "BTC",
    type: "Buy",
    total: "$1,357",
    status: "Completed",
    fee: "$1.27",
    date: "Feb 14, 2025",
  },
  {
    asset: "ETH",
    type: "Sell",
    total: "$3,916",
    status: "Pending",
    fee: "$2.53",
    date: "Feb 14, 2025",
  },
  {
    asset: "ADA",
    type: "Buy",
    total: "$7,024",
    status: "Completed",
    fee: "$7.63",
    date: "Feb 14, 2025",
  },
];

const WEEK_BARS = [
  { day: "T", height: 42, value: "$120.40" },
  { day: "F", height: 52, value: "$245.10" },
  { day: "S", height: 60, value: "$310.00" },
  { day: "S", height: 92, value: "$0.00" },
  { day: "M", height: 64, value: "$402.80" },
  { day: "T", height: 48, value: "$198.20" },
  { day: "W", height: 34, value: "$84.00" },
];

const HOLDINGS = [
  { symbol: "AAPLx", pct: "38%", color: "#ffffff" },
  { symbol: "NVDAx", pct: "27%", color: "#4ade80" },
  { symbol: "TSLAx", pct: "20%", color: "#f6e83a" },
  { symbol: "MSFTx", pct: "15%", color: "#3f3f46" },
];

const SCROLL_DOTS = 3;

export function ExchangeDashboard({
  accentColor = "#f6e83a",
}: ExchangeDashboardProps) {
  const [activeNav, setActiveNav] = useState("Overview");
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "1Y">("1D");
  const [activeDay, setActiveDay] = useState(3);
  const [marketTab, setMarketTab] = useState<"Stocks" | "ETFs" | "Trending">("Stocks");
  const [activitySearch, setActivitySearch] = useState("");
  const [sellToken, setSellToken] = useState("ETHAon");
  const [buyToken, setBuyToken] = useState("SNXXB");

  // Custom dot scroll indicator state for Recent Activity table
  const activityScrollRef = useRef<HTMLDivElement>(null);
  const [activityCanScroll, setActivityCanScroll] = useState(false);
  const [activityDot, setActivityDot] = useState(0);

  const filteredActivity = useMemo(() => {
    const q = activitySearch.trim().toLowerCase();
    if (!q) return ACTIVITY_ROWS;
    return ACTIVITY_ROWS.filter(
      (r) =>
        r.asset.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [activitySearch]);

  useEffect(() => {
    const el = activityScrollRef.current;
    if (!el) return;

    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      setActivityCanScroll(maxScroll > 4);
      if (maxScroll > 4) {
        const ratio = el.scrollLeft / maxScroll;
        const idx = Math.min(
          SCROLL_DOTS - 1,
          Math.max(0, Math.round(ratio * (SCROLL_DOTS - 1)))
        );
        setActivityDot(idx);
      } else {
        setActivityDot(0);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [filteredActivity.length]);

  function handleActivityScroll() {
    const el = activityScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) return;
    const ratio = el.scrollLeft / maxScroll;
    setActivityDot(
      Math.min(SCROLL_DOTS - 1, Math.max(0, Math.round(ratio * (SCROLL_DOTS - 1))))
    );
  }

  function scrollActivityToDot(idx: number) {
    const el = activityScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: (maxScroll * idx) / (SCROLL_DOTS - 1),
      behavior: "smooth",
    });
    setActivityDot(idx);
  }

  const themeVars = {
    "--dash-accent": accentColor,
  } as CSSProperties;

  function swapTokens() {
    setSellToken(buyToken);
    setBuyToken(sellToken);
  }

  return (
    <section
      style={themeVars}
      className="@container relative w-full bg-black text-white p-3 @2xl:p-5 @5xl:p-6"
    >
      <div className="mx-auto max-w-[1320px] flex flex-col @5xl:flex-row gap-4">
        {/* Main Workspace */}
        <div className="flex-1 min-w-0 space-y-4 order-1 @5xl:order-2">
          {/* Top Bar: Portfolio + Connect Wallet on row 1; Search bar sits cleanly below on mobile */}
          <div className="flex flex-col @2xl:flex-row @2xl:items-center @2xl:justify-between gap-3 px-0.5">
            <div className="flex items-center justify-between @2xl:justify-start gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex @5xl:hidden h-8 w-8 items-center justify-center rounded-lg text-black shrink-0"
                  style={{ backgroundColor: "var(--dash-accent)" }}
                  aria-label="Exchange brand"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 5h6l4 6-4 6H4l4-6-4-6Zm10 0h6l-4 6 4 6h-6l-4-6 4-6Z" />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  Portfolio
                </h2>
              </div>

              {/* Mobile Connect Wallet on the same row as Portfolio */}
              <button
                type="button"
                className="inline-flex @2xl:hidden items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-black transition hover:brightness-95 cursor-pointer shrink-0"
                style={{ backgroundColor: "var(--dash-accent)" }}
              >
                <Wallet className="h-3.5 w-3.5" />
                <span>Connect Wallet</span>
              </button>
            </div>

            {/* Search bar below on mobile, inline on larger containers */}
            <div className="flex items-center gap-3 @2xl:flex-1 @2xl:justify-between @2xl:pl-3">
              <div className="relative w-full @2xl:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search stocks, ETFs..."
                  aria-label="Search stocks and ETFs"
                  className="h-9 w-full rounded-full border border-white/10 bg-[#0d0d10] pl-9 pr-4 text-xs text-white placeholder:text-neutral-500 outline-none focus:border-white/25"
                />
              </div>

              <button
                type="button"
                className="hidden @2xl:inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-black transition hover:brightness-95 cursor-pointer shrink-0"
                style={{ backgroundColor: "var(--dash-accent)" }}
              >
                <Wallet className="h-3.5 w-3.5" />
                <span>Connect Wallet</span>
              </button>
            </div>
          </div>

          {/* 3-Column Bento Grid */}
          <div className="grid grid-cols-1 @5xl:grid-cols-12 gap-4 items-start">
            {/* Column 1: Watchlist + Quick Exchange */}
            <div className="@5xl:col-span-3 space-y-4 min-w-0">
              {/* Stocks watchlist */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4">
                <h3 className="text-sm font-medium text-neutral-200">
                  Stocks watchlist
                </h3>

                {/* Highlighted ticker */}
                <div className="mt-3 rounded-xl border border-white/10 bg-[#18181c] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-[10px] font-mono">
                        Ξ
                      </span>
                      <span className="text-xs font-semibold">ETHAon</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-semibold tabular-nums">$6.30</span>
                      <span className="text-[11px] text-emerald-400">+3.49%</span>
                      <ChevronUp className="h-3.5 w-3.5 text-neutral-400" />
                    </div>
                  </div>

                  <dl className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-neutral-500">Trading volume:</dt>
                      <dd className="font-mono text-neutral-200">$8,945</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-neutral-500">Market capitalization:</dt>
                      <dd className="font-mono text-neutral-200">$532,122</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-neutral-500">Market dominance:</dt>
                      <dd className="font-mono text-neutral-300">offhours</dd>
                    </div>
                  </dl>
                </div>

                {/* Watchlist rows */}
                <div className="mt-3 divide-y divide-white/5">
                  {WATCHLIST.map((item) => (
                    <div
                      key={item.symbol}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-black"
                          style={{ backgroundColor: item.badge }}
                        >
                          {item.symbol[0]}
                        </span>
                        <span className="font-medium text-neutral-200">
                          {item.symbol}
                        </span>
                      </div>
                      <span className="font-mono text-neutral-200 tabular-nums">
                        {item.price}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          item.positive ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {item.change}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 py-2 text-xs text-neutral-300 transition hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <span>See More</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              {/* Balance & Quick Exchange */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] text-neutral-500">Your balance</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums">
                      $15,431.28
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={swapTokens}
                    aria-label="Swap tokens"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 transition hover:bg-white/10 cursor-pointer"
                  >
                    <ArrowUpDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#17171b] px-3 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span>{sellToken}</span>
                      <ChevronDown className="h-3 w-3 text-neutral-500" />
                    </span>
                    <span className="text-[11px] text-neutral-500">You sell</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#17171b] px-3 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <span>{buyToken}</span>
                      <ChevronDown className="h-3 w-3 text-neutral-500" />
                    </span>
                    <span className="text-[11px] text-neutral-500">You get</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-3.5 w-full rounded-full bg-white py-2.5 text-xs font-semibold text-black transition hover:bg-neutral-200 cursor-pointer"
                >
                  Exchange
                </button>
              </div>
            </div>

            {/* Column 2: Portfolio Value + Recent Activity */}
            <div className="@5xl:col-span-6 space-y-4 min-w-0">
              {/* Portfolio value */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4 @2xl:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl @2xl:text-2xl font-medium tracking-tight">
                      Portfolio value
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Track income changes and access payment details
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white shrink-0"
                  >
                    <span>Week</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* 3 KPI Mini-Cards */}
                <div className="mt-5 grid grid-cols-1 @xl:grid-cols-3 gap-3">
                  <div
                    className="rounded-xl p-3.5 text-black"
                    style={{ backgroundColor: "var(--dash-accent)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium opacity-75">
                        Invested
                      </span>
                      <span className="rounded-full bg-black px-2 py-0.5 text-[10px] font-medium text-white shrink-0">
                        Cashout
                      </span>
                    </div>
                    <p className="mt-3 text-lg font-semibold tabular-nums">$0.00</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#232328] p-3.5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-neutral-400">
                        Today&apos;s return
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-black shrink-0">
                        Activity
                      </span>
                    </div>
                    <p className="mt-3 text-lg font-semibold tabular-nums">$0.00</p>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 text-black">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-neutral-600">
                        Buying power
                      </span>
                      <span className="rounded-full bg-black px-2 py-0.5 text-[10px] font-medium text-white shrink-0">
                        Fees
                      </span>
                    </div>
                    <p className="mt-3 text-lg font-semibold tabular-nums">$0.00</p>
                  </div>
                </div>

                {/* Timeframe Pills */}
                <div className="mt-4 flex items-center gap-1.5">
                  {(["1D", "1W", "1M", "1Y"] as const).map((tf) => {
                    const active = tf === timeframe;
                    return (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTimeframe(tf)}
                        style={
                          active
                            ? { backgroundColor: "var(--dash-accent)", color: "#000000" }
                            : undefined
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                          active
                            ? ""
                            : "text-neutral-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {tf}
                      </button>
                    );
                  })}
                </div>

                {/* Chart + Summary Row */}
                <div className="mt-6 grid grid-cols-1 @xl:grid-cols-12 gap-6 items-end">
                  <div className="@xl:col-span-4 space-y-3">
                    <button
                      type="button"
                      className="rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] text-neutral-200 transition hover:border-white/50"
                    >
                      Connect Wallet
                    </button>
                    <p className="text-4xl font-light tracking-tight tabular-nums">
                      0%
                    </p>
                    <p className="text-[11px] leading-relaxed text-neutral-500">
                      This week&apos;s income is higher than last week&apos;s
                    </p>
                  </div>

                  <div className="@xl:col-span-8 flex items-end justify-between gap-1.5 @2xl:gap-2 h-48 pt-6">
                    {WEEK_BARS.map((bar, idx) => {
                      const isSelected = idx === activeDay;
                      return (
                        <button
                          key={`${bar.day}-${idx}`}
                          type="button"
                          onClick={() => setActiveDay(idx)}
                          className="group relative flex flex-1 flex-col items-center justify-end h-full cursor-pointer outline-none"
                        >
                          {isSelected && (
                            <span
                              className="mb-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-black whitespace-nowrap"
                              style={{ backgroundColor: "var(--dash-accent)" }}
                            >
                              {bar.value}
                            </span>
                          )}

                          <div
                            className="relative flex w-7 @2xl:w-8 justify-center rounded-t-md transition-all duration-300"
                            style={{
                              height: `${bar.height}%`,
                              background: isSelected
                                ? "linear-gradient(180deg, color-mix(in srgb, var(--dash-accent) 42%, transparent) 0%, color-mix(in srgb, var(--dash-accent) 85%, transparent) 100%)"
                                : "transparent",
                            }}
                          >
                            <span
                              className={`h-full w-px transition-colors ${
                                isSelected
                                  ? "bg-white/70"
                                  : "bg-white/15 group-hover:bg-white/35"
                              }`}
                            />
                            <span
                              className="absolute -top-1 h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: isSelected
                                  ? "#ffffff"
                                  : "rgba(255,255,255,0.35)",
                              }}
                            />
                          </div>

                          <span
                            className={`mt-2 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition ${
                              isSelected
                                ? "text-black"
                                : "bg-white/10 text-neutral-400 group-hover:bg-white/15 group-hover:text-white"
                            }`}
                            style={
                              isSelected
                                ? { backgroundColor: "var(--dash-accent)" }
                                : undefined
                            }
                          >
                            {bar.day}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Activity (Native scrollbar hidden; sleek dot scroll indicators below) */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4 @2xl:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-base font-medium">Recent activity</h3>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-neutral-500" />
                      <input
                        type="text"
                        value={activitySearch}
                        onChange={(e) => setActivitySearch(e.target.value)}
                        placeholder="Search..."
                        aria-label="Search recent activity"
                        className="h-7 w-32 @2xl:w-40 rounded-full border border-white/10 bg-black/50 pl-7 pr-3 text-[11px] text-white placeholder:text-neutral-500 outline-none focus:border-white/25"
                      />
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">
                    OCT 10, 2026
                  </span>
                </div>

                <div
                  ref={activityScrollRef}
                  onScroll={handleActivityScroll}
                  className="mt-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  <table className="w-full min-w-[430px] text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] text-neutral-500">
                        <th className="pb-2.5 pr-2 font-medium">Asset</th>
                        <th className="pb-2.5 pr-2 font-medium">Type</th>
                        <th className="pb-2.5 pr-2 font-medium">Total</th>
                        <th className="pb-2.5 pr-2 font-medium">Status</th>
                        <th className="pb-2.5 pr-2 font-medium">Fee</th>
                        <th className="pb-2.5 font-medium text-right whitespace-nowrap">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredActivity.map((row) => (
                        <tr key={`${row.asset}-${row.total}`} className="text-neutral-200">
                          <td className="py-3 pr-2 font-medium">
                            <span className="inline-flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 font-mono text-[10px]">
                                {row.asset[0]}
                              </span>
                              {row.asset}
                            </span>
                          </td>
                          <td className="py-3 pr-2 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1 ${
                                row.type === "Buy"
                                  ? "text-emerald-400"
                                  : "text-rose-400"
                              }`}
                            >
                              {row.type}
                              {row.type === "Buy" ? (
                                <ArrowUpRight className="h-3 w-3" />
                              ) : (
                                <ArrowDownLeft className="h-3 w-3" />
                              )}
                            </span>
                          </td>
                          <td className="py-3 pr-2 font-mono tabular-nums whitespace-nowrap">{row.total}</td>
                          <td className="py-3 pr-2 whitespace-nowrap">
                            {row.status === "Completed" ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-neutral-200">
                                <Check className="h-3 w-3" />
                                Completed
                              </span>
                            ) : (
                              <span
                                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px]"
                                style={{
                                  backgroundColor:
                                    "color-mix(in srgb, var(--dash-accent) 18%, transparent)",
                                  color: "var(--dash-accent)",
                                }}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: "var(--dash-accent)" }}
                                />
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="py-3 pr-2 font-mono text-neutral-400 tabular-nums whitespace-nowrap">
                            {row.fee}
                          </td>
                          <td className="py-3 text-right text-neutral-400 whitespace-nowrap">
                            {row.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Dot scroll indicators when table overflows horizontally */}
                {activityCanScroll && (
                  <div
                    className="mt-3 flex items-center justify-center gap-1.5"
                    role="tablist"
                    aria-label="Recent activity scroll position"
                  >
                    {Array.from({ length: SCROLL_DOTS }).map((_, idx) => {
                      const active = idx === activityDot;
                      return (
                        <button
                          key={idx}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Scroll activity table to section ${idx + 1}`}
                          onClick={() => scrollActivityToDot(idx)}
                          style={
                            active
                              ? { backgroundColor: "var(--dash-accent)" }
                              : undefined
                          }
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            active ? "w-5" : "w-1.5 bg-white/20 hover:bg-white/40"
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Column 3: Tokenized Stocks + Your Holdings */}
            <div className="@5xl:col-span-3 space-y-4 min-w-0">
              {/* Tokenized Stocks */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4">
                <h3 className="text-sm font-medium text-neutral-200">
                  Tokenized Stocks
                </h3>

                <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/50 p-1">
                  {(["Stocks", "ETFs", "Trending"] as const).map((tab) => {
                    const active = tab === marketTab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setMarketTab(tab)}
                        style={
                          active
                            ? { backgroundColor: "var(--dash-accent)", color: "#000000" }
                            : undefined
                        }
                        className={`rounded-lg py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                          active ? "" : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <a
                  href="#all-stocks"
                  className="mt-3 inline-flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white"
                >
                  <span>View all stocks</span>
                  <ArrowRight className="h-3 w-3" />
                </a>

                <div className="mt-2 divide-y divide-white/5">
                  {TOKENIZED_STOCKS.map((stock) => (
                    <div
                      key={stock.symbol}
                      className="flex items-center justify-between gap-2 py-2.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-black"
                          style={{ backgroundColor: stock.badge }}
                        >
                          {stock.symbol[0]}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium leading-tight">
                            {stock.symbol}
                          </p>
                          <p className="truncate text-[10px] text-neutral-500">
                            {stock.name}
                          </p>
                        </div>
                      </div>

                      <svg
                        className="h-5 w-12 shrink-0"
                        viewBox="0 0 56 22"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d={stock.spark}
                          stroke={stock.positive ? "#4ade80" : "#f43f5e"}
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs tabular-nums">
                          {stock.price}
                        </p>
                        <p
                          className={`font-mono text-[10px] tabular-nums ${
                            stock.positive ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {stock.change}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Your Holdings */}
              <div className="rounded-2xl border border-white/10 bg-[#101013] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-neutral-200">
                    Your holdings
                  </h3>
                  <span className="text-[11px] text-neutral-500">4 assets</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                  {/* SVG Donut Ring */}
                  <div className="relative h-24 w-24 shrink-0">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#27272a"
                        strokeWidth="12"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="12"
                        strokeDasharray="91 239"
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth="12"
                        strokeDasharray="65 239"
                        strokeDashoffset="-91"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="var(--dash-accent)"
                        strokeWidth="12"
                        strokeDasharray="48 239"
                        strokeDashoffset="-156"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-xs font-semibold tabular-nums">
                        $12,400
                      </span>
                      <span className="text-[9px] text-neutral-500">
                        Total value
                      </span>
                    </div>
                  </div>

                  <dl className="flex-1 space-y-2 text-xs">
                    {HOLDINGS.map((h) => (
                      <div key={h.symbol} className="flex items-center justify-between">
                        <dt className="text-neutral-400">{h.symbol}</dt>
                        <dd className="font-mono text-neutral-200 tabular-nums">
                          {h.pct}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <button
                  type="button"
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 py-2 text-xs text-neutral-300 transition hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <span>View all holdings</span>
                  <ArrowRight className="h-3 w-3" />
                </button>

                <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-3">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-black font-bold text-xs"
                    style={{ backgroundColor: "var(--dash-accent)" }}
                  >
                    ◆
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-neutral-200">
                      Secured on BNB Smart Chain
                    </p>
                    <p className="text-[10px] text-neutral-500">
                      ✓ On-chain · ✓ Verifiable · ✓ Self-custody
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Rail: Bottom-anchored floating dock on mobile/tablet, left vertical rail on desktop */}
        <aside className="order-2 @5xl:order-1 sticky bottom-3 @5xl:static z-20 flex @5xl:flex-col items-center justify-around @5xl:justify-start gap-2 rounded-2xl border border-white/15 @5xl:border-white/10 bg-[#0c0c10]/90 @5xl:bg-[#0a0a0c] px-3 py-2.5 @5xl:py-5 @5xl:w-16 backdrop-blur-md shadow-2xl @5xl:shadow-none shrink-0">
          <div
            className="hidden @5xl:flex h-9 w-9 items-center justify-center rounded-xl text-black font-black text-sm shrink-0"
            style={{ backgroundColor: "var(--dash-accent)" }}
            aria-label="Exchange brand"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 5h6l4 6-4 6H4l4-6-4-6Zm10 0h6l-4 6 4 6h-6l-4-6 4-6Z" />
            </svg>
          </div>

          <nav
            aria-label="Dashboard navigation"
            className="flex w-full @5xl:w-auto @5xl:flex-col items-center justify-around @5xl:justify-start gap-1 @5xl:gap-3 @5xl:mt-6"
          >
            {NAV_ITEMS.map(({ icon: Icon, label }) => {
              const active = activeNav === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setActiveNav(label)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-neutral-500 hover:bg-white/5 hover:text-neutral-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              );
            })}
          </nav>
        </aside>
      </div>
    </section>
  );
}
