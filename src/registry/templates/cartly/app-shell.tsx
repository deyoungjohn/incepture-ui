"use client";

import "./tokens.css";
import Link from "next/link";
import { useEffect, useState, type ReactNode, type SVGProps } from "react";
import { CARTLY_ORDERS, CARTLY_PAYOUTS, CARTLY_PRODUCTS } from "./mock-data";

/* ============================================================================
 * Real Cartly UI Primitives (ported 1:1 from src/components/ui/icons.tsx & primitives.tsx)
 * ========================================================================== */
type IconName =
  | "overview"
  | "payments"
  | "links"
  | "payouts"
  | "settings"
  | "search"
  | "sidebar"
  | "bell"
  | "plus"
  | "activity"
  | "trendUp"
  | "digital"
  | "asset"
  | "moon"
  | "sun"
  | "chevronsUpDown"
  | "check"
  | "wallet"
  | "lock";

function CartlyIcon({
  name,
  className = "size-4",
  ...rest
}: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    ...rest,
  };

  switch (name) {
    case "overview":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case "payments":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="2.5" />
          <path d="M2 10h20" />
          <path d="M6 15h4" />
        </svg>
      );
    case "links":
      return (
        <svg {...common}>
          <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15" />
        </svg>
      );
    case "payouts":
      return (
        <svg {...common}>
          <path d="M17 3l4 4-4 4" />
          <path d="M3 7h18" />
          <path d="M7 21l-4-4 4-4" />
          <path d="M21 17H3" />
        </svg>
      );
    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "sidebar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "activity":
      return (
        <svg {...common}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "trendUp":
      return (
        <svg {...common}>
          <path d="m22 7-8.5 8.5-5-5L2 17" />
          <path d="M16 7h6v6" />
        </svg>
      );
    case "digital":
    case "lock":
      return (
        <svg {...common}>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 7.6-1.7" />
          <circle cx="12" cy="16" r="1" />
        </svg>
      );
    case "asset":
      return (
        <svg {...common}>
          <path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case "chevronsUpDown":
      return (
        <svg {...common}>
          <path d="m7 15 5 5 5-5" />
          <path d="m7 9 5-5 5 5" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...common}>
          <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
          <path d="M21 12h-5a2 2 0 0 0 0 4h5v-4Z" />
        </svg>
      );
  }
}

function CartlyLogoMark({ className = "size-8" }: { className?: string }) {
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

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[22px] border border-[var(--ct-border)] bg-[var(--ct-surface)] shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${className}`}
    >
      {children}
    </div>
  );
}

function IconBox({
  name,
  tint = "teal",
}: {
  name: IconName;
  tint?: "accent" | "teal" | "success" | "warn";
}) {
  const cls =
    tint === "accent"
      ? "bg-[var(--ct-accent-container)] text-[var(--ct-accent-text)]"
      : tint === "success"
        ? "bg-[var(--ct-success-bg)] text-[var(--ct-success)]"
        : tint === "warn"
          ? "bg-[var(--ct-warn-bg)] text-[var(--ct-warn)]"
          : "bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]";
  return (
    <span className={`grid size-9 shrink-0 place-items-center rounded-[11px] ${cls}`}>
      <CartlyIcon name={name} className="size-[18px]" />
    </span>
  );
}

function Chip({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "success" | "warn" | "danger" | "teal";
}) {
  const cls =
    tone === "success"
      ? "bg-[var(--ct-success-bg)] text-[var(--ct-success)]"
      : tone === "warn"
        ? "bg-[var(--ct-warn-bg)] text-[var(--ct-warn)]"
        : tone === "danger"
          ? "bg-[var(--ct-danger-bg)] text-[var(--ct-danger)]"
          : tone === "teal"
            ? "bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]"
            : "bg-[var(--ct-surface-2)] text-[var(--ct-muted)]";
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[12px] font-medium ${cls}`}>
      {children}
    </span>
  );
}

type Period = "7d" | "30d" | "12m";

function PeriodTabs({
  value,
  onChange,
  label,
}: {
  value: Period;
  onChange: (next: Period) => void;
  label: string;
}) {
  const items: { id: Period; label: string }[] = [
    { id: "7d", label: "7 days" },
    { id: "30d", label: "30 days" },
    { id: "12m", label: "12 months" },
  ];
  return (
    <div
      role="tablist"
      aria-label={label}
      className="relative inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]/70 p-1"
    >
      {items.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`cursor-pointer rounded-[8px] px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap transition-colors ${
              active
                ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)] shadow-sm"
                : "text-[var(--ct-muted)] hover:text-[var(--ct-text)]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function CartlyThemeSwitch({ collapsed = false }: { collapsed?: boolean }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    const apply = () => {
      document.documentElement.classList.toggle("dark", next);
      document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
      try {
        localStorage.setItem("incepture-theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      setDark(next);
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (
      typeof doc.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        className="mx-auto grid size-10 place-items-center rounded-[10px] text-[var(--ct-muted)] transition-colors hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)] cursor-pointer"
      >
        <CartlyIcon name={dark ? "moon" : "sun"} className="size-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggle}
      className="flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--ct-muted)] transition-colors hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)] cursor-pointer"
    >
      <span className="flex items-center gap-2.5">
        <CartlyIcon name={dark ? "moon" : "sun"} className="size-4" />
        <span>Dark mode</span>
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          dark ? "bg-[var(--ct-accent)]" : "bg-[var(--ct-border)]"
        }`}
      >
        <span
          className={`inline-block size-3.5 rounded-full bg-white shadow transition-transform ${
            dark ? "translate-x-[18px]" : "translate-x-[3px]"
          }`}
        />
      </span>
    </button>
  );
}

/* ============================================================================
 * 52-Week Daily Rhythm Dot Matrix (verbatim from overview-view.tsx)
 * ========================================================================== */
const HEAT_COLORS = [
  "var(--ct-heat-0)",
  "var(--ct-heat-1)",
  "var(--ct-heat-2)",
  "var(--ct-heat-3)",
  "var(--ct-heat-4)",
  "var(--ct-heat-5)",
];

const WEEKDAY_LABELS = [
  { row: 0, label: "Sun" },
  { row: 2, label: "Tue" },
  { row: 4, label: "Thu" },
  { row: 6, label: "Sat" },
];

const MONTH_MARKERS = [
  { column: 2, label: "Jan" },
  { column: 6, label: "Feb" },
  { column: 10, label: "Mar" },
  { column: 15, label: "Apr" },
  { column: 19, label: "May" },
  { column: 23, label: "Jun" },
  { column: 28, label: "Jul" },
  { column: 32, label: "Aug" },
  { column: 36, label: "Sep" },
  { column: 41, label: "Oct" },
  { column: 45, label: "Nov" },
  { column: 49, label: "Dec" },
];

function DailyRhythm() {
  const dot = 10;
  const gap = 3;
  const pitch = dot + gap;
  const weeksCount = 52;
  const width = weeksCount * pitch - gap;
  const height = 7 * pitch - gap;

  const dotLevel = (col: number, row: number): number => {
    if (col === 50 && row === 4) return 1;
    if (col === 50 && row === 5) return 2;
    if (col === 51 && row === 1) return 3;
    if (col === 51 && row === 2) return 4;
    if (col === 51 && row === 4) return 5;
    return 0;
  };

  return (
    <div className="flex flex-col gap-4 rounded-[16px] border border-[var(--ct-border)] p-4">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div>
          <p className="text-[15px] font-semibold text-[var(--ct-text)]">Daily rhythm</p>
          <p className="text-[13px] text-[var(--ct-muted)]">
            5 completed sales across the last year
          </p>
        </div>
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 text-xs text-[var(--ct-muted)]"
        >
          Quiet
          {HEAT_COLORS.map((color) => (
            <span
              key={color}
              className="size-2.5 rounded-full"
              style={{ background: color }}
            />
          ))}
          Busy
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex w-full gap-2">
          <div
            aria-hidden="true"
            className="relative w-7 shrink-0 text-[11px] leading-none text-[var(--ct-muted)]"
          >
            {WEEKDAY_LABELS.map((entry) => (
              <span
                key={entry.row}
                className="absolute left-0 -translate-y-1/2"
                style={{ top: `${((entry.row * pitch + dot / 2) / height) * 100}%` }}
              >
                {entry.label}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="5 completed sales in the last 52 weeks"
              className="block h-auto w-full"
            >
              {Array.from({ length: weeksCount }).map((_, col) =>
                Array.from({ length: 7 }).map((__, row) => {
                  const lvl = dotLevel(col, row);
                  return (
                    <circle
                      key={`${col}-${row}`}
                      cx={col * pitch + dot / 2}
                      cy={row * pitch + dot / 2}
                      r={dot / 2}
                      fill={HEAT_COLORS[lvl]}
                    />
                  );
                })
              )}
            </svg>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative ml-9 h-3.5 text-[11px] leading-none text-[var(--ct-muted)]"
        >
          {MONTH_MARKERS.map((month, idx) => (
            <span
              key={month.label}
              className={`absolute top-0 ${idx % 2 === 1 ? "hidden sm:inline" : ""}`}
              style={{ left: `${((month.column * pitch) / width) * 100}%` }}
            >
              {month.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Revenue Bar Chart Data (matching real cartly.incepture.dev/app/overview)
 * ========================================================================== */
const REVENUE_SERIES = {
  CUSD: {
    ticks: ["5 CUSD", "3.75 CUSD", "2.50 CUSD", "1.25 CUSD", "0"],
    max: 5,
    points: [
      { label: "Nov 26", val: 0 },
      { label: "Dec 1", val: 0 },
      { label: "Dec 6", val: 0 },
      { label: "Dec 11", val: 0 },
      { label: "Dec 16", val: 0 },
      { label: "Dec 21", val: 5 },
    ],
  },
  CKB: {
    ticks: ["40 CKB", "30 CKB", "20 CKB", "10 CKB", "0"],
    max: 40,
    points: [
      { label: "Nov 26", val: 0 },
      { label: "Dec 1", val: 10 },
      { label: "Dec 6", val: 0 },
      { label: "Dec 11", val: 10 },
      { label: "Dec 16", val: 10 },
      { label: "Dec 21", val: 10 },
    ],
  },
} as const;

const MAIN_NAV: { id: string; label: string; path: string; icon: IconName }[] = [
  { id: "overview", label: "Overview", path: "/app", icon: "overview" },
  { id: "products", label: "Products", path: "/app/products", icon: "links" },
  { id: "sales", label: "Sales", path: "/app/sales", icon: "payments" },
  { id: "payouts", label: "Payouts", path: "/app/payouts", icon: "payouts" },
];

export function CartlyAppShell({
  basePath = "/templates/cartly/preview",
  subpath = ["app"],
}: {
  basePath?: string;
  subpath?: string[];
}) {
  const section = subpath[1] ?? "overview";
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [healthPeriod, setHealthPeriod] = useState<Period>("30d");
  const [revenuePeriod, setRevenuePeriod] = useState<Period>("30d");
  const [revenueAsset, setRevenueAsset] = useState<"CUSD" | "CKB">("CUSD");
  const [checkoutPeriod, setCheckoutPeriod] = useState<Period>("30d");
  const [payoutPeriod, setPayoutPeriod] = useState<Period>("30d");
  const [payoutMode, setPayoutMode] = useState<"wallet" | "fiber" | "bulk">("wallet");
  const [selectedWithdrawAsset, setSelectedWithdrawAsset] = useState<"CUSD" | "CKB">("CUSD");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [settingsTab, setSettingsTab] = useState<
    "store-profile" | "e2ee-key-vault" | "web-notifications" | "fiber-status" | "email-delivery-log"
  >("store-profile");
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [statementFormat, setStatementFormat] = useState<"pdf" | "csv">("pdf");
  const [statementRange, setStatementRange] = useState("Last 30 days");
  const [products, setProducts] = useState(CARTLY_PRODUCTS);

  const chart = REVENUE_SERIES[revenueAsset];

  return (
    <div className="ct-root flex min-h-dvh bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      {/* Floating Rounded Sidebar — 1:1 port of src/components/dashboard/sidebar.tsx */}
      <aside className="sticky top-0 hidden h-dvh shrink-0 py-3 pl-3 sm:py-4 sm:pl-4 lg:block">
        <div
          className={`flex h-full flex-col gap-3 rounded-[22px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.45)] transition-[width] duration-200 ${
            collapsed ? "w-[72px]" : "w-60"
          }`}
        >
          {/* Brand + Collapse */}
          <div className="flex items-center justify-between gap-2 px-1">
            <Link href={`${basePath}/app`} className="flex min-w-0 items-center gap-2.5">
              <CartlyLogoMark className="size-8 shrink-0" />
              {!collapsed && (
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="truncate text-[14px] font-semibold tracking-tight">Cartly</span>
                  <span className="truncate text-[11.5px] text-[var(--ct-muted)]">
                    Nusantara Studio
                  </span>
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Collapse sidebar"
              className="grid size-8 shrink-0 place-items-center rounded-[10px] border border-[var(--ct-border)] text-[var(--ct-muted)] transition-colors hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)] cursor-pointer"
            >
              <CartlyIcon name="sidebar" className="size-4" />
            </button>
          </div>

          {/* Search */}
          {!collapsed && (
            <div className="relative">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="h-10 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]/40 px-3 text-[13px] text-[var(--ct-text)] placeholder:text-[var(--ct-muted)] focus:border-[var(--ct-accent)] focus:outline-none"
              />
            </div>
          )}

          {/* Main Nav (EXACTLY 4 items: Overview, Products, Sales, Payouts) */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            <nav aria-label="Primary" className="flex flex-col gap-1">
              {MAIN_NAV.map((item) => {
                const active =
                  section === item.id ||
                  (item.id === "overview" && (section === "" || section === "overview"));
                return (
                  <Link
                    key={item.id}
                    href={`${basePath}${item.path}`}
                    className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)] shadow-sm"
                        : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)]"
                    } ${collapsed ? "justify-center px-0" : ""}`}
                  >
                    <CartlyIcon name={item.icon} className="size-[18px] shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Controls: Dark mode switch, Settings, Connect Wallet */}
          <div className="flex flex-col gap-1">
            <CartlyThemeSwitch collapsed={collapsed} />
            <Link
              href={`${basePath}/app/settings`}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors ${
                section === "settings"
                  ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                  : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)]"
              } ${collapsed ? "justify-center px-0" : ""}`}
            >
              <CartlyIcon name="settings" className="size-[18px] shrink-0" />
              {!collapsed && <span>Settings</span>}
            </Link>
            <div className="mt-2">
              <button
                type="button"
                className={`flex w-full items-center gap-2.5 rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]/60 p-2 text-left transition-colors hover:border-[var(--ct-accent)]/50 hover:bg-[var(--ct-surface-2)] cursor-pointer ${
                  collapsed ? "justify-center" : ""
                }`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[var(--ct-accent-container)] text-xs font-semibold text-[var(--ct-accent-text)]">
                  NS
                </span>
                {!collapsed && (
                  <>
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="truncate text-[13px] font-semibold">Connect Wallet</span>
                      <span className="truncate text-[11px] text-[var(--ct-muted)]">
                        No payout wallet yet
                      </span>
                    </span>
                    <CartlyIcon
                      name="chevronsUpDown"
                      className="size-3.5 shrink-0 text-[var(--ct-muted)]"
                    />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-3 sm:p-4">
        {/* Floating Demo Workspace Notice Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[var(--ct-border)] bg-[var(--ct-surface)] px-4 py-2.5 text-[13px]">
          <p className="flex items-center gap-2.5 text-[var(--ct-muted)]">
            <span className="size-2 shrink-0 rounded-full bg-[var(--ct-accent)]" />
            <span>
              Viewing the shared <strong className="text-[var(--ct-text)]">Nusantara Studio</strong>{" "}
              demo workspace. Sign up with email or connect your wallet to launch your own store.
            </span>
          </p>
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] bg-[var(--ct-accent)] px-3.5 text-[13px] font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)] cursor-pointer"
          >
            <CartlyIcon name="wallet" className="size-3.5" />
            Sign In / Connect Wallet
          </button>
        </div>

        {/* Rounded PageHeader Card (verbatim from src/components/dashboard/page-header.tsx) */}
        <header className="rounded-[22px] border border-[var(--ct-border)] bg-[var(--ct-surface)] px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:px-6 sm:py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[28px]">
                {section === "payouts"
                  ? "Refunds & payouts"
                  : section === "products"
                    ? "Products"
                    : section === "sales"
                      ? "Sales"
                      : section === "settings"
                        ? "Settings"
                        : "Overview"}
              </h1>
              <div className="mt-0.5 max-w-2xl text-[14px] font-medium text-[var(--ct-muted)]">
                {section === "payouts"
                  ? "Withdraw settled CKB, SUSD, and CUSD balances over Nervos Fiber Network."
                  : section === "products"
                    ? "Create and manage encrypted digital product payment links."
                    : section === "sales"
                      ? "Checkouts, settled orders, receipts and Fiber explorer links."
                      : section === "settings"
                        ? "Store profile, payout wallet, E2EE vault and BYO-FNN node."
                        : "Sales, revenue, checkouts and the Fiber assets your customers pay with."}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-label="Notifications (3 unread)"
                className="relative grid size-9 place-items-center rounded-[10px] border border-[var(--ct-border)] bg-[var(--ct-surface)] text-[var(--ct-muted)] transition-colors hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)] cursor-pointer"
              >
                <CartlyIcon name="bell" className="size-4" />
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--ct-accent)] px-1 text-[10px] font-semibold leading-none text-[var(--ct-accent-ink)]">
                  3
                </span>
              </button>
              {section !== "payouts" && section !== "settings" && (
                <Link
                  href={`${basePath}/app/products`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[var(--ct-accent)] px-3.5 text-[13px] font-semibold text-[var(--ct-accent-ink)] transition-colors hover:bg-[var(--ct-accent-hover)]"
                >
                  <CartlyIcon name="plus" className="size-4" />
                  New product
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Overview Content (verbatim layout from src/components/dashboard/overview-view.tsx) */}
        {(section === "overview" || section === "") && (
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* Row 1: Sales health (1.4fr) + Revenue live (1fr) */}
            <div className="grid gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <Card className="flex min-w-0 flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <IconBox name="activity" tint="teal" />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15px] font-semibold leading-snug">Sales health</h2>
                      <p className="mt-0.5 text-[13px] leading-snug text-[var(--ct-muted)]">
                        How many checkouts end in a completed Fiber sale.
                      </p>
                    </div>
                  </div>
                  <PeriodTabs
                    value={healthPeriod}
                    onChange={setHealthPeriod}
                    label="Sales health period"
                  />
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="flex h-12 items-center gap-2.5">
                      <span className="text-4xl font-semibold tracking-tight tabular-nums">
                        100%
                      </span>
                      <Chip tone="success">healthy</Chip>
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--ct-muted)]">5 finished checkouts</p>
                  </div>

                  <div className="w-full sm:w-60">
                    <p className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="text-[var(--ct-muted)]">Paid on the first try</span>
                      <span className="font-semibold tabular-nums">100%</span>
                    </p>
                    <div
                      role="progressbar"
                      aria-label="Paid on the first try"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={100}
                      className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--ct-surface-2)]"
                    >
                      <div className="h-full w-full rounded-full bg-[var(--ct-accent)] transition-[width] duration-500" />
                    </div>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-border)] sm:grid-cols-4">
                  {[
                    { label: "Created", value: "5" },
                    { label: "Paid", value: "5" },
                    { label: "Returned", value: "0" },
                    { label: "Expired or failed", value: "0" },
                  ].map((outcome) => (
                    <div
                      key={outcome.label}
                      className="flex flex-col-reverse gap-0.5 bg-[var(--ct-surface)] px-4 py-3"
                    >
                      <dt className="text-[13px] text-[var(--ct-muted)]">{outcome.label}</dt>
                      <dd className="text-lg font-semibold tracking-tight tabular-nums">
                        {outcome.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <DailyRhythm />
              </Card>

              {/* Right Card: Revenue live */}
              <Card className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-medium text-[var(--ct-muted)]">Revenue</p>
                      <Chip tone="success">live</Chip>
                    </div>
                    <div className="mt-1.5 flex flex-col gap-0.5 text-xl font-semibold leading-tight tracking-tight tabular-nums sm:text-2xl">
                      <span className="whitespace-nowrap">5 CUSD</span>
                      <span className="whitespace-nowrap">40 CKB</span>
                    </div>
                  </div>
                  <PeriodTabs
                    value={revenuePeriod}
                    onChange={setRevenuePeriod}
                    label="Revenue period"
                  />
                </div>

                <div className="overflow-hidden rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]">
                  <table className="w-full border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="border-b border-[var(--ct-border)] text-[11px] text-[var(--ct-muted)]">
                        <th scope="col" className="px-3 py-1.5 font-medium">
                          Asset
                        </th>
                        <th scope="col" className="px-3 py-1.5 text-center font-medium">
                          Payments
                        </th>
                        <th scope="col" className="px-3 py-1.5 text-right font-medium">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--ct-border)]">
                      <tr>
                        <td className="px-3 py-1.5 font-semibold">CKB</td>
                        <td className="px-3 py-1.5 text-center tabular-nums text-[var(--ct-muted)]">
                          4
                        </td>
                        <td className="px-3 py-1.5 text-right font-mono font-semibold tabular-nums">
                          40 CKB
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-1.5 font-semibold">CUSD</td>
                        <td className="px-3 py-1.5 text-center tabular-nums text-[var(--ct-muted)]">
                          1
                        </td>
                        <td className="px-3 py-1.5 text-right font-mono font-semibold tabular-nums">
                          5 CUSD
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div role="tablist" aria-label="Revenue chart asset" className="flex flex-wrap items-center gap-1.5">
                  {(["CUSD", "CKB"] as const).map((assetKey) => {
                    const isSelected = assetKey === revenueAsset;
                    return (
                      <button
                        key={assetKey}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setRevenueAsset(assetKey)}
                        className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                          isSelected
                            ? "border-[var(--ct-accent)] bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                            : "border-[var(--ct-border)] bg-[var(--ct-surface-2)] text-[var(--ct-muted)] hover:text-[var(--ct-text)]"
                        }`}
                      >
                        {assetKey}
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex flex-1 flex-col justify-end pt-1">
                  <div className="relative flex h-[146px] flex-col justify-between">
                    {chart.ticks.map((tick, idx) => (
                      <div
                        key={tick}
                        className="flex items-center gap-3 text-[11px] tabular-nums text-[var(--ct-muted)]"
                      >
                        <span className="w-16 shrink-0 text-right">{tick}</span>
                        <div
                          className={`h-px flex-1 ${
                            idx === chart.ticks.length - 1
                              ? "h-[2px] bg-[var(--ct-crypto)]"
                              : "border-t border-dashed border-[var(--ct-border)]"
                          }`}
                        />
                      </div>
                    ))}
                    <div className="pointer-events-none absolute inset-y-2 left-[76px] right-0 flex items-stretch justify-between gap-2 px-1">
                      {chart.points.map((pt) => {
                        const barHeightPx =
                          pt.val > 0 ? Math.max(10, Math.round((pt.val / chart.max) * 126)) : 0;
                        return (
                          <div key={pt.label} className="flex flex-1 flex-col items-center justify-end">
                            {pt.val > 0 && (
                              <div
                                title={`${pt.label}: ${pt.val} ${revenueAsset}`}
                                className="pointer-events-auto w-full max-w-[34px] rounded-t-[6px] bg-[var(--ct-crypto)] opacity-90 transition-opacity hover:opacity-100"
                                style={{ height: `${barHeightPx}px` }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mt-2.5 flex justify-between pl-[76px] text-[11px] text-[var(--ct-muted)]">
                    {chart.points.map((pt) => (
                      <span key={pt.label}>{pt.label}</span>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Row 2: 4 KPI Cards (below Row 1, verbatim from overview-view.tsx) */}
            <div className="grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="trendUp" tint="teal" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">
                  Revenue | 7 days
                </p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1.5">
                  <div className="flex flex-col gap-0.5 text-[15px] font-semibold leading-snug tabular-nums sm:text-[17px]">
                    <span>5 CUSD</span>
                    <span>20 CKB</span>
                  </div>
                  <Chip tone="success">live</Chip>
                </div>
              </Card>

              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="payments" tint="accent" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">Sales</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1.5">
                  <span className="text-xl font-semibold tabular-nums sm:text-2xl">3</span>
                  <Chip tone="success">live</Chip>
                </div>
              </Card>

              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="digital" tint="teal" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">
                  Digital unlocks | 7 days
                </p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1.5">
                  <span className="text-xl font-semibold tabular-nums sm:text-2xl">3</span>
                  <Chip tone="muted">steady</Chip>
                </div>
              </Card>

              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="links" tint="accent" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">
                  Active products
                </p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-1.5">
                  <span className="text-xl font-semibold tabular-nums sm:text-2xl">2</span>
                  <Chip tone="success">live</Chip>
                </div>
              </Card>
            </div>

            {/* Row 3: Revenue by Fiber asset + Checkouts vs paid */}
            <div className="grid gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <Card className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <IconBox name="asset" tint="teal" />
                  <div>
                    <p className="text-[13px] font-medium text-[var(--ct-muted)]">
                      Revenue by Fiber asset
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                      2 assets
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--ct-muted)]">Last 30 days</p>
                  </div>
                </div>
                <ul className="flex flex-1 flex-col gap-3">
                  {[
                    { asset: "CKB", rail: "Nervos Fiber L2", amount: "40 CKB", meta: "4 sales | 80%", pct: 80 },
                    { asset: "CUSD", rail: "Nervos Fiber L2", amount: "5 CUSD", meta: "1 sale | 20%", pct: 20 },
                  ].map((row) => (
                    <li
                      key={row.asset}
                      className="rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[13px] font-semibold">{row.asset}</p>
                          <p className="text-[11.5px] text-[var(--ct-muted)]">{row.rail}</p>
                        </div>
                        <div className="text-right tabular-nums">
                          <p className="text-[13.5px] font-semibold">{row.amount}</p>
                          <p className="text-[11.5px] text-[var(--ct-muted)]">{row.meta}</p>
                        </div>
                      </div>
                      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[var(--ct-border)]">
                        <div
                          className="h-full rounded-full bg-[var(--ct-crypto)]"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="flex min-w-0 flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <IconBox name="payments" tint="accent" />
                    <div>
                      <p className="text-[13px] font-medium text-[var(--ct-muted)]">
                        Checkouts vs paid
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-2xl font-semibold tracking-tight tabular-nums">
                          5 paid
                        </span>
                        <Chip tone="success">live</Chip>
                      </div>
                    </div>
                  </div>
                  <PeriodTabs
                    value={checkoutPeriod}
                    onChange={setCheckoutPeriod}
                    label="Checkouts vs paid period"
                  />
                </div>
                <div className="relative flex h-[176px] items-end justify-between gap-4 border-b border-[var(--ct-border)] px-6 pb-1">
                  {[0, 1, 0, 2, 1, 1].map((n, i) => (
                    <div key={i} className="flex flex-1 items-end justify-center gap-1.5">
                      {n > 0 && (
                        <>
                          <div
                            className="w-3 rounded-t-[4px] bg-[var(--ct-border)]"
                            style={{ height: `${n * 62}px` }}
                          />
                          <div
                            className="w-3 rounded-t-[4px] bg-[var(--ct-crypto)]"
                            style={{ height: `${n * 62}px` }}
                          />
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-[12px] text-[var(--ct-muted)]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[3px] bg-[var(--ct-border)]" />
                    Checkouts created (30 days)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[3px] bg-[var(--ct-crypto)]" />
                    Paid
                  </span>
                </div>
              </Card>
            </div>

            {/* Row 4: Latest sales */}
            <Card className="p-5 sm:p-6">
              <div className="mb-4">
                <h2 className="text-[15px] font-semibold">Latest sales</h2>
                <p className="text-[13px] text-[var(--ct-muted)]">
                  {CARTLY_ORDERS.length} payments
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="border-b border-[var(--ct-border)] text-[12px] text-[var(--ct-muted)]">
                    <tr>
                      <th className="py-2.5 pr-4 font-medium">Product</th>
                      <th className="py-2.5 pr-4 font-medium">Date (UTC)</th>
                      <th className="py-2.5 pr-4 font-medium">Buyer</th>
                      <th className="py-2.5 pr-4 font-medium">Amount</th>
                      <th className="py-2.5 pr-4 font-medium">Status</th>
                      <th className="py-2.5 pr-4 font-medium">Explorer</th>
                      <th className="py-2.5 text-right font-medium">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ct-border)]">
                    {CARTLY_ORDERS.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 pr-4 font-semibold">{row.product}</td>
                        <td className="whitespace-nowrap py-3 pr-4 text-[12px] tabular-nums text-[var(--ct-muted)]">
                          {row.date}
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium">{row.buyer}</p>
                        </td>
                        <td className="whitespace-nowrap py-3 pr-4 font-semibold tabular-nums">
                          {row.amount}
                        </td>
                        <td className="py-3 pr-4">
                          <Chip tone="success">PAID</Chip>
                        </td>
                        <td className="py-3 pr-4">
                          <span className="font-medium text-[var(--ct-accent-text)]">Explorer</span>
                        </td>
                        <td className="py-3 text-right">
                          <Link
                            href={`${basePath}/receipt`}
                            className="font-medium text-[var(--ct-accent-text)] hover:underline"
                          >
                            Receipt
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {section === "products" && (
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* E2EE Key Vault Backup Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]/40 px-4 py-3 text-[12.5px] text-[var(--ct-muted)]">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="teal">E2EE Key Vault</Chip>
                <span>
                  {products.length} product #fragment keys stored locally in your browser. Export an
                  offline backup regularly.
                </span>
              </div>
              <button
                type="button"
                className="shrink-0 font-semibold text-[var(--ct-accent-text)] hover:underline cursor-pointer"
              >
                Export .json backup
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {products.map((p) => (
                <Card key={p.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-[var(--ct-crypto-bg)] text-[var(--ct-crypto)]">
                        <CartlyIcon name="digital" className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-base font-semibold">{p.title}</p>
                        <p className="mt-0.5 truncate font-mono text-[11.5px] text-[var(--ct-muted)]">
                          /pay/{p.slug}#Y2FydGx5LWRlbW8temswMQ
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setProducts((prev) =>
                          prev.map((x) =>
                            x.id === p.id
                              ? { ...x, status: x.status === "Active" ? "Paused" : "Active" }
                              : x
                          )
                        )
                      }
                      className="cursor-pointer shrink-0"
                    >
                      <Chip tone={p.status === "Active" ? "success" : "muted"}>{p.status}</Chip>
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ct-border)] pt-3 text-xs">
                    <span className="font-semibold tabular-nums">
                      {p.price} {p.asset} · {p.sales} sales
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProductId(p.id);
                          setEditTitle(p.title);
                          setEditPrice(String(p.price));
                        }}
                        className="rounded-[8px] border border-[var(--ct-border)] px-3 py-1 font-semibold hover:bg-[var(--ct-surface-2)] cursor-pointer"
                      >
                        Edit
                      </button>
                      <Link
                        href={`${basePath}/pay`}
                        className="rounded-[8px] bg-[var(--ct-accent)] px-3 py-1 font-semibold text-[var(--ct-accent-ink)]"
                      >
                        Open link
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {editingProductId && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                <Card className="w-full max-w-md p-6 space-y-4">
                  <h2 className="text-lg font-semibold">Edit product</h2>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-[var(--ct-muted)]">Title</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="mt-1 h-10 w-full rounded-[10px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--ct-muted)]">Price</label>
                      <input
                        type="text"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        className="mt-1 h-10 w-full rounded-[10px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3 text-sm tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProductId(null)}
                      className="h-9 rounded-[10px] border border-[var(--ct-border)] px-4 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProducts((prev) =>
                          prev.map((x) =>
                            x.id === editingProductId
                              ? { ...x, title: editTitle, price: Number(editPrice) || x.price }
                              : x
                          )
                        );
                        setEditingProductId(null);
                      }}
                      className="h-9 rounded-[10px] bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)] cursor-pointer"
                    >
                      Save changes
                    </button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}

        {section === "sales" && (
          <div className="flex flex-col gap-4 sm:gap-5">
            <Card className="p-5 sm:p-6">
              <h2 className="mb-4 text-[15px] font-semibold">All settled sales</h2>
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-[var(--ct-border)] text-[12px] text-[var(--ct-muted)]">
                  <tr>
                    <th className="py-2.5 pr-4 font-medium">Order</th>
                    <th className="py-2.5 pr-4 font-medium">Product</th>
                    <th className="py-2.5 pr-4 font-medium">Buyer</th>
                    <th className="py-2.5 pr-4 font-medium">Rail</th>
                    <th className="py-2.5 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ct-border)]">
                  {CARTLY_ORDERS.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 pr-4 font-mono text-xs">{o.id}</td>
                      <td className="py-3 pr-4 font-semibold">{o.product}</td>
                      <td className="py-3 pr-4 text-[var(--ct-muted)]">{o.buyer}</td>
                      <td className="py-3 pr-4 text-[var(--ct-muted)]">{o.rail}</td>
                      <td className="py-3 text-right font-semibold tabular-nums">{o.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            {/* StatementsCard matching cartly-lab/cartly/src/components/dashboard/statements-card.tsx */}
            <Card className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <IconBox name="payments" tint="teal" />
                  <div>
                    <h2 className="text-[15px] font-semibold">Accounting statements</h2>
                    <p className="text-[13px] text-[var(--ct-muted)]">
                      Export deterministic A4 PDF or formula-safe CSV statements with SHA-256
                      integrity hash.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Last 7 days", "Last 30 days", "This month", "Last 90 days"].map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setStatementRange(lbl)}
                      className={`rounded-full px-3 py-1 text-[11.5px] font-semibold cursor-pointer ${
                        statementRange === lbl
                          ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                          : "border border-[var(--ct-border)] bg-[var(--ct-bg)] text-[var(--ct-muted)]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-bg)] p-4">
                <div className="flex gap-2">
                  {(["pdf", "csv"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setStatementFormat(fmt)}
                      className={`rounded-[8px] px-3 py-1.5 text-xs font-semibold uppercase cursor-pointer ${
                        statementFormat === fmt
                          ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                          : "border border-[var(--ct-border)] text-[var(--ct-muted)]"
                      }`}
                    >
                      {fmt === "pdf" ? "PDF Statement (A4)" : "CSV Spreadsheet"}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="inline-flex h-9 items-center rounded-[10px] bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)] cursor-pointer"
                >
                  Download {statementFormat.toUpperCase()} ({statementRange})
                </button>
              </div>
            </Card>
          </div>
        )}

        {section === "payouts" && (
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* Managed Pudge Testnet Relay Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-surface-2)]/40 px-4 py-3 text-[12.5px] text-[var(--ct-muted)]">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="teal">Managed Pudge Testnet Relay</Chip>
                <span>
                  Payouts currently route through Cartly&apos;s hosted Pudge testnet Fiber node.
                  Connect your own HTTPS Fiber Node RPC in Settings for full self-custody.
                </span>
              </div>
              <Link
                href={`${basePath}/app/settings`}
                className="shrink-0 font-semibold text-[var(--ct-accent-text)] hover:underline"
              >
                Configure node
              </Link>
            </div>

            {/* Available to withdraw Card */}
            <Card className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium text-[var(--ct-muted)]">
                    Available to withdraw
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--ct-muted)]">
                    Settled Fiber sales minus completed and queued payouts. Click any asset to
                    prefill the withdrawal form.
                  </p>
                </div>
                <Chip tone="success">ready</Chip>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { asset: "CUSD" as const, amount: "5 CUSD", raw: "5" },
                  { asset: "CKB" as const, amount: "90 CKB", raw: "90" },
                ].map((item) => (
                  <button
                    key={item.asset}
                    type="button"
                    onClick={() => {
                      setSelectedWithdrawAsset(item.asset);
                      setWithdrawAmount(item.raw);
                      setPayoutMode("wallet");
                    }}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left transition-colors ${
                      selectedWithdrawAsset === item.asset
                        ? "border-[var(--ct-accent)] bg-[var(--ct-surface-2)]"
                        : "border-[var(--ct-border)] bg-[var(--ct-surface)] hover:bg-[var(--ct-surface-2)]"
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[var(--ct-muted)]">
                        {item.asset}
                      </p>
                      <p className="mt-0.5 text-xl font-semibold tabular-nums">{item.amount}</p>
                    </div>
                    <span className="rounded-[10px] border border-[var(--ct-border)] bg-[var(--ct-surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ct-accent-text)]">
                      Withdraw
                    </span>
                  </button>
                ))}
              </div>
            </Card>

            {/* 4 KPI Cards (exact match to payouts-view.tsx) */}
            <div className="grid auto-rows-fr grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="wallet" tint="accent" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">
                  Waiting for approval
                </p>
                <div className="mt-auto flex items-end justify-between gap-2 pt-1.5">
                  <span className="text-2xl font-semibold tabular-nums">0</span>
                  <Chip tone="muted">clear</Chip>
                </div>
              </Card>
              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="check" tint="success" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">Completed</p>
                <div className="mt-auto pt-1.5 text-2xl font-semibold tabular-nums">0</div>
              </Card>
              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="payouts" tint="warn" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">Failed</p>
                <div className="mt-auto pt-1.5 text-2xl font-semibold tabular-nums">0</div>
              </Card>
              <Card className="flex min-w-0 flex-col p-4 sm:p-5">
                <IconBox name="trendUp" tint="teal" />
                <p className="mt-4 text-[13px] font-medium text-[var(--ct-muted)]">Sent in total</p>
                <div className="mt-auto pt-1.5 text-2xl font-semibold tabular-nums">0 CKB</div>
              </Card>
            </div>

            {/* Bottom 2-Column Row: Sent from Fiber node + New payout */}
            <div className="grid gap-4 sm:gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <Card className="flex min-w-0 flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <IconBox name="payouts" tint="teal" />
                    <div>
                      <h2 className="text-[15px] font-semibold">Sent from Fiber node</h2>
                      <p className="text-[13px] text-[var(--ct-muted)]">
                        Completed transfers settled over Fiber channels.
                      </p>
                    </div>
                  </div>
                  <PeriodTabs
                    value={payoutPeriod}
                    onChange={setPayoutPeriod}
                    label="Sent transfers period"
                  />
                </div>
                <div className="flex min-h-[160px] items-center justify-center rounded-[14px] border border-dashed border-[var(--ct-border)] bg-[var(--ct-surface-2)]/30 text-[13px] text-[var(--ct-muted)]">
                  Completed refunds and payouts appear here.
                </div>
              </Card>

              <Card className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <IconBox name="plus" tint="accent" />
                    <div>
                      <h2 className="text-[15px] font-semibold">New payout</h2>
                      <p className="text-[13px] text-[var(--ct-muted)]">
                        Queue a Fiber withdrawal, then approve it below.
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex rounded-full border border-[var(--ct-border)] bg-[var(--ct-bg)] p-0.5 text-[12px]">
                    {(
                      [
                        { id: "wallet", label: "My Wallet" },
                        { id: "fiber", label: "Fiber" },
                        { id: "bulk", label: "Bulk CSV" },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPayoutMode(m.id)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-medium transition-colors ${
                          payoutMode === m.id
                            ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                            : "text-[var(--ct-muted)] hover:text-[var(--ct-text)]"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder={
                    payoutMode === "wallet"
                      ? "Payout wallet address (ckt1…)"
                      : payoutMode === "fiber"
                        ? "Fiber invoice (fibt1…) or node pubkey"
                        : "address,asset,amount (one per line)"
                  }
                  className="h-11 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 text-xs placeholder:text-[var(--ct-muted)]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    readOnly
                    value={selectedWithdrawAsset}
                    className="h-11 rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Amount"
                    className="h-11 rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 text-xs tabular-nums"
                  />
                </div>
                <button
                  type="button"
                  className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[var(--ct-accent)] text-[13px] font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)] cursor-pointer"
                >
                  Queue Payout
                </button>
              </Card>
            </div>
          </div>
        )}

        {section === "settings" && (
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* 5-Tab Bar matching cartly-lab/cartly/src/components/dashboard/settings-view.tsx */}
            <div className="flex flex-wrap gap-1.5 rounded-[14px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-1.5">
              {(
                [
                  { id: "store-profile", label: "Store profile" },
                  { id: "e2ee-key-vault", label: "E2EE Key Vault" },
                  { id: "web-notifications", label: "Notifications" },
                  { id: "fiber-status", label: "Fiber status" },
                  { id: "email-delivery-log", label: "Email log" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSettingsTab(t.id)}
                  className={`cursor-pointer rounded-[10px] px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                    settingsTab === t.id
                      ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]"
                      : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {settingsTab === "store-profile" && (
              <Card className="max-w-3xl p-6">
                <div className="flex items-start gap-3">
                  <IconBox name="settings" tint="accent" />
                  <div>
                    <h2 className="text-[15px] font-semibold">Store profile &amp; BYO-FNN RPC</h2>
                    <p className="text-[13px] text-[var(--ct-muted)]">
                      Update your merchant display name, default Nervos payout wallet, or custom
                      Fiber Node RPC URL.
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-[12px] font-medium text-[var(--ct-muted)]">
                      Store name
                    </label>
                    <input
                      type="text"
                      defaultValue="Nusantara Studio"
                      className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 text-[13px]"
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-medium text-[var(--ct-muted)]">
                      Contact email
                    </label>
                    <input
                      type="email"
                      defaultValue="merchant@cartly.demo"
                      className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 text-[13px]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[12px] font-medium text-[var(--ct-muted)]">
                      Payout wallet (Nervos Pudge ckt1…)
                    </label>
                    <input
                      type="text"
                      defaultValue="ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsqf9k8v2m"
                      className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 font-mono text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[12px] font-medium text-[var(--ct-muted)]">
                      Custom HTTPS Fiber Node RPC (BYO-FNN)
                    </label>
                    <input
                      type="text"
                      defaultValue="https://fnn.nusantara-studio.example/rpc"
                      className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3.5 font-mono text-xs"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-[var(--ct-accent)] px-4 text-[13px] font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)] cursor-pointer"
                >
                  Save store settings
                </button>
              </Card>
            )}

            {settingsTab === "e2ee-key-vault" && (
              <Card className="max-w-3xl p-6">
                <div className="flex items-start gap-3">
                  <IconBox name="lock" tint="teal" />
                  <div>
                    <h2 className="text-[15px] font-semibold">Zero-Knowledge E2EE Key Vault</h2>
                    <p className="text-[13px] text-[var(--ct-muted)]">
                      Export and restore all product #fragment keys offline so clearing browser
                      storage never locks you out.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="inline-flex h-10 items-center rounded-[10px] bg-[var(--ct-accent)] px-4 text-[13px] font-semibold text-[var(--ct-accent-ink)] cursor-pointer"
                  >
                    Export Backup (.json)
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 items-center rounded-[10px] border border-[var(--ct-border)] px-4 text-[13px] font-semibold hover:bg-[var(--ct-surface-2)] cursor-pointer"
                  >
                    Import Key Vault
                  </button>
                </div>
              </Card>
            )}

            {settingsTab === "web-notifications" && (
              <Card className="max-w-3xl p-6 space-y-3">
                <h2 className="text-[15px] font-semibold">In-app &amp; email notification rules</h2>
                {[
                  "New settled Fiber sale",
                  "Digital E2EE unlock verified",
                  "Payout dispatched on Pudge",
                  "Low channel liquidity alert",
                ].map((label) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-[12px] border border-[var(--ct-border)] bg-[var(--ct-bg)] px-4 py-3 text-[13px]"
                  >
                    <span>{label}</span>
                    <Chip tone="success">Enabled</Chip>
                  </div>
                ))}
              </Card>
            )}

            {settingsTab === "fiber-status" && (
              <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-semibold">Merchant Relay Node</p>
                    <Chip tone="success">online</Chip>
                  </div>
                  <p className="mt-2 font-mono text-xs text-[var(--ct-muted)]">
                    fnn v0.5.1 · Pudge Testnet
                  </p>
                  <p className="mt-1 text-xs text-[var(--ct-muted)]">3 active channels</p>
                </Card>
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-semibold">Demo Buyer Node</p>
                    <Chip tone="success">online</Chip>
                  </div>
                  <p className="mt-2 font-mono text-xs text-[var(--ct-muted)]">
                    fnn v0.5.1 · Pudge Testnet
                  </p>
                  <p className="mt-1 text-xs text-[var(--ct-muted)]">2 active channels</p>
                </Card>
              </div>
            )}

            {settingsTab === "email-delivery-log" && (
              <Card className="max-w-3xl p-6">
                <h2 className="text-[15px] font-semibold">Email delivery log</h2>
                <p className="mt-1 text-[13px] text-[var(--ct-muted)]">
                  Receipt and sale alerts dispatched via Resend.
                </p>
                <div className="mt-4 divide-y divide-[var(--ct-border)] text-xs">
                  {CARTLY_ORDERS.slice(0, 3).map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-semibold">Receipt: {o.product}</p>
                        <p className="text-[var(--ct-muted)]">{o.email}</p>
                      </div>
                      <Chip tone="success">Delivered</Chip>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
