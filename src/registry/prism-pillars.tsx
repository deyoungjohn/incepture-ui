"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface PrismPillarItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  bullets: string[];
  /** Collapsed pillar height in px (desktop staggered skyline) */
  collapsedHeight: number;
  /** Vibrant gradient for the collapsed vertical pillar front face (desktop) */
  pillarGradient: string;
  /** Vibrant horizontal gradient for the collapsed cuboid bar (mobile) */
  mobileBarGradient: string;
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
    id: "pillar-one",
    index: "01",
    title: "First Pillar Title",
    subtitle:
      "Short supporting summary explaining the primary focus and value of this category.",
    bullets: [
      "Primary feature or capability highlight for this track",
      "Secondary workflow detail or integration point",
      "Key outcome or measurable benefit for end users",
    ],
    collapsedHeight: 356,
    pillarGradient:
      "linear-gradient(180deg, #3b9eff 0%, #6b7cff 52%, #4a3aff 100%)",
    mobileBarGradient:
      "linear-gradient(90deg, #4a3aff 0%, #6b7cff 48%, #3b9eff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #1e88ff 0%, #5b3df5 46%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #1b4f9c 0%, #4b39b8 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #163d7a 0%, #241b7a 100%)",
    bulletColor: "#38a3ff",
  },
  {
    id: "pillar-two",
    index: "02",
    title: "Second Pillar Title",
    subtitle:
      "Concise overview describing how this area solves everyday problems for users.",
    bullets: [
      "Streamlined user flow with minimal setup friction",
      "Flexible configuration tailored to real-world use cases",
      "Consistent experience across desktop and mobile devices",
    ],
    collapsedHeight: 382,
    pillarGradient:
      "linear-gradient(180deg, #62c4ff 0%, #a8d8ff 48%, #f8bcd8 100%)",
    mobileBarGradient:
      "linear-gradient(90deg, #f8bcd8 0%, #a8d8ff 52%, #62c4ff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #62c4ff 0%, #f4a8cf 48%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #a65c87 0%, #3a77bd 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #2d6a9c 0%, #1c3a6e 100%)",
    bulletColor: "#78c8ff",
  },
  {
    id: "pillar-three",
    index: "03",
    title: "Third Pillar Title",
    subtitle:
      "Focused description highlighting the tooling, speed, or architecture behind this pillar.",
    bullets: [
      "Modular building blocks designed for rapid iteration",
      "Clean abstractions that reduce boilerplate code",
      "Built-in observability, testing, and deployment hooks",
    ],
    collapsedHeight: 422,
    pillarGradient:
      "linear-gradient(180deg, #66f2b4 0%, #2fd4d6 45%, #1e82ff 100%)",
    mobileBarGradient:
      "linear-gradient(90deg, #1e82ff 0%, #2fd4d6 55%, #66f2b4 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #66f2b4 0%, #1e82ff 50%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #1553a6 0%, #2aa376 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #2c9674 0%, #174f4c 100%)",
    bulletColor: "#54e8b4",
  },
  {
    id: "pillar-four",
    index: "04",
    title: "Fourth Pillar Title",
    subtitle:
      "Brief summary introducing the next-generation capabilities in this fourth category.",
    bullets: [
      "Automated workflows powered by structured pipelines",
      "Verifiable state and transparent audit trails",
      "Extensible foundation ready for future integrations",
    ],
    collapsedHeight: 374,
    pillarGradient:
      "linear-gradient(180deg, #c2c8ff 0%, #869bff 48%, #476cff 100%)",
    mobileBarGradient:
      "linear-gradient(90deg, #476cff 0%, #869bff 52%, #c2c8ff 100%)",
    expandedTopGradient:
      "linear-gradient(90deg, #ffbfa0 0%, #9b8cff 48%, #3c3c44 100%)",
    collapsedTopGradient:
      "linear-gradient(90deg, #5d469e 0%, #e096a8 100%)",
    collapsedSideGradient:
      "linear-gradient(180deg, #7478bd 0%, #394194 100%)",
    bulletColor: "#98a8ff",
  },
];

export function PrismPillars({
  heading = "Section Heading Goes Here",
  items = DEFAULT_ITEMS,
  defaultActiveIndex = 0,
}: PrismPillarsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);

  return (
    <section className="@container w-full bg-black text-white px-5 @2xl:px-8 py-14 @2xl:py-24 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl @2xl:text-3xl font-medium tracking-[-0.025em] text-white">
          {heading}
        </h2>

        {/* Desktop 3D Isometric Accordion Stage */}
        <div
          className="mt-14 hidden @3xl:flex items-end justify-center gap-5 pt-6 pr-4"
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
                    className={`absolute inset-0 flex flex-col justify-start p-7 @5xl:p-9 transition-all duration-400 ${
                      isActive
                        ? "opacity-100 translate-y-0 delay-150"
                        : "pointer-events-none opacity-0 translate-y-2"
                    }`}
                  >
                    <span className="font-mono text-sm text-neutral-400 tabular-nums">
                      {item.index}
                    </span>
                    <span className="mt-3 text-2xl @5xl:text-[1.65rem] font-semibold tracking-[-0.025em] text-white leading-snug">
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

        {/* Mobile 3D Cuboid Vertical Accordion */}
        <div className="mt-10 flex flex-col gap-6 pt-3 pr-3 @3xl:hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={item.id} className="relative">
                {/* 3D Isometric Top Bevel Face */}
                <span
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? item.expandedTopGradient
                      : item.collapsedTopGradient,
                  }}
                  className="pointer-events-none absolute -top-[10px] left-0 h-[10px] w-full origin-bottom -skew-x-45 transition-all duration-400"
                />

                {/* 3D Isometric Right Side Bevel Face */}
                <span
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, #1b1b22 0%, #2a2460 100%)"
                      : item.collapsedSideGradient,
                  }}
                  className="pointer-events-none absolute -right-[10px] top-0 h-full w-[10px] origin-left -skew-y-45 transition-all duration-400"
                />

                {/* 3D Cuboid Front Face */}
                <div
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, #212126 0%, #25252b 100%)"
                      : item.mobileBarGradient,
                  }}
                  className="relative w-full transition-all duration-400"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                      isActive ? "text-white" : "text-[#0a0a0d]"
                    }`}
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-sm tabular-nums ${
                          isActive ? "text-neutral-400" : "text-[#0a0a0d]/75 font-medium"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="text-[15px] font-semibold tracking-[-0.015em] truncate">
                        {item.title}
                      </span>
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isActive ? "rotate-180 text-neutral-300" : "rotate-0 text-[#0a0a0d]/80"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-5 pt-1 space-y-3.5">
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          {item.subtitle}
                        </p>
                        <ul className="space-y-2.5">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs text-neutral-200 leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: item.bulletColor }}
                                className="mt-1 h-2 w-2 shrink-0 rotate-45 rounded-[1px]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
