"use client";

import "./tokens.css";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Lock,
  Menu,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const PARTNER_LOGOS = [
  "Kestrel",
  "Northwind",
  "Halcyon",
  "Meridian",
  "Cairn",
  "Verve",
  "Solstice",
];

const DECISION_STREAM = [
  { event: "SUBSCRIBED TO SMS", action: "WELCOME SEQUENCE" },
  { event: "PAYMENT FAILED", action: "RETRY PROMPT" },
  { event: "CHECKOUT STARTED", action: "CART NUDGE" },
  { event: "TIER UPGRADE VIEW", action: "PLAN COMPARISON" },
  { event: "TRIAL DAY 11", action: "USAGE SUMMARY" },
  { event: "DORMANT 14 DAYS", action: "WIN BACK EMAIL" },
  { event: "REFERRAL CLICKED", action: "REWARD UNLOCK" },
  { event: "SEAT LIMIT HIT", action: "EXPANSION OFFER" },
  { event: "RENEWAL WINDOW", action: "ANNUAL INCENTIVE" },
  { event: "ONBOARDING STEP 2", action: "GUIDED WALKTHROUGH" },
  { event: "NEW DEVICE LOGIN", action: "MOBILE APP PUSH" },
  { event: "SUPPORT RESOLVED", action: "NPS MICRO-SURVEY" },
];

const STORIES = [
  {
    name: "Kestrel Commerce",
    metric: "20M+",
    unit: "Monthly personalized moments",
    body: "Replaced brittle rule trees with adaptive decisioning across email, push, and in-app placements without adding engineering headcount.",
  },
  {
    name: "Halcyon Media",
    metric: "115M",
    unit: "Profiles orchestrated daily",
    body: "Unified fragmented lifecycle triggers into one real-time loop that continuously learns which message drives retention.",
  },
  {
    name: "Meridian Pay",
    metric: "$2B+",
    unit: "Incremental annualized volume",
    body: "Reduced campaign launch cycles from weeks to minutes while maintaining full auditability and privacy guarantees.",
  },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-medium tracking-[-0.03em] text-[17px]">
      <span
        className={`grid h-6 w-6 place-items-center rounded-[6px] ${
          light ? "bg-white text-[#2246ff]" : "bg-[#2246ff] text-white"
        }`}
      >
        <Zap className="h-3.5 w-3.5 fill-current" />
      </span>
      <span className={light ? "text-white" : "text-[var(--ss-ink)]"}>signal</span>
    </span>
  );
}

function StagePill({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${
        dark
          ? "bg-[#2246ff] text-white"
          : "border border-[var(--ss-line-strong)] bg-[var(--ss-surface)] text-[var(--ss-ink)]"
      }`}
    >
      <Zap className="h-2.5 w-2.5 fill-current" />
      {label}
    </span>
  );
}

export function SignalStudioLanding() {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [approvalState, setApprovalState] = useState<"pending" | "approved" | "changes">("pending");
  const [promptInput, setPromptInput] = useState("Re-engage users who stalled after onboarding step 2");

  return (
    <div className="ss-root">
      {/* 1. Top Announcement Bar */}
      {bannerOpen && (
        <div className="relative flex min-h-9 items-center justify-center bg-[#2246ff] px-10 py-1.5 text-center text-xs font-medium text-white">
          <a href="#workflow" className="inline-flex items-center gap-1.5 hover:underline">
            <span>Introducing Autonomous Decisioning 2.0 — faster setup, full transparency</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setBannerOpen(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 2. Primary Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--ss-line)] bg-[var(--ss-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="shrink-0">
            <BrandMark />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[var(--ss-muted)]">
            <a href="#platform" className="inline-flex items-center gap-1 hover:text-[var(--ss-ink)] transition">
              Platform <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </a>
            <a href="#workflow" className="hover:text-[var(--ss-ink)] transition">Workflow</a>
            <a href="#stories" className="hover:text-[var(--ss-ink)] transition">Stories</a>
            <a href="#enterprise" className="hover:text-[var(--ss-ink)] transition">Enterprise</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href="#cta"
              className="hidden sm:inline-flex h-9 items-center rounded-[7px] bg-[#2246ff] px-4 text-xs font-medium text-white transition hover:bg-[#1938d6]"
            >
              Request a Demo
            </a>
            <span className="hidden lg:inline-flex h-9 items-center rounded-[7px] border border-[var(--ss-line-strong)] px-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ss-muted)]">
              EN
            </span>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-[7px] border border-[var(--ss-line-strong)] text-[#2246ff] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--ss-line)] bg-[var(--ss-canvas)] px-5 py-4 space-y-3">
            <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-[var(--ss-ink)]">Platform</a>
            <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-[var(--ss-ink)]">Workflow</a>
            <a href="#stories" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-[var(--ss-ink)]">Stories</a>
            <a href="#enterprise" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-[var(--ss-ink)]">Enterprise</a>
            <a href="#cta" onClick={() => setMobileMenuOpen(false)} className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-[7px] bg-[#2246ff] text-xs font-medium text-white">
              Request a Demo
            </a>
          </div>
        )}
      </header>

      {/* 3. Hero Section (Interactive 4-Stage Circuit Flow + Editorial H1) */}
      <section className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24">
        {/* Horizontal 4-Stage Circuit Pipeline */}
        <div className="relative overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative min-w-[780px] grid grid-cols-4 gap-5 items-start pt-6">
            {/* 1px electric cobalt circuit line connecting stages */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18px] left-6 right-6 h-px bg-[#2246ff]/70"
            />

            {/* Stage 1: Prompt Card */}
            <div className="relative space-y-4">
              <StagePill label="Ask Prompt" dark />
              <div className="rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-4 shadow-[var(--ss-shadow-float)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
                  Objective
                </p>
                <div className="mt-2 flex items-end gap-2">
                  <textarea
                    rows={2}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    aria-label="Campaign objective prompt"
                    className="min-w-0 flex-1 resize-none bg-transparent text-xs leading-relaxed text-[var(--ss-ink)] outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Run prompt"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-[6px] bg-[#2246ff] text-white hover:bg-[#1938d6] cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Stage 2: Workflow Checklist */}
            <div className="relative space-y-4">
              <StagePill label="Workflow" />
              <div className="rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-4 shadow-[var(--ss-shadow-float)] space-y-2.5 text-xs">
                {[
                  { label: "Audit drop-off cohort", done: true },
                  { label: "Generate copy variants", done: true },
                  { label: "Verify holdout split", done: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                        item.done
                          ? "bg-[#2246ff] text-white"
                          : "border border-[var(--ss-line-strong)]"
                      }`}
                    >
                      {item.done && <Check className="h-2.5 w-2.5" />}
                    </span>
                    <span className={item.done ? "text-[var(--ss-ink)]" : "text-[var(--ss-muted)]"}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 3: Decisioning Rules */}
            <div className="relative space-y-4">
              <StagePill label="Decisioning" />
              <div className="rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-3.5 shadow-[var(--ss-shadow-float)] space-y-1.5 font-mono text-[10px]">
                <div className="rounded-md px-2.5 py-1.5 text-[var(--ss-muted)] opacity-55">
                  if sessions == 1 &amp;&amp; age &gt; 48h
                </div>
                <div className="rounded-md px-2.5 py-1.5 text-[var(--ss-muted)] opacity-75">
                  rank channel by predicted lift
                </div>
                <div className="rounded-md border border-[#2246ff]/40 bg-[var(--ss-cobalt-soft)] px-2.5 py-1.5 font-medium text-[#2246ff] dark:text-[#7c95ff]">
                  active: push + concise email
                </div>
              </div>
            </div>

            {/* Stage 4: Personalized Variant Preview */}
            <div className="relative space-y-4">
              <StagePill label="Personalized Variant" />
              <div className="overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#181a24] via-[#1c2340] to-[#0f1117] p-4 text-white shadow-[var(--ss-shadow-float)]">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-blue-200">
                  <Sparkles className="h-2.5 w-2.5" /> Live Variant B
                </span>
                <p className="mt-3 text-sm font-medium leading-snug">
                  Pick up right where you left off.
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/70">
                  Your draft workflow is saved and ready to deploy in one click.
                </p>
                <span className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#18181b]">
                  Resume setup
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Hero Copy */}
        <div className="mt-10 max-w-4xl">
          <h1 className="text-[36px] sm:text-[58px] lg:text-[68px] font-medium leading-[1.03] tracking-[-0.035em] text-[var(--ss-ink)]">
            Every customer moment,
            <br />
            decided in real time.
          </h1>
          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ss-muted)]">
            Replace static rule trees with an intelligent orchestration layer that analyzes
            behavior, proposes campaigns, and adapts every message 1:1.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a
              href="#cta"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[7px] bg-[#2246ff] px-6 text-sm font-medium text-white transition hover:bg-[#1938d6]"
            >
              Request a Demo
            </a>
            <a
              href="#workflow"
              className="inline-flex h-11 items-center justify-center gap-1.5 text-sm font-medium text-[var(--ss-ink)] hover:text-[#2246ff] transition"
            >
              See how it works <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Logo Bar */}
      <section className="border-y border-[var(--ss-line)] bg-[var(--ss-canvas)] py-7">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
            Leading teams build with
          </p>
          <div className="flex flex-1 items-center justify-between gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PARTNER_LOGOS.map((name) => (
              <span
                key={name}
                className="shrink-0 text-sm font-semibold tracking-[-0.02em] text-[var(--ss-muted)] opacity-80"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dark Contrast Band — Problem vs Solution */}
      <section className="bg-[var(--ss-dark-band)] py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="grid gap-6 md:grid-cols-12 items-end">
            <h2 className="md:col-span-7 text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.03em]">
              <span className="text-[#8e9299]">
                Static campaigns break
                <br />
                as your audience grows.
              </span>
              <br />
              <span>Continuous decisioning scales.</span>
            </h2>
            <div className="md:col-span-5 space-y-3 text-sm leading-relaxed text-[#a6aab2]">
              <p>
                Traditional journey builders multiply into hundreds of brittle branches that
                conflict, fatigue users, and drift out of sync with live product state.
              </p>
              <p>
                Consolidate every trigger into clean, goal-driven tracks that optimize frequency,
                channel, and timing automatically.
              </p>
            </div>
          </div>

          {/* Messy State Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <p className="text-sm font-medium">
              Your workflows are a <span className="text-[#ff5a36]">mess</span>
            </p>
            <div className="mt-6 grid grid-cols-3 sm:grid-cols-6 gap-4 items-center py-4">
              {["Split A", "Failed ×", "Overlap", "Timeout ×", "Retry", "Dropped ×"].map((n, i) => {
                const failed = n.includes("×");
                return (
                  <div
                    key={n}
                    className={`rounded-xl border px-3 py-3 text-center font-mono text-[10px] ${
                      failed
                        ? "border-[#ff5a36]/50 bg-[#ff5a36]/12 text-[#ff7d63]"
                        : "border-white/10 bg-white/[0.04] text-white/60"
                    } ${i % 2 === 1 ? "translate-y-2" : "-translate-y-1"}`}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clean State Electric Cobalt Card */}
          <div className="rounded-2xl bg-[#2246ff] p-6 sm:p-8 text-white">
            <p className="text-sm font-medium text-blue-100">
              Clean them up with <strong className="font-semibold text-white">Signal</strong>
            </p>
            <div className="mt-6 space-y-4">
              {[
                ["New Signup", "Enrich Profile", "First Value Nudge", "Activated"],
                ["Trial User", "Usage Scoring", "Upgrade Prompt", "Converted"],
                ["Power User", "Churn Monitor", "Renewal Offer", "Retained"],
              ].map((track) => (
                <div
                  key={track[0]}
                  className="grid grid-cols-2 sm:grid-cols-4 items-center gap-3 rounded-xl bg-white/10 p-3"
                >
                  {track.map((step, i) => (
                    <div
                      key={step}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                        i === 3 ? "bg-white text-[#18181b]" : "bg-white/15 text-white"
                      }`}
                    >
                      <span className="truncate">{step}</span>
                      {i === 3 && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22c55e]" />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Light/Dark Adaptive Band — Stack Architecture + Two Stacked Tier Cards */}
      <section id="platform" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 space-y-6">
        <div className="rounded-2xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-6 sm:p-10 shadow-sm">
          <div className="grid gap-6 md:grid-cols-12 items-start">
            <h2 className="md:col-span-6 text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ss-ink)]">
              One platform,
              <br />
              built in three layers.
            </h2>
            <p className="md:col-span-6 text-sm leading-relaxed text-[var(--ss-muted)]">
              Connect your existing data warehouse, let the decisioning core select the highest-lift
              action per person, and deliver through every channel you already use.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-12 items-center">
            {/* Isometric 3-layer stack */}
            <div className="md:col-span-6 flex flex-col items-center gap-3 py-4">
              <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#1e1f20] px-5 py-4 text-white shadow-lg flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/70">
                  Layer 03 · Channels
                </span>
                <div className="flex gap-1.5">
                  {["bg-amber-400", "bg-sky-400", "bg-emerald-400", "bg-rose-400"].map((c) => (
                    <span key={c} className={`h-4 w-4 rounded-[4px] ${c}`} />
                  ))}
                </div>
              </div>
              <div className="w-full max-w-md rounded-xl bg-[#2246ff] px-5 py-5 text-white shadow-lg flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-100">
                  Layer 02 · Decision Engine
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium">
                  Real-time
                </span>
              </div>
              <div className="w-full max-w-lg rounded-xl border border-[var(--ss-line-strong)] bg-[var(--ss-surface-soft)] px-5 py-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
                  Layer 01 · Warehouse Sync
                </span>
                <span className="text-[11px] font-medium text-[var(--ss-ink)]">Zero-copy events</span>
              </div>
            </div>

            <div className="md:col-span-6 space-y-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
                One Platform, Three Layers
              </p>
              {[
                {
                  dot: "bg-[var(--ss-ink)]",
                  title: "Unified Experience Layer",
                  desc: "Compose emails, in-app cards, and push variants directly with live preview.",
                },
                {
                  dot: "bg-[#2246ff]",
                  title: "Autonomous Decisioning Core",
                  desc: "Ranks treatment, channel, and timing dynamically against your target KPI.",
                },
                {
                  dot: "bg-[var(--ss-muted)]",
                  title: "Open Data Foundation",
                  desc: "Streams straight from your existing event tables with full governance.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px] ${item.dot}`} />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--ss-ink)]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ss-muted)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stacked Card A: Charcoal */}
        <div className="rounded-2xl bg-[#1e1f20] p-7 sm:p-10 text-white grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em]">Core Studio</h3>
            <p className="text-xs leading-relaxed text-[#a6aab2]">
              Orchestrate high-converting lifecycle journeys across every channel with guardrails
              and clear attribution.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8e9299]">
              Usage-Based Pricing
            </p>
            <a
              href="#cta"
              className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-[7px] bg-white px-5 text-xs font-semibold text-[#18181b] hover:bg-neutral-100"
            >
              Request a Demo
            </a>
          </div>
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8e9299]">
              Capabilities
            </p>
            {["Adaptive send-time optimization", "Real-time cohort scoring", "Multi-channel holdouts"].map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-white/90">
                <PlusCircle className="h-3.5 w-3.5 shrink-0 text-[#8e9299]" />
                {c}
              </div>
            ))}
          </div>
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8e9299]">
              Included
            </p>
            {["SOC 2 Type II controls", "Warehouse native sync", "Dedicated solutions lead"].map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#22c55e]" />
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Stacked Card B: Electric Cobalt */}
        <div className="rounded-2xl bg-[#2246ff] p-7 sm:p-10 text-white grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em]">Enterprise Grid</h3>
            <p className="text-xs leading-relaxed text-blue-100">
              Full multi-region governance, custom model guardrails, and human-in-the-loop approval
              workflows at global scale.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-200">
              Custom Annual Plan
            </p>
            <a
              href="#cta"
              className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-[7px] bg-white px-5 text-xs font-semibold text-[#18181b] hover:bg-blue-50"
            >
              Request a Demo
            </a>
          </div>
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-200">
              Capabilities
            </p>
            {["Team approval queues", "Custom objective functions", "Dedicated EU/US residency"].map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-white">
                <PlusCircle className="h-3.5 w-3.5 shrink-0 text-blue-200" />
                {c}
              </div>
            ))}
          </div>
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-200">
              Included
            </p>
            {["SSO & SAML enforcement", "99.99% uptime SLA", "Private VPC deployment"].map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-white">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9ffada]" />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Vertical Circuit Workflow (5 Alternating Stages on Desktop, Centered Spine on Mobile) */}
      <section id="workflow" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--ss-ink)]">
              Become a 10x lifecycle team.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--ss-muted)]">
              Follow a single continuous loop from insight discovery through human approval and live
              1:1 delivery.
            </p>
          </div>
          <a
            href="#cta"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-[7px] bg-[#2246ff] px-5 text-xs font-medium text-white transition hover:bg-[#1938d6]"
          >
            Request a Demo
          </a>
        </div>

        <div className="relative mt-14 space-y-12">
          {/* Vertical cobalt spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#2246ff]/35"
          />

          {/* Stage 1: Funnel Drop-Off */}
          <div className="relative space-y-4">
            <div className="flex justify-center">
              <StagePill label="01 · Analyzing Historical Behavior" dark />
            </div>
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div className="rounded-2xl border border-white/10 bg-[#1e1f20] p-6 text-white shadow-[var(--ss-shadow-float)] space-y-4">
                <p className="text-xs font-medium text-white/90">Conversion Funnel Diagnosis</p>
                <div className="space-y-3 font-mono text-[10px]">
                  {[
                    { label: "Visited pricing", pct: "100%", w: "100%", color: "bg-[#2246ff]" },
                    { label: "Started trial", pct: "68%", w: "68%", color: "bg-[#2246ff]" },
                    { label: "Step 2 drop-off", pct: "33%", w: "33%", color: "bg-[#ff5a36]" },
                  ].map((b) => (
                    <div key={b.label} className="space-y-1">
                      <div className="flex justify-between text-white/70">
                        <span>{b.label}</span>
                        <span>{b.pct}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className={`h-full rounded-full ${b.color}`} style={{ width: b.w }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-[#ff5a36]/50 bg-[#ff5a36]/10 px-3 py-2 text-[11px] text-[#ffb3a3]">
                  Recommended: Trigger concise checklist prompt 4h after drop-off.
                </div>
              </div>
              <div className="md:pl-8 space-y-2">
                <h3 className="text-xl font-medium text-[var(--ss-ink)]">Spot weak moments automatically</h3>
                <p className="text-sm leading-relaxed text-[var(--ss-muted)]">
                  Surface the exact step where cohorts stall and receive ranked interventions ready
                  to activate.
                </p>
              </div>
            </div>
          </div>

          {/* Stage 2: Interactive Team Chat Approval */}
          <div className="relative space-y-4">
            <div className="flex justify-center">
              <StagePill label="02 · Identifying Needed Approvals" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div className="order-2 md:order-1 md:pr-8 space-y-2 md:text-right">
                <h3 className="text-xl font-medium text-[var(--ss-ink)]">Human-in-the-loop sign-off</h3>
                <p className="text-sm leading-relaxed text-[var(--ss-muted)]">
                  Keep brand and compliance teams in control with inline diffs and one-click
                  approvals right inside your workflow.
                </p>
              </div>
              <div className="order-1 md:order-2 rounded-2xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-6 shadow-[var(--ss-shadow-float)] space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--ss-line)] pb-3">
                  <span className="font-mono text-xs font-medium text-[var(--ss-ink)]">#growth-approvals</span>
                  <span className="rounded-full bg-[var(--ss-cobalt-soft)] px-2 py-0.5 font-mono text-[10px] text-[#2246ff] dark:text-[#8ea5ff]">
                    Pending review
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ss-muted)]">
                  Proposed variant <strong className="text-[var(--ss-ink)]">“Resume setup”</strong> projects{" "}
                  <strong className="text-[var(--ss-ink)]">+14.2% activation lift</strong> with zero
                  increase in unsubscribe rate.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setApprovalState("approved")}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-[6px] px-3.5 text-xs font-medium transition cursor-pointer ${
                      approvalState === "approved"
                        ? "bg-[#22c55e] text-white"
                        : "bg-[#2e7d4f] text-white hover:opacity-90"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {approvalState === "approved" ? "Approved" : "Approve"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalState("changes")}
                    className="inline-flex h-8 items-center rounded-[6px] border border-[var(--ss-line-strong)] bg-[var(--ss-surface-soft)] px-3.5 text-xs font-medium text-[var(--ss-ink)] hover:opacity-90 cursor-pointer"
                  >
                    {approvalState === "changes" ? "Changes requested" : "Request changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 3: 1:1 Personalization Cards */}
          <div className="relative space-y-4">
            <div className="flex justify-center">
              <StagePill label="03 · Personalizing 1:1 Experiences" dark />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { name: "Elena R.", meta: "TRIAL · DAY 4", copy: "Ready to finish your first rule?", status: "CONVERTED", ok: true },
                { name: "Marcus T.", meta: "PRO · ACTIVE", copy: "Weekly digest: 3 wins unlocked.", status: "CONVERTED", ok: true },
                { name: "Sora K.", meta: "FREE · NEW", copy: "Quick 2-min template walkthrough.", status: "PENDING", ok: false },
              ].map((p) => (
                <div
                  key={p.name}
                  className="rounded-2xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-5 shadow-[var(--ss-shadow-float)] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--ss-ink)]">{p.name}</span>
                    <span className="font-mono text-[9px] text-[var(--ss-muted)]">{p.meta}</span>
                  </div>
                  <p className="rounded-lg bg-[var(--ss-surface-soft)] p-3 text-xs text-[var(--ss-ink)]">
                    “{p.copy}”
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider ${
                      p.ok ? "text-[#22c55e]" : "text-[var(--ss-muted)]"
                    }`}
                  >
                    {p.ok && <CheckCircle2 className="h-3 w-3" />}
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dark Decisioning Ticker Stream Band */}
      <section className="relative overflow-hidden bg-[var(--ss-stream-band)] py-20 sm:py-28 text-white">
        <div className="ss-stream-mask relative mx-auto h-[380px] max-w-5xl overflow-hidden px-5 sm:px-8">
          <div className="ss-stream-track space-y-3">
            {[...DECISION_STREAM, ...DECISION_STREAM].map((row, idx) => (
              <div key={`${row.event}-${idx}`} className="flex items-center gap-4">
                <span className="shrink-0 font-mono text-[10px] sm:text-xs tracking-[0.08em] text-white/45">
                  {row.event}
                </span>
                <span className="h-px flex-1 bg-white/10" />
                <span className="shrink-0 rounded-full border border-[#2246ff]/35 bg-[#2246ff]/15 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-[#9fb2ff]">
                  + {row.action}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Centered radial royal-blue glow with dark backing mask so ticker labels never collide */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          <div className="h-[220px] w-[min(780px,92vw)] rounded-full bg-[var(--ss-stream-band)]/90 blur-[44px] absolute" />
          <div className="rounded-full bg-[#2246ff]/40 blur-[90px] w-[420px] h-[180px] absolute" />
          <h2 className="relative max-w-xl text-center text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.03em] text-white">
            automated decisions served
          </h2>
        </div>
      </section>

      {/* 9. Customer Stories Metric Proof Cards (Horizontal snap-scroll on mobile) */}
      <section id="stories" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
          Customer Stories
        </p>
        <h2 className="mt-2 max-w-xl text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[var(--ss-ink)]">
          Measurable lift at global scale.
        </h2>

        <div className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STORIES.map((s) => (
            <div
              key={s.name}
              className="w-[85%] shrink-0 snap-start md:w-auto rounded-2xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-6 flex flex-col justify-between gap-7 shadow-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                <span className="sm:col-span-4 text-sm font-semibold text-[var(--ss-ink)]">
                  {s.name}
                </span>
                <p className="sm:col-span-8 text-xs leading-relaxed text-[var(--ss-muted)]">
                  {s.body}
                </p>
              </div>
              <div>
                <p className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ss-ink)]">
                  {s.metric}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ss-muted)]">
                  {s.unit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Dark Band — Enterprise Trust & Compliance */}
      <section id="enterprise" className="bg-[var(--ss-dark-band)] py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
          <div className="grid gap-6 md:grid-cols-12 items-end">
            <h2 className="md:col-span-6 text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.03em]">
              <span className="text-[#8e9299]">Built for enterprise.</span>
              <br />
              <span>Trusted globally.</span>
            </h2>
            <p className="md:col-span-6 text-sm leading-relaxed text-[#a6aab2]">
              Designed from day one for regulated teams requiring strict data residency, verifiable
              audit logs, and zero-retention inference.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "SOC 2 Type II Certified",
                desc: "Continuous third-party auditing across security, availability, and confidentiality controls.",
              },
              {
                icon: Lock,
                title: "Private By Design",
                desc: "Your event streams remain isolated per tenant with customer-managed encryption keys.",
              },
              {
                icon: Globe2,
                title: "GDPR Compliant",
                desc: "Full regional residency across EU and US clusters with automated consent enforcement.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="border-l border-[#2246ff] pl-6 space-y-4">
                <Icon className="h-9 w-9 text-white" strokeWidth={1.3} />
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="text-xs leading-relaxed text-[#a6aab2]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Unified Electric Cobalt Bottom CTA + Oversized Wordmark Footer */}
      <footer id="cta" className="ss-dot-grid bg-[#2246ff] text-white">
        <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 sm:pt-28">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.04] tracking-[-0.03em]">
              Turn every customer
              <br />
              interaction into impact.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#platform"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[7px] bg-white px-6 text-sm font-medium text-[#18181b] hover:bg-blue-50"
              >
                Request a Demo
              </a>
              <a
                href="#workflow"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[7px] bg-[#18181b] px-6 text-sm font-medium text-white hover:bg-black"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Monumental Wordmark */}
          <div
            aria-hidden="true"
            className="mt-16 sm:mt-24 w-full text-center select-none font-medium leading-[0.8] tracking-[-0.06em] text-[#f4f3eb] text-[clamp(88px,26vw,340px)]"
          >
            signal
          </div>

          <div className="mt-12 flex flex-col-reverse md:flex-row md:items-end justify-between gap-10 border-t border-white/20 pt-8">
            <div className="space-y-2 font-mono text-[10px] uppercase tracking-[0.08em] text-blue-100">
              <p>© 2026 Signal Studio. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white">Terms</a>
                <a href="#" className="hover:text-white">Privacy</a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 sm:gap-14 text-xs">
              {[
                { h: "Company", links: ["About", "Stories", "Security"] },
                { h: "Product", links: ["Core Studio", "Enterprise Grid", "Workflow"] },
                { h: "Resources", links: ["Docs", "API", "Status"] },
              ].map((col) => (
                <div key={col.h} className="space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-200">
                    {col.h}
                  </p>
                  {col.links.map((l) => (
                    <a key={l} href="#" className="block text-white/90 hover:text-white">
                      {l}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Keep icon import used cleanly
export { UserCheck };
