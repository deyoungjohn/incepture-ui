"use client";

import { useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { PauseButton } from "./shared";

export interface MotionControl {
  paused: boolean;
  onToggle: () => void;
}

const LOGOS: Record<string, { glyph: string; type: string }> = {
  Kestrel: { glyph: "M2 20 12 4l10 16-10-5z", type: "font-semibold uppercase tracking-[0.12em]" },
  Northwind: { glyph: "M3 21V3l18 18V3", type: "font-bold tracking-[-0.03em]" },
  Halcyon: { glyph: "M12 2a10 10 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0", type: "font-extrabold uppercase" },
  Meridian: { glyph: "M12 2v20M4 6c10 4 10 8 0 12M20 6c-10 4-10 8 0 12", type: "font-normal uppercase tracking-[0.14em]" },
  Cairn: { glyph: "M7 6h10M5 12h14M2 18h20", type: "font-bold lowercase tracking-[-0.05em]" },
  Verve: { glyph: "m2 4 10 17L22 4", type: "font-light uppercase tracking-[0.1em]" },
  Solstice: { glyph: "M12 7a5 5 0 1 0 .1 0M12 1v2M12 21v2M1 12h2M21 12h2", type: "font-semibold italic tracking-[-0.02em]" },
};

function Logo({ name }: { name: string }) {
  const { glyph, type } = LOGOS[name];
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 text-[23px] leading-8 ${type}`}>
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        <path d={glyph} />
      </svg>
      {name}
    </span>
  );
}

export function Brands({ paused, onToggle }: MotionControl) {
  return (
    <section className="py-8 @5xl:pt-[80px] @5xl:pb-[78px]">
      <div className="ss-wrap flex items-center justify-between">
        <h2 className="text-xl leading-7 tracking-[-0.01em] text-[var(--ss-muted)]">Leading brands grow with Signal</h2>
        <PauseButton paused={paused} onToggle={onToggle} />
      </div>
      <div className="ss-scroller mt-6 @5xl:mt-10" role="region" aria-label="Customers" tabIndex={0}>
        <div className="ss-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-20 pr-20" aria-hidden={copy === 1}>
              {Object.keys(LOGOS).map((name) => (
                <Logo key={name} name={name} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EVENTS = [
  ["Subscribed to SMS", "Exit offer banner"],
  ["Account created", "Win back email"],
  ["Search result opened", "Back in stock email"],
  ["Search finished", "Flash sale push"],
  ["Payment failed", "Reward reminder"],
  ["Subscription started", "Nearby store offer"],
  ["Subscribed to email", "Post-purchase upsell"],
  ["Sale page viewed", "Back in stock email"],
  ["Gift card applied", "Loyalty SMS"],
  ["Checkout started", "Price alert push"],
  ["Offer applied", "Early access popup"],
  ["Reviews viewed", "Browse reminder email"],
  ["Referral sent", "Lifecycle nurture"],
  ["Wishlist shared", "Offer banner"],
  ["Purchase completed", "Win-back email"],
  ["Loyalty signup", "Milestone push"],
  ["Booking cancelled", "Saved cart SMS"],
  ["Booking started", "Cross-sell promo"],
  ["Comparison opened", "Offer content card"],
  ["Check-in completed", "Homepage banner"],
  ["Price alert created", "Price alert push"],
  ["Seat limit reached", "Upgrade offer"],
  ["Trial day 11", "Usage summary"],
  ["Support case closed", "Short survey"],
];

function DecisionCount({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useHydratedReducedMotion();
  const [count, setCount] = useState(214_806_113);

  useEffect(() => {
    const element = ref.current;
    if (!element || paused || reduceMotion) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => setCount((value) => value + 37), 120);
    });
    observer.observe(element);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [paused, reduceMotion]);

  return (
    <span ref={ref} className="block text-[clamp(44px,9.4cqw,136px)] leading-none font-medium tracking-[-0.05em] tabular-nums">
      {count.toLocaleString("en-US")}
    </span>
  );
}

export function DecisionStream({ paused, onToggle }: MotionControl) {
  return (
    <section className="relative h-[844px] overflow-hidden bg-[#181818] text-[#efefe3] @5xl:h-[900px]">
      <div className="ss-stream" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className="ss-wrap font-mono text-[10px] uppercase @5xl:text-xs">
            {EVENTS.map(([event, action], index) => (
              <li key={index} className="flex h-[37px] items-center gap-4">
                <span className="whitespace-nowrap text-white/60">{event}</span>
                <span className="h-px flex-1 bg-white/10" />
                <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-[#1a2450] px-2 whitespace-nowrap">
                  <Zap className="h-2.5 w-2.5 fill-current text-[#5a75ff]" />
                  {action}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(60%_46%_at_50%_50%,#181818_35%,rgb(24_24_24_/_0.75)_60%,transparent)]">
        <h2 className="px-5 text-center text-[clamp(24px,3.75cqw,54px)] leading-tight tracking-[-0.04em]">
          <DecisionCount paused={paused} />
          <span className="mt-3 block">decisions made on their own</span>
        </h2>
      </div>
      <PauseButton paused={paused} onToggle={onToggle} className="absolute bottom-4 left-1/2 -translate-x-1/2" />
    </section>
  );
}

const STORIES = [
  { name: "Kestrel", metric: "20M+", unit: "shoppers", body: "Kestrel runs a marketplace for secondhand goods, with more than 20 million people buying and selling each month." },
  { name: "Halcyon", metric: "115M", unit: "monthly unique visitors", body: "Halcyon is a news publisher read in over 60 countries and funded largely by its own subscribers." },
  { name: "Meridian", metric: "$2B+", unit: "annual revenue", body: "Meridian makes games and fitness products, and speaks to players across consoles, phones, and arcades." },
  { name: "Northwind", metric: "30M+", unit: "broadband customers", body: "Northwind connects homes and small businesses, and runs one of the largest streaming bundles in its region." },
  { name: "Cairn", metric: "9M", unit: "active members", body: "Cairn helps families stay in touch on the move, with location sharing and roadside help in one app." },
];

export function Stories({ paused, onToggle }: MotionControl) {
  return (
    <section id="stories" className="py-16 @5xl:py-[128px]">
      <div className="ss-wrap flex items-end justify-between gap-4">
        <div>
          <p className="text-base leading-5 text-[var(--ss-muted)]">Customer Stories</p>
          <h2 className="ss-title mt-1.5">
            Personal journeys
            <br />
            at full scale
          </h2>
        </div>
        <PauseButton paused={paused} onToggle={onToggle} />
      </div>
      <div className="ss-scroller mt-8 @5xl:mt-[74px]" role="region" aria-label="Customer stories" tabIndex={0}>
        <div className="ss-marquee flex w-max [--ss-duration:70s]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex gap-2 pr-2" aria-hidden={copy === 1}>
              {STORIES.map((story) => (
                <li
                  key={story.name}
                  className="flex h-[374px] w-[333px] flex-col justify-between rounded-[20px] bg-[var(--ss-surface)] p-6 @5xl:h-[395px] @5xl:w-[504px]"
                >
                  <div className="grid items-start gap-5 @5xl:grid-cols-[1fr_216px]">
                    <Logo name={story.name} />
                    <p className="text-base leading-[21px] tracking-[-0.01em] text-[var(--ss-muted)]">{story.body}</p>
                  </div>
                  <div className="@5xl:pb-6">
                    <p className="text-[64px] leading-[0.95] font-medium tracking-[-0.045em] @5xl:text-[104px]">{story.metric}</p>
                    <p className="text-xl leading-7 tracking-[-0.01em]">{story.unit}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
