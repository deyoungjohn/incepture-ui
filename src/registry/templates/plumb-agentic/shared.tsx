import { useId, type CSSProperties, type ReactNode } from "react";

/** Half-lengths of the thin middle of each stripe, from the edge of the mark to its centre. */
const WAISTS = [0, 2, 13, 23, 31];

/** A disc of ten plumb lines, each weighted at both ends. */
export function Mark({ className = "h-11 w-11" }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 88 88" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
      <clipPath id={clip}>
        <circle cx="44" cy="44" r="44" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {[...WAISTS, ...WAISTS.toReversed()].map((waist, index) => {
          const x = 0.4 + index * 9.13;
          return (
            <path
              key={index}
              d={`M${x} 0h5v${44 - waist}h-5zM${x} ${44 + waist}h5V88h-5zM${x + 1.6} ${44 - waist}h1.8v${waist * 2}h-1.8z`}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function Brand() {
  return (
    <span className="inline-flex items-center gap-1.5 @5xl:gap-2">
      <Mark className="h-[30px] w-[30px] @5xl:h-[43px] @5xl:w-[43px]" />
      <span className="text-[27px] leading-none font-bold tracking-[-0.045em] @5xl:text-[39px]">plumb</span>
    </span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`pl-mono text-base leading-6 font-medium text-[var(--pl-link)] @5xl:text-xl ${className}`}>{children}</p>
  );
}

export const H2 = "text-[min(72px,calc(26px+3.6cqw),calc(13.3cqw-12px))] leading-[0.91] font-semibold tracking-[-0.04em]";

const TONES = {
  blue: "bg-[var(--pl-blue)] text-white hover:bg-[#2f63cd]",
  outline:
    "border border-[var(--pl-ink)] bg-[var(--pl-canvas)] text-[var(--pl-ink)] hover:bg-[var(--pl-ink)] hover:text-[var(--pl-canvas)]",
};

export function ActionLink({
  href,
  tone,
  children,
  className = "",
}: {
  href: string;
  tone: keyof typeof TONES;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`flex h-12 items-center justify-center text-xl font-medium tracking-[-0.01em] transition-colors @5xl:h-[66px] @5xl:text-2xl ${TONES[tone]} ${className}`}
    >
      {children}
    </a>
  );
}

/** A weight that slides along one of the page's vertical lines. */
export function Weight({
  className = "",
  travel,
  time = 9,
  delay = 0,
  blue = false,
}: {
  className?: string;
  /** Distance in pixels. */
  travel: number;
  time?: number;
  delay?: number;
  blue?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pl-slide absolute w-[5px] ${blue ? "bg-[var(--pl-blue)]" : "bg-[var(--pl-ghost)]"} ${className}`}
      style={{ "--pl-travel": `${travel}px`, "--pl-time": `${time}s`, "--pl-delay": `${-delay}s` } as CSSProperties}
    />
  );
}

export function Scan({ children, className = "", color }: { children: ReactNode; className?: string; color: string }) {
  return (
    <span
      className={`pl-mono pl-scan inline-block leading-none font-normal tracking-[-0.03em] ${className}`}
      style={{ "--pl-scan": color } as CSSProperties}
    >
      {children}
    </span>
  );
}

/** A drawing made at a fixed size and scaled to fit the width of its container. */
export function Fit({
  width,
  height,
  className = "",
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pl-fit select-none ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, "--pl-w": `${width}px`, "--pl-h": `${height}px` } as CSSProperties}
    >
      <div>{children}</div>
    </div>
  );
}
