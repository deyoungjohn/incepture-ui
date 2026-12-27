import type { ReactNode } from "react";
import { Pause, Play, Zap } from "lucide-react";

/** Square mark cut by a rising wave. */
export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4 4h31C22 8 15 20 4 24z" />
      <path d="M2 38C5 25 17 25 24 17 29 11 32 6 39 2 36 15 24 15 17 23 12 29 9 34 2 38z" />
      <path d="M36 36H10c10-5 15-16 26-20z" />
    </svg>
  );
}

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2">
      <Mark className="h-9 w-9 text-[var(--ss-link)]" />
      <span className="text-[32px] leading-none font-medium tracking-[-0.05em]">signal</span>
    </span>
  );
}

export function StagePill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex h-[27px] items-center gap-1.5 rounded-full bg-[var(--ss-pill)] px-3 font-mono text-[10px] font-medium whitespace-nowrap uppercase ${className}`}
    >
      <Zap className="h-2.5 w-2.5 fill-current text-[var(--ss-link)]" aria-hidden="true" />
      {children}
    </span>
  );
}

const BUTTON_TONES = {
  cobalt: "bg-[var(--ss-cobalt)] text-white hover:bg-[var(--ss-cobalt-hover)]",
  white: "bg-white text-[#232323] hover:bg-[#efefe3]",
  dark: "bg-[#232323] text-[#efefe3] hover:bg-black",
  plain: "hover:underline underline-offset-4",
};

export function ActionLink({
  href,
  tone,
  children,
  className = "",
}: {
  href: string;
  tone: keyof typeof BUTTON_TONES;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 w-full items-center justify-center rounded-xl px-6 text-base tracking-[-0.01em] whitespace-nowrap transition-colors @3xl:w-auto ${BUTTON_TONES[tone]} ${className}`}
    >
      {children}
    </a>
  );
}

export function PauseButton({
  paused,
  onToggle,
  className = "",
}: {
  paused: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play motion" : "Pause motion"}
      className={`ss-pause inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full opacity-60 transition-opacity hover:opacity-100 ${className}`}
    >
      <Icon className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
    </button>
  );
}
