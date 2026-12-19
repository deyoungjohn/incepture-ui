"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface CarouselSlide {
  index: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  accent: string;
}

export interface SpotlightCarouselProps {
  heading?: string;
  slides?: CarouselSlide[];
}

const DEFAULT_SLIDES: CarouselSlide[] = [
  {
    index: "01",
    tag: "Workflow",
    title: "Instant zero-config previews",
    description:
      "Every pull request builds an isolated live environment with edge caching, preview comments, and instant rollback.",
    metric: "1.8s",
    metricLabel: "Median cold deploy",
    accent: "#ef8a5b",
  },
  {
    index: "02",
    tag: "Observability",
    title: "Real-time trace inspection",
    description:
      "Pinpoint slow database queries, streaming bottlenecks, and edge cache misses in a single unified timeline.",
    metric: "99.99%",
    metricLabel: "Edge availability",
    accent: "#38bdf8",
  },
  {
    index: "03",
    tag: "Collaboration",
    title: "Shareable component URLs",
    description:
      "Copy any block link and paste it straight into your coding agent to wire byte-identical UI into your repository.",
    metric: "100%",
    metricLabel: "Source parity",
    accent: "#4ade80",
  },
  {
    index: "04",
    tag: "Performance",
    title: "Pure AMOLED dark surfaces",
    description:
      "Engineered on true #000000 grounds with crisp hairline elevation and container-query responsiveness across every screen.",
    metric: "0 KB",
    metricLabel: "Extra runtime lock-in",
    accent: "#f6e83a",
  },
];

export function SpotlightCarousel({
  heading = "Built for rapid shipping",
  slides = DEFAULT_SLIDES,
}: SpotlightCarouselProps) {
  const [active, setActive] = useState(0);

  function prev() {
    setActive((i) => (i === 0 ? slides.length - 1 : i - 1));
  }

  function next() {
    setActive((i) => (i === slides.length - 1 ? 0 : i + 1));
  }

  return (
    <section className="@container w-full bg-black text-white px-5 @2xl:px-8 py-14 @2xl:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#ef8a5b]">
              Spotlight Carousel
            </span>
            <h2 className="mt-2 text-2xl @2xl:text-3xl font-semibold tracking-[-0.03em]">
              {heading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition hover:border-white/35 hover:bg-white/10 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white transition hover:border-white/35 hover:bg-white/10 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0d]">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.index}
                className="w-full shrink-0 p-6 @2xl:p-10 grid grid-cols-1 @3xl:grid-cols-12 gap-8 items-center"
              >
                <div className="@3xl:col-span-7 space-y-4">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span style={{ color: slide.accent }}>{slide.index}</span>
                    <span className="text-neutral-500">/</span>
                    <span className="uppercase tracking-wider text-neutral-400">
                      {slide.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl @2xl:text-3xl font-semibold tracking-[-0.025em]">
                    {slide.title}
                  </h3>
                  <p className="text-sm @2xl:text-base text-neutral-400 leading-relaxed max-w-xl">
                    {slide.description}
                  </p>
                </div>

                <div className="@3xl:col-span-5">
                  <div className="rounded-xl border border-white/10 bg-black p-6">
                    <div
                      className="h-1 w-12 rounded-full"
                      style={{ backgroundColor: slide.accent }}
                    />
                    <p className="mt-5 text-4xl @2xl:text-5xl font-semibold tracking-tight tabular-nums">
                      {slide.metric}
                    </p>
                    <p className="mt-2 font-mono text-xs text-neutral-400">
                      {slide.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Carousel slides"
        >
          {slides.map((slide, idx) => {
            const isCurrent = idx === active;
            return (
              <button
                key={slide.index}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                onClick={() => setActive(idx)}
                style={
                  isCurrent ? { backgroundColor: slide.accent } : undefined
                }
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent ? "w-7" : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
