"use client";

import { ArrowUpRight, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./openrail-globe/globe-chip.css";

interface Scene {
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

function OpenrailGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const [THREE, world] = await Promise.all([
        import("three/webgpu"),
        import("./openrail-globe/world.js"),
      ]);
      if (cancelled || canvas.current === null) return;
      const s = (await world.mount(canvas.current, {
        THREE,
        iconBase: "/icons/",
        colors: globeColors,
        onRequest({ x, y }: { x: number; y: number }) {
          const chip = document.createElement("div");
          chip.className = "globe-chip";
          chip.innerHTML = "<i></i>payment <b>settled</b>";
          chip.style.left = `${x}px`;
          chip.style.top = `${y}px`;
          box.current?.append(chip);
          setTimeout(() => chip.remove(), 2500);
        },
      })) as Scene;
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

  useEffect(() => {
    if (!ready) return;
    const paint = () => scene.current?.setColors(globeColors());
    paint();
    const watch = new MutationObserver(paint);
    watch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class", "style"],
    });
    return () => watch.disconnect();
  }, [ready]);

  return (
    <div ref={box} className="relative aspect-square w-full">
      {ready ? null : (
        <svg
          viewBox="0 0 400 400"
          aria-hidden
          fill="none"
          stroke="currentColor"
          className="absolute inset-[8%] text-slate-300 dark:text-white/15"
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

export interface OpenrailGlobeHeroProps {
  badgeTag?: string;
  badgeText?: string;
  headlineTop?: string;
  headlineAccent?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function OpenrailGlobeHero({
  badgeTag = "Built on NEAR",
  badgeText = "Stablecoin payments for businesses",
  headlineTop = "Get Paid In Stablecoins.",
  headlineAccent = "From Any Chain.",
  description = "Invoices and checkout for businesses. Clients pay from eight chains; you receive USDC where you choose, and every payment is proven on NEAR.",
  primaryCtaLabel = "Start for free",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "See the live demo",
  secondaryCtaHref = "#demo",
}: OpenrailGlobeHeroProps) {
  return (
    <section className="@container relative isolate overflow-hidden bg-white dark:bg-black text-slate-900 dark:text-white">
      {/* A faint grid behind the hero (no colour wash). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:linear-gradient(rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.08)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:56px_56px] opacity-60 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]"
      />
      <div className="mx-auto max-w-[1240px] px-4 py-10 @2xl:px-6 @2xl:py-14">
        <div className="grid items-center gap-8 @4xl:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#121216] p-1 pr-3 text-[13px] font-medium">
              <span className="rounded-full bg-[#3f46fe] px-2.5 py-1 text-white">
                {badgeTag}
              </span>
              <span className="text-[#3f46fe] dark:text-[#8b90ff]">{badgeText}</span>
            </p>

            <h1 className="mt-6 text-[clamp(36px,4.6vw,64px)] leading-[1.02] font-bold tracking-[-0.03em] text-slate-900 dark:text-white">
              {headlineTop}{" "}
              <span className="block text-[#3f46fe]">{headlineAccent}</span>
            </h1>

            <p className="mt-6 max-w-[52ch] text-[16px] @2xl:text-[18px] leading-7 font-normal text-slate-600 dark:text-neutral-400">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={primaryCtaHref}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#3f46fe] py-2 pr-2 pl-6 text-[15px] font-medium text-white transition hover:bg-[#2e35e0]"
              >
                {primaryCtaLabel}
                <span className="grid size-10 place-items-center rounded-full bg-white text-[#3f46fe] transition-transform group-hover:rotate-45">
                  <ArrowUpRight aria-hidden size={18} />
                </span>
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex h-14 items-center gap-2 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#121216] px-6 text-[15px] font-medium text-slate-900 dark:text-white transition hover:bg-slate-100 dark:hover:bg-[#1c1c22]"
              >
                <LayoutDashboard aria-hidden size={18} className="text-[#3f46fe]" />{" "}
                {secondaryCtaLabel}
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[620px] @4xl:-mr-8">
            <OpenrailGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
