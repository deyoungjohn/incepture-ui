"use client";

import { useState } from "react";

export interface PrismPillarItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  bullets: string[];
  /** Collapsed pillar height in px (desktop staggered skyline) */
  collapsedHeight: number;
  /** Vibrant gradient for the collapsed front face */
  pillarGradient: string;
  /** Vibrant gradient for the 3D beveled top face when expanded */
  expandedTopGradient: string;
  /** Gradient for the 3D beveled top face when collapsed */
  collapsedTopGradient: string;
  /** Color for the 3D right side bevel when collapsed */
  collapsedSideGradient: string;
  /** Accent color for the diamond bullets */
  bulletColor: string;
}

export interface PrismPillarsProps {
  heading?: string;
  items?: PrismPillarItem[];
  defaultActiveIndex?: number;
}

const DEFAULT_ITEMS: PrismPillarItem[] = [
  {
    id: "finance",
    index: "01",
    title: "On-chain Finance and Trading",
    subtitle:
      "Built from real financial needs to deliver operational on-chain products.",
    bullets: [
      "On-chain lending, trading, and market-making tools",
      "Credit Assessment and On-Chain Credit Applications",
      "Transparent and verifiable financial interaction process",
    ],
    collapsedHeight: 356,
    pillarGradient:
      "linear-gradient(180deg, #3b9eff 0%, #6b7cff 52%, #4a3aff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #1e88ff 0%, #5b3df5 46%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #1b4f9c 0%, #4b39b8 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #163d7a 0%, #241b7a 100%)",
    bulletColor: "#38a3ff",
  },
  {
    id: "consumer",
    index: "02",
    title: "Consumer Products and Payments",
    subtitle:
      "Make blockchain invisible in seamless, everyday products.",
    bullets: [
      "Intuitive apps where users never worry about underlying chains",
      "Make payments as natural as sending a message",
      "Redesign how people spend, split payments, and subscribe",
    ],
    collapsedHeight: 382,
    pillarGradient:
      "linear-gradient(180deg, #62c4ff 0%, #a8d8ff 48%, #f8bcd8 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #62c4ff 0%, #f4a8cf 48%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #2758a8 0%, #5c4b8a 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #1c3a6e 0%, #4f3a66 100%)",
    bulletColor: "#78c8ff",
  },
  {
    id: "devtools",
    index: "03",
    title: "Developer Tools and Infrastructure",
    subtitle:
      "Great tools help the entire ecosystem move faster.",
    bullets: [
      "Build developer SDKs and workflows that make getting started effortless",
      "Power custom use cases with modular rollups and execution layers",
      "Make on-chain data easier to index, query, and observe",
    ],
    collapsedHeight: 422,
    pillarGradient:
      "linear-gradient(180deg, #66f2b4 0%, #2fd4d6 45%, #1e82ff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #66f2b4 0%, #1e82ff 50%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #286a9e 0%, #3a2d6b 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #1b4d5c 0%, #14367a 100%)",
    bulletColor: "#54e8b4",
  },
  {
    id: "ai-trust",
    index: "04",
    title: "AI and Trust Infrastructure",
    subtitle:
      "AI needs a verifiable foundation before we can truly rely on it.",
    bullets: [
      "Give every person and every AI agent a verifiable identity",
      "Own your data and decide how it is fed to AI pipelines",
      "Make AI-generated content verifiable with traceable provenance",
    ],
    collapsedHeight: 374,
    pillarGradient:
      "linear-gradient(180deg, #c2c8ff 0%, #869bff 48%, #476cff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #ffbfa0 0%, #9b8cff 48%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #e076c8 0%, #ffc994 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #5d469e 0%, #2a3494 100%)",
    bulletColor: "#98a8ff",
  },
];

export function PrismPillars({
  heading = "What Will You Build?",
  items = DEFAULT_ITEMS,
  defaultActiveIndex = 0,
}: PrismPillarsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);

  return (
    <section className="w-full bg-black text-white px-5 sm:px-8 py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white">
          {heading}
        </h2>

        {/* Desktop 3D Isometric Accordion Stage */}
        <div
          className="mt-14 hidden md:flex items-end justify-center gap-5 pt-6 pr-4"
          style={{ minHeight: "448px" }}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const heightPx = isActive ? 404 : item.collapsedHeight;

            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                style={{
                  height: `${heightPx}px`,
                  flex: isActive ? "1 1 0%" : "0 0 88px",
                }}
                className="group relative text-left outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-[flex-basis,flex-grow,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                {/* 3D Isometric Top Bevel Face */}
                <span
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? item.expandedTopGradient
                      : item.collapsedTopGradient,
                  }}
                  className="pointer-events-none absolute -top-[14px] left-0 h-[14px] w-full origin-bottom -skew-x-45 transition-all duration-500"
                />

                {/* 3D Isometric Right Side Bevel Face */}
                <span
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, #1b1b22 0%, #2a2460 100%)"
                      : item.collapsedSideGradient,
                  }}
                  className="pointer-events-none absolute -right-[14px] top-0 h-full w-[14px] origin-left -skew-y-45 transition-all duration-500"
                />

                {/* Front Face */}
                <span
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, #212126 0%, #25252b 100%)"
                      : item.pillarGradient,
                  }}
                  className="relative flex h-full w-full flex-col overflow-hidden transition-all duration-500"
                >
                  {/* Expanded Content */}
                  <span
                    className={`absolute inset-0 flex flex-col justify-start p-7 sm:p-9 transition-all duration-400 ${
                      isActive
                        ? "opacity-100 translate-y-0 delay-150"
                        : "pointer-events-none opacity-0 translate-y-2"
                    }`}
                  >
                    <span className="font-mono text-sm text-neutral-400 tabular-nums">
                      {item.index}
                    </span>
                    <span className="mt-3 text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.025em] text-white leading-snug">
                      {item.title}
                    </span>
                    <span className="mt-3 max-w-md text-sm text-neutral-400 leading-relaxed">
                      {item.subtitle}
                    </span>

                    <ul className="mt-6 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-neutral-200 leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: item.bulletColor }}
                            className="mt-1.5 h-2 w-2 shrink-0 rotate-45 rounded-[1px]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </span>

                  {/* Collapsed Vertical Pillar Label */}
                  <span
                    className={`flex h-full w-full flex-col justify-between px-4 py-5 text-[#0a0a0d] transition-opacity duration-300 ${
                      isActive ? "pointer-events-none opacity-0" : "opacity-100"
                    }`}
                  >
                    <span className="font-mono text-lg font-medium tracking-tight tabular-nums">
                      {item.index}
                    </span>
                    <span className="self-start text-[15px] font-medium tracking-[-0.015em] whitespace-nowrap [writing-mode:vertical-rl] rotate-180 group-hover:translate-y-[-3px] transition-transform duration-300">
                      {item.title}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Vertical Accordion Fallback */}
        <div className="mt-10 flex flex-col gap-3 md:hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                className="w-full overflow-hidden rounded-lg border border-white/10 text-left transition"
              >
                <div
                  style={{
                    background: isActive
                      ? item.expandedTopGradient
                      : item.pillarGradient,
                  }}
                  className="h-1.5 w-full"
                />
                <div className="bg-[#16161a] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-neutral-400">
                      {item.index}
                    </span>
                    <span className="flex-1 text-base font-semibold text-white">
                      {item.title}
                    </span>
                  </div>
                  {isActive && (
                    <div className="mt-3 space-y-3 border-t border-white/10 pt-3">
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        {item.subtitle}
                      </p>
                      <ul className="space-y-2">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-neutral-200"
                          >
                            <span
                              style={{ backgroundColor: item.bulletColor }}
                              className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
