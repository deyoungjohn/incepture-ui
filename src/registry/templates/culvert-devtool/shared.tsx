"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Pause, Play } from "lucide-react";

/** Two arched pipe mouths joined by a channel. */
export function Mark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 20v-8a9 9 0 0 1 18 0v8z" />
      <path d="M8.5 20v-7a3.5 3.5 0 0 1 7 0v7" />
    </svg>
  );
}

export function Brand({ className = "text-lg" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 leading-7 font-bold tracking-[-0.025em] ${className}`}>
      <Mark className="h-[1.3em] w-[1.3em]" />
      Culvert
    </span>
  );
}

/** One ruled band of the page. */
export function Band({
  children,
  className = "",
  id,
  label,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={`scroll-mt-16 border-b border-[var(--cv-line)] ${className}`}>
      {children}
    </section>
  );
}

const TONES = {
  white: "bg-white text-[#1c1917] hover:bg-[#e7e5e4]",
  green: "bg-[#a7e68f] text-[#10240a] hover:bg-[#bdf0a9]",
  outline: "border border-white/35 text-white hover:border-white/70 hover:bg-white/5",
};

export function ActionLink({
  href,
  tone,
  hint,
  children,
}: {
  href: string;
  tone: keyof typeof TONES;
  /** Key that follows this link from anywhere on the page. */
  hint?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-11 items-center gap-2 rounded-lg px-[22px] text-base font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors ${
        hint ? "@3xl:pr-[14px]" : ""
      } ${TONES[tone]}`}
    >
      {children}
      {hint && <KeyHint>{hint}</KeyHint>}
    </a>
  );
}

export function KeyHint({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="hidden h-6 w-6 items-center justify-center rounded-[5px] border border-current/25 bg-current/8 text-sm font-normal @3xl:inline-flex"
    >
      {children}
    </span>
  );
}

export function PauseButton({
  paused,
  onToggle,
  label,
  className = "",
}: {
  paused: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${paused ? "Play" : "Pause"} ${label}`}
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full opacity-60 transition-opacity hover:opacity-100 ${className}`}
    >
      <Icon className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}

/** A drawing made at a fixed width and scaled to fit its container. */
export function Fit({
  width,
  minScale = 0,
  className = "",
  children,
}: {
  width: number;
  minScale?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`cv-fit ${className}`} style={{ "--cv-w": `${width}px`, "--cv-min": minScale } as CSSProperties}>
      <div className="cv-canvas">{children}</div>
    </div>
  );
}

export function useInView(ref: RefObject<Element | null>, threshold = 0.2): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

/** Calls back on an interval while `active`, always with the latest callback. */
export function useTicker(callback: () => void, delay: number, active: boolean) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => latest.current(), delay);
    return () => window.clearInterval(timer);
  }, [active, delay]);
}

const PIXEL = 6;
const COLS = 124;
const ROWS = 26;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const noise = (x: number, y: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const mound = (x: number, center: number, spread: number, height: number) =>
  height * Math.exp(-(((x - center) / spread) ** 2));

const HILL = (() => {
  let path = "";
  for (let x = 0; x < COLS; x++) {
    const height = Math.max(mound(x, 21, 15, 9), mound(x, 78, 27, 27));
    for (let y = 0; y < ROWS; y++) {
      const density = Math.min(1, height / 5) * 0.92 * (1 - (y + 0.5) / height);
      const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      if (density > threshold * 0.6 + noise(x, y) * 0.42) {
        path += `M${x * PIXEL} ${(ROWS - 1 - y) * PIXEL}h${PIXEL}v${PIXEL}h-${PIXEL}z`;
      }
    }
  }
  return path;
})();

/** Dithered hills along the foot of a green panel. */
export function PixelHills() {
  return (
    <svg
      viewBox={`0 0 ${COLS * PIXEL} ${ROWS * PIXEL}`}
      className="pointer-events-none absolute bottom-0 left-6 w-[744px] max-w-none text-[#adeda5] @3xl:right-[4.5%] @3xl:left-auto @3xl:w-[min(744px,58cqw)]"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={HILL} />
    </svg>
  );
}
