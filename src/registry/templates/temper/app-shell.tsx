"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Award,
  BarChart3,
  CandlestickChart,
  FlaskConical,
  LayoutDashboard,
  Layers,
  Settings,
  Shield,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  TEMPER_ACCOUNT,
  TEMPER_FIREWALL_RULES,
  TEMPER_MARKETS,
  TEMPER_PASSPORTS,
  TEMPER_STRATEGIES,
} from "./mock-data";

export function TemperAppShell({
  basePath,
  subpath,
}: {
  basePath: string;
  subpath: string[];
}) {
  const section = subpath[1] || "overview";
  const [strategies, setStrategies] = useState(TEMPER_STRATEGIES);

  const nav = [
    { id: "overview", label: "Overview", href: `${basePath}/app`, icon: LayoutDashboard },
    { id: "terminal", label: "Terminal", href: `${basePath}/app/terminal`, icon: CandlestickChart },
    { id: "markets", label: "Markets", href: `${basePath}/app/markets`, icon: BarChart3 },
    { id: "strategies", label: "Strategies", href: `${basePath}/app/strategies`, icon: Layers },
    { id: "backtester", label: "Backtester", href: `${basePath}/app/backtester`, icon: FlaskConical },
    { id: "firewall", label: "Firewall", href: `${basePath}/app/firewall`, icon: Shield },
    { id: "passports", label: "Passports", href: `${basePath}/app/passports`, icon: Award },
    { id: "settings", label: "Settings", href: `${basePath}/app/settings`, icon: Settings },
  ];

  const toggleStrategy = (id: string) => {
    setStrategies((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === "Active" ? "Paused" : "Active" } : s
      )
    );
  };

  return (
    <div
      style={{ ["--accent" as string]: "#1d6bff" }}
      className="min-h-screen bg-[#f1f4f9] dark:bg-[#09090b] text-[#0f172a] dark:text-[#f5f5f7] selection:bg-[#1d6bff] selection:text-white [&_*::selection]:bg-[#1d6bff] [&_*::selection]:text-white flex flex-col lg:flex-row"
    >
      {/* Sidebar */}
      <aside className="w-full lg:w-60 shrink-0 border-b lg:border-b-0 lg:border-r border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#cbd5e1] dark:border-[#222227]">
            <Link href={basePath} className="inline-flex items-center gap-2 font-bold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] text-white">
                <Activity className="h-4 w-4" />
              </span>
              <span className="text-[15px]">Temper</span>
            </Link>
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#cbd5e1] dark:border-[#222227] text-[#475569] dark:text-[#9898a0] cursor-pointer"
            />
          </div>

          <nav className="mt-4 space-y-1">
            {nav.map(({ id, label, href, icon: Icon }) => {
              const active = section === id || (id === "overview" && section === "");
              return (
                <Link
                  key={id}
                  href={href}
                  className={`flex h-10 items-center gap-3 rounded-lg px-3 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2563eb]/12 dark:bg-[#1d6bff]/18 text-[#1d4ed8] dark:text-[#5b9cf6]"
                      : "text-[#475569] dark:text-[#9898a0] hover:bg-[#edf1f8] dark:hover:bg-[#1a1a1f] hover:text-[#0f172a] dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-[#cbd5e1] dark:border-[#222227] pt-3 text-xs">
          <p className="font-semibold">@{TEMPER_ACCOUNT.traderHandle}</p>
          <p className="text-[11px] text-[#047857] dark:text-[#16c784]">
            {TEMPER_ACCOUNT.firewallStatus}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
        {(section === "overview" || section === "" || section === "terminal") && (
          <>
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold tracking-[-0.025em] capitalize">
                  {section === "terminal" ? "Execution Terminal" : "Trading Overview"}
                </h1>
                <p className="text-xs text-[#475569] dark:text-[#9898a0]">
                  Mock execution feed · Swap mock-data.ts with your live market API
                </p>
              </div>
              <Link
                href={`${basePath}/passport`}
                className="inline-flex items-center rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] px-4 py-2 text-xs font-semibold text-white"
              >
                View Public Passport
              </Link>
            </header>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Realized PnL", val: `+${TEMPER_ACCOUNT.realizedPnlUsd}`, positive: true },
                { label: "Win Rate", val: TEMPER_ACCOUNT.winRate },
                { label: "Sharpe Ratio", val: TEMPER_ACCOUNT.sharpeRatio },
                { label: "Max Drawdown", val: TEMPER_ACCOUNT.maxDrawdown },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-5"
                >
                  <p className="text-xs text-[#475569] dark:text-[#9898a0]">{kpi.label}</p>
                  <p
                    className={`mt-2 text-2xl font-bold tabular-nums ${
                      kpi.positive ? "text-[#047857] dark:text-[#16c784]" : ""
                    }`}
                  >
                    {kpi.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] overflow-hidden">
              <div className="border-b border-[#cbd5e1] dark:border-[#222227] px-5 py-4 flex items-center justify-between">
                <h2 className="text-sm font-bold">Tracked Markets</h2>
                <Link href={`${basePath}/app/markets`} className="text-xs font-semibold text-[#1d6bff]">
                  All markets →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#edf1f8] dark:bg-[#1a1a1f] text-[#475569] dark:text-[#9898a0]">
                    <tr>
                      <th className="px-5 py-3 font-medium">Pair</th>
                      <th className="px-5 py-3 font-medium">Price</th>
                      <th className="px-5 py-3 font-medium">24h</th>
                      <th className="px-5 py-3 font-medium text-right">Volume</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#cbd5e1] dark:divide-[#222227]">
                    {TEMPER_MARKETS.map((m) => (
                      <tr key={m.pair}>
                        <td className="px-5 py-3.5 font-semibold">{m.pair}</td>
                        <td className="px-5 py-3.5 tabular-nums">{m.price}</td>
                        <td
                          className={`px-5 py-3.5 font-semibold tabular-nums ${
                            m.positive
                              ? "text-[#047857] dark:text-[#16c784]"
                              : "text-[#dc2626] dark:text-[#f23645]"
                          }`}
                        >
                          {m.change24h}
                        </td>
                        <td className="px-5 py-3.5 text-right tabular-nums">{m.volume24h}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {section === "markets" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold">Markets</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TEMPER_MARKETS.map((m) => (
                <div
                  key={m.pair}
                  className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-base">{m.pair}</p>
                    <p className="text-xs text-[#475569] dark:text-[#9898a0]">
                      Vol {m.volume24h} · Liq {m.liquidity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-base tabular-nums">{m.price}</p>
                    <p
                      className={`text-xs font-semibold ${
                        m.positive
                          ? "text-[#047857] dark:text-[#16c784]"
                          : "text-[#dc2626] dark:text-[#f23645]"
                      }`}
                    >
                      {m.change24h}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(section === "strategies" || section === "backtester") && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold capitalize">{section}</h1>
            <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] divide-y divide-[#cbd5e1] dark:divide-[#222227]">
              {strategies.map((s) => (
                <div key={s.id} className="flex flex-wrap items-center justify-between gap-4 p-5 text-xs">
                  <div>
                    <p className="font-semibold text-sm">{s.name}</p>
                    <p className="text-[#475569] dark:text-[#9898a0]">
                      {s.pair} · Win {s.winRate} · Sharpe {s.sharpe}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[#047857] dark:text-[#16c784] tabular-nums">
                      {s.pnlUsd}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStrategy(s.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                        s.status === "Active"
                          ? "bg-[#047857]/12 dark:bg-[#16c784]/15 text-[#047857] dark:text-[#16c784]"
                          : "bg-[#edf1f8] dark:bg-[#1a1a1f] text-[#475569] dark:text-[#9898a0]"
                      }`}
                    >
                      {s.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "firewall" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold">Pre-Trade Risk Firewall</h1>
            <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] divide-y divide-[#cbd5e1] dark:divide-[#222227]">
              {TEMPER_FIREWALL_RULES.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-5 text-xs">
                  <div>
                    <p className="font-semibold text-sm">{r.rule}</p>
                    <p className="text-[#475569] dark:text-[#9898a0]">Limit: {r.limit}</p>
                  </div>
                  <span className="rounded-full bg-[#047857]/12 dark:bg-[#16c784]/15 px-3 py-1 text-[11px] font-semibold text-[#047857] dark:text-[#16c784]">
                    {r.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "passports" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold">Anchored Passports</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TEMPER_PASSPORTS.map((p) => (
                <Link
                  key={p.id}
                  href={`${basePath}/passport`}
                  className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-5 space-y-2 hover:border-[#1d6bff]"
                >
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#1d6bff]">{p.id}</span>
                    <span className="text-[#475569] dark:text-[#9898a0]">{p.anchoredAt}</span>
                  </div>
                  <p className="font-bold text-base">{p.strategy}</p>
                  <p className="text-xs text-[#475569] dark:text-[#9898a0]">
                    {p.trader} · Return {p.verifiedReturn} · Max DD {p.maxDrawdown}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {section === "settings" && (
          <div className="max-w-xl space-y-5">
            <h1 className="text-2xl font-bold">Settings</h1>
            <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-6 space-y-4 text-xs">
              <div className="flex justify-between border-b border-[#cbd5e1] dark:border-[#222227] pb-3">
                <span className="text-[#475569] dark:text-[#9898a0]">Trader Handle</span>
                <span className="font-semibold">@{TEMPER_ACCOUNT.traderHandle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569] dark:text-[#9898a0]">Risk Firewall</span>
                <span className="font-semibold text-[#047857] dark:text-[#16c784]">
                  {TEMPER_ACCOUNT.firewallStatus}
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
