"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export interface RingItem {
  title: string;
  description: string;
  image?: string;
  node?: ReactNode;
}

export interface OpenrailRingCarouselProps {
  eyebrow?: string;
  heading?: string;
  items?: RingItem[];
}

const DEFAULT_SCREENS: RingItem[] = [
  {
    title: "Dashboard and analytics",
    description:
      "Revenue by month, weekly activity, top clients, and where each client paid from.",
    image: "/landing/invoices.webp",
  },
  {
    title: "Statements",
    description:
      "A PDF for any period, every payment listed, with a fingerprint you can check.",
    image: "/landing/statements.webp",
  },
  {
    title: "Cash out",
    description:
      "Send USDC from your balance to any chain you choose, in one signature.",
    image: "/landing/public_payout.webp",
  },
  {
    title: "Confidential balance",
    description:
      "Payments move to a balance only you can see, and leave it when you say.",
    image: "/landing/confidential.webp",
  },
  {
    title: "Payout settings",
    description:
      "Choose when held payments move: after each payment, daily, weekly or monthly.",
    image: "/landing/payout_settings.webp",
  },
  {
    title: "API keys and webhooks",
    description:
      "Signed webhooks tell your store the moment an order is paid.",
    image: "/landing/webhooks.webp",
  },
];

export function OpenrailRingCarousel({
  eyebrow = "Inside the app",
  heading = "Everything After The Payment",
  items = DEFAULT_SCREENS,
}: OpenrailRingCarouselProps) {
  const n = items.length;
  const step = 360 / n;
  const wrapRef = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rot = useRef(3); // starts on Confidential balance just like the showcase
  const target = useRef(3);
  const drag = useRef<{ x: number; start: number; v: number; t: number } | null>(null);
  const touchedAt = useRef(0);
  const [active, setActive] = useState(3 % n);
  const [width, setWidth] = useState(620);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth || window.innerWidth;
      setWidth(Math.min(680, Math.max(250, cw * 0.62)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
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
          speed > 0.004 && !reduce
            ? `blur(${Math.min(5, speed * 50).toFixed(2)}px)`
            : "none",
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
    <section className="@container w-full overflow-hidden bg-white dark:bg-black text-slate-900 dark:text-white py-16 @2xl:py-24">
      <div ref={wrapRef} className="mx-auto max-w-[1240px] px-4 @2xl:px-6">
        <p className="text-center text-[14px] font-medium text-slate-500 dark:text-neutral-400">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-center text-[clamp(28px,4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
          {heading}
        </h2>

        <div
          className="relative mt-12 rounded-3xl outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3f46fe]"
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
            className="relative mx-auto cursor-grab touch-pan-y [perspective:1800px] active:cursor-grabbing"
            style={{ height: Math.min(460, Math.max(210, width * 0.72)) }}
            onPointerDown={(e) => {
              touchedAt.current = performance.now();
              drag.current = {
                x: e.clientX,
                start: rot.current,
                v: 0,
                t: performance.now(),
              };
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
              {items.map((it, i) => (
                <figure
                  key={it.title}
                  aria-hidden={i !== active}
                  className="absolute overflow-hidden rounded-[22px] border border-slate-200 dark:border-white/12 bg-slate-100 dark:bg-[#121216] [backface-visibility:hidden]"
                  style={{
                    width,
                    height: width * 0.62,
                    left: -width / 2,
                    top: -(width * 0.62) / 2,
                    transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                    filter: "var(--ring-blur, none)",
                  }}
                >
                  {it.image ? (
                    <Image
                      src={it.image}
                      alt={it.title}
                      fill
                      sizes="680px"
                      className="object-cover object-top"
                      draggable={false}
                      unoptimized
                    />
                  ) : (
                    it.node
                  )}
                </figure>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-[640px] items-center justify-between gap-4 px-2 @2xl:px-4">
            <button
              type="button"
              aria-label="Previous screen"
              onClick={() => go(-1)}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <ChevronLeft aria-hidden size={18} />
            </button>
            <div className="min-h-[72px] text-center" aria-live="polite">
              <p className="text-[18px] leading-[26px] font-semibold">
                {items[active]?.title}
              </p>
              <p className="mt-1 text-[14px] @2xl:text-[15px] leading-6 text-slate-500 dark:text-neutral-400">
                {items[active]?.description}
              </p>
            </div>
            <button
              type="button"
              aria-label="Next screen"
              onClick={() => go(1)}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <ChevronRight aria-hidden size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
