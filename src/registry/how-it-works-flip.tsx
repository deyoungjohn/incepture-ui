"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, RotateCw } from "lucide-react";

export type StepCardVariant = "silver" | "indigo" | "emerald";

export interface HowItWorksStep {
  eyebrow: string;
  title: string;
  description: string;
  variant: StepCardVariant;
}

export interface HowItWorksFlipProps {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  bannerLines?: [string, string, string];
  bannerSubtitle?: string;
  imageSrc?: string;
  steps?: [HowItWorksStep, HowItWorksStep, HowItWorksStep];
}

const DEFAULT_STEPS: [HowItWorksStep, HowItWorksStep, HowItWorksStep] = [
  {
    eyebrow: "STEP 1",
    title: "Trade",
    description: "Start the challenge. Follow the rules. Meet the target.",
    variant: "silver",
  },
  {
    eyebrow: "STEP 2",
    title: "Pass",
    description: "Complete the challenge. Unlock your funded account.",
    variant: "indigo",
  },
  {
    eyebrow: "STEP 3",
    title: "Reward",
    description: "Request your reward share. Processed within 24 hours.",
    variant: "emerald",
  },
];

const CARD_BACKGROUNDS: Record<StepCardVariant, string> = {
  silver:
    "linear-gradient(150deg, #adb4bf 0%, #828994 48%, #4b5059 100%)",
  indigo:
    "linear-gradient(150deg, #8e87ff 0%, #6355f6 48%, #341cb3 100%)",
  emerald:
    "linear-gradient(150deg, #00e875 0%, #00b84b 48%, #00662c 100%)",
};

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function smoothstep(t: number) {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
}

function CandlestickEmblem({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      className="h-44 w-48 @4xl:h-52 @4xl:w-56 drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
    >
      <defs>
        <linearGradient id={`${uid}-body-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6c727d" />
          <stop offset="35%" stopColor="#262930" />
          <stop offset="72%" stopColor="#14161b" />
          <stop offset="100%" stopColor="#464b54" />
        </linearGradient>
        <linearGradient id={`${uid}-body-b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9aa1ad" />
          <stop offset="30%" stopColor="#353942" />
          <stop offset="75%" stopColor="#17191f" />
          <stop offset="100%" stopColor="#525864" />
        </linearGradient>
        <linearGradient id={`${uid}-wick`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfd4dc" />
          <stop offset="50%" stopColor="#3b3f48" />
          <stop offset="100%" stopColor="#181a20" />
        </linearGradient>
      </defs>

      <g transform="rotate(9 120 120)">
        {/* Candle 1 */}
        <rect x="34" y="96" width="6" height="96" rx="3" fill={`url(#${uid}-wick)`} />
        <rect
          x="21"
          y="114"
          width="32"
          height="64"
          rx="8"
          fill={`url(#${uid}-body-a)`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        <rect x="26" y="120" width="6" height="48" rx="3" fill="rgba(255,255,255,0.2)" />

        {/* Candle 2 */}
        <rect x="86" y="54" width="6" height="134" rx="3" fill={`url(#${uid}-wick)`} />
        <rect
          x="73"
          y="74"
          width="32"
          height="78"
          rx="8"
          fill={`url(#${uid}-body-b)`}
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.2"
        />
        <rect x="78" y="81" width="6" height="60" rx="3" fill="rgba(255,255,255,0.24)" />

        {/* Candle 3 */}
        <rect x="138" y="24" width="6" height="162" rx="3" fill={`url(#${uid}-wick)`} />
        <rect
          x="125"
          y="46"
          width="32"
          height="104"
          rx="8"
          fill={`url(#${uid}-body-a)`}
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="1.2"
        />
        <rect x="130" y="54" width="6" height="84" rx="3" fill="rgba(255,255,255,0.22)" />

        {/* Candle 4 */}
        <rect x="188" y="6" width="6" height="176" rx="3" fill={`url(#${uid}-wick)`} />
        <rect
          x="175"
          y="28"
          width="32"
          height="92"
          rx="8"
          fill={`url(#${uid}-body-b)`}
          stroke="rgba(255,255,255,0.36)"
          strokeWidth="1.2"
        />
        <rect x="180" y="36" width="6" height="72" rx="3" fill="rgba(255,255,255,0.25)" />
      </g>
    </svg>
  );
}

function GrowthArrowEmblem({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      className="h-44 w-48 @4xl:h-52 @4xl:w-56 drop-shadow-[0_20px_30px_rgba(24,10,96,0.5)]"
    >
      <defs>
        <linearGradient id={`${uid}-arrow-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6556ff" />
          <stop offset="45%" stopColor="#2c179e" />
          <stop offset="100%" stopColor="#160960" />
        </linearGradient>
        <linearGradient id={`${uid}-arrow-rim`} x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#dcd8ff" />
          <stop offset="50%" stopColor="#9b92ff" />
          <stop offset="100%" stopColor="#5847e8" />
        </linearGradient>
      </defs>

      {/* Deep 3D extruded shadow layer */}
      <path
        d="M28 188 L76 118 L112 146 L176 58 M142 56 L182 50 L186 90"
        stroke="#15085c"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(6 8)"
      />

      {/* Main glossy body */}
      <path
        d="M28 188 L76 118 L112 146 L176 58 M142 56 L182 50 L186 90"
        stroke={`url(#${uid}-arrow-base)`}
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Specular top rim */}
      <path
        d="M28 188 L76 118 L112 146 L176 58 M142 56 L182 50 L186 90"
        stroke={`url(#${uid}-arrow-rim)`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(-3 -4)"
        opacity="0.88"
      />
    </svg>
  );
}

function RewardMedalEmblem({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 220 210"
      fill="none"
      aria-hidden="true"
      className="h-44 w-48 @4xl:h-52 @4xl:w-56 drop-shadow-[0_20px_30px_rgba(0,48,20,0.48)]"
    >
      <defs>
        <linearGradient id={`${uid}-medal-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#72ffb2" />
          <stop offset="38%" stopColor="#058c42" />
          <stop offset="100%" stopColor="#02361a" />
        </linearGradient>
        <linearGradient id={`${uid}-medal-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#045929" />
          <stop offset="55%" stopColor="#023d1c" />
          <stop offset="100%" stopColor="#012410" />
        </linearGradient>
        <linearGradient id={`${uid}-star`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a7ffd0" />
          <stop offset="48%" stopColor="#12b85c" />
          <stop offset="100%" stopColor="#03421f" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#1dd66f" />
          <stop offset="50%" stopColor="#045e2b" />
          <stop offset="100%" stopColor="#012913" />
        </linearGradient>
      </defs>

      <g transform="rotate(8 118 110)">
        {/* Ribbon tails */}
        <path
          d="M84 142 L60 202 L90 186 L108 206 L116 148 Z"
          fill={`url(#${uid}-ribbon)`}
          stroke="rgba(167,255,208,0.35)"
          strokeWidth="1.4"
        />
        <path
          d="M126 144 L144 206 L162 186 L192 200 L158 140 Z"
          fill={`url(#${uid}-ribbon)`}
          stroke="rgba(167,255,208,0.35)"
          strokeWidth="1.4"
        />

        {/* Medal outer bevel */}
        <circle
          cx="124"
          cy="94"
          r="64"
          fill={`url(#${uid}-medal-rim)`}
          stroke="rgba(180,255,214,0.55)"
          strokeWidth="2"
        />

        {/* Medal recessed face */}
        <circle
          cx="124"
          cy="94"
          r="50"
          fill={`url(#${uid}-medal-face)`}
          stroke="rgba(114,255,178,0.35)"
          strokeWidth="1.5"
        />

        {/* Raised 3D star */}
        <path
          d="M124 58 L134.5 79.4 L158 82.8 L141 99.4 L145 122.8 L124 111.7 L103 122.8 L107 99.4 L90 82.8 L113.5 79.4 Z"
          fill={`url(#${uid}-star)`}
          stroke="rgba(210,255,232,0.65)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function StepEmblem({ variant, uid }: { variant: StepCardVariant; uid: string }) {
  if (variant === "silver") return <CandlestickEmblem uid={uid} />;
  if (variant === "indigo") return <GrowthArrowEmblem uid={uid} />;
  return <RewardMedalEmblem uid={uid} />;
}

export function HowItWorksFlip({
  heading = "How It Works",
  description = "Choose your market. Select your account size. Read every rule before you start. One-time fee. No subscription.",
  ctaLabel = "Discover",
  ctaHref = "#how-it-works-steps",
  bannerLines = ["Three steps", "Visible rules", "Clear from day one"],
  bannerSubtitle = "Pass the challenge, unlock a funded account, and earn rewards on eligible performance.",
  imageSrc = "/images/how-it-works-stage.jpg",
  steps = DEFAULT_STEPS,
}: HowItWorksFlipProps) {
  const uid = useId().replace(/:/g, "");
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef<number>(0);
  const animRafRef = useRef<number>(0);

  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const setSyncedProgress = (value: number) => {
    progressRef.current = value;
    setProgress(value);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let scrollRafId = 0;
    lastScrollY.current = window.scrollY;

    const updateFromScroll = () => {
      scrollRafId = 0;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const stickyOffset = 72;
      const travel = Math.max(1, el.offsetHeight - window.innerHeight * 0.72);
      const raw = clamp((stickyOffset - rect.top) / travel, 0, 1);
      setSyncedProgress(raw);
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - lastScrollY.current) > 10) {
        if (animRafRef.current) {
          window.cancelAnimationFrame(animRafRef.current);
          animRafRef.current = 0;
        }
        lastScrollY.current = window.scrollY;
      }
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (animRafRef.current) window.cancelAnimationFrame(animRafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReducedMotion]);

  const isFlipped = progress > 0.55;

  function handleToggleFlip() {
    if (animRafRef.current) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }

    const from = progressRef.current;
    const to = from > 0.55 ? 0 : 1;
    const duration = 920;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = clamp((now - startTime) / duration, 0, 1);
      const eased = smoothstep(elapsed);
      setSyncedProgress(from + (to - from) * eased);

      if (elapsed < 1) {
        animRafRef.current = window.requestAnimationFrame(step);
      } else {
        animRafRef.current = 0;
      }
    };

    animRafRef.current = window.requestAnimationFrame(step);
  }

  // Uniform 3-phase choreography (zero stagger across cards):
  // Phase 1 (0.00 -> 0.22): Unified panoramic image shrinks slightly as one whole piece
  // Phase 2 (0.22 -> 0.44): Breaks cleanly into 3 rounded cards with horizontal separation
  // Phase 3 (0.44 -> 0.92): All 3 cards flip 180deg uniformly while outer cards tilt simultaneously
  const shrinkT = smoothstep(progress / 0.22);
  const splitT = smoothstep((progress - 0.22) / 0.22);
  const flipAndTiltT = smoothstep((progress - 0.44) / 0.48);
  const stageScale = 1 - 0.085 * shrinkT;

  return (
    <section
      id="how-it-works-steps"
      className="@container w-full bg-[#f5f2eb] dark:bg-black text-neutral-950 dark:text-white px-5 @2xl:px-8 py-14 @2xl:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Header Row */}
        <div className="flex flex-col @3xl:flex-row @3xl:items-start @3xl:justify-between gap-6">
          <h2 className="text-3xl @2xl:text-4xl @4xl:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-neutral-950 dark:text-white">
            {heading}
          </h2>

          <div className="max-w-md space-y-5">
            <p className="text-sm @2xl:text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={ctaHref}
                onClick={(e) => {
                  if (ctaHref.startsWith("#")) {
                    e.preventDefault();
                    handleToggleFlip();
                  }
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-900/15 dark:border-white/12 bg-neutral-900 dark:bg-[#19191d] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:hover:bg-[#24242a]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleToggleFlip}
                aria-pressed={isFlipped}
                className="hidden @3xl:inline-flex items-center gap-1.5 rounded-lg border border-neutral-900/12 dark:border-white/10 bg-transparent px-3 py-2 text-xs font-medium text-neutral-600 dark:text-neutral-400 transition-colors hover:border-neutral-900/25 dark:hover:border-white/25 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span>{isFlipped ? "Show banner" : "Flip cards"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Scroll-Driven & Clickable 3D Split-and-Flip Stage */}
        {prefersReducedMotion ? (
          <div className="mt-10 hidden @3xl:block space-y-6">
            <div
              className="relative h-[360px] w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#05070e]"
              style={{
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#04060d]/92 via-[#04060d]/45 to-transparent" />
              <div className="relative flex h-full max-w-md flex-col justify-end p-9">
                <p className="text-3xl font-bold tracking-[-0.03em] leading-[1.12] text-white">
                  {bannerLines[0]}
                  <br />
                  {bannerLines[1]}
                  <br />
                  {bannerLines[2]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {bannerSubtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
              {steps.map((step, idx) => (
                <div
                  key={step.title}
                  style={{ background: CARD_BACKGROUNDS[step.variant] }}
                  className="relative flex h-[380px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/20 p-7 text-white shadow-2xl"
                >
                  <div className="relative z-10">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                      {step.eyebrow}
                    </span>
                    <h3 className="mt-2 text-4xl font-bold tracking-[-0.03em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[230px] text-sm leading-relaxed text-white/85">
                      {step.description}
                    </p>
                  </div>
                  <div className="pointer-events-none absolute -bottom-3 -right-2">
                    <StepEmblem variant={step.variant} uid={`${uid}-rm-${idx}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={runwayRef}
            className="relative mt-10 hidden @3xl:block min-h-[145vh]"
          >
            <div className="sticky top-16 py-6">
              <div
                className="relative mx-auto w-full"
                style={{
                  perspective: "1600px",
                  transform: `scale(${stageScale})`,
                  transformOrigin: "center center",
                  willChange: "transform",
                }}
              >
                <div className="grid grid-cols-3">
                  {steps.map((step, idx) => {
                    const rotateY = flipAndTiltT * 180;
                    const splitX = idx === 0 ? -22 * splitT : idx === 2 ? 22 * splitT : 0;
                    const fanZ = idx === 0 ? -4.2 * flipAndTiltT : idx === 2 ? 4.2 * flipAndTiltT : 0;
                    const fanY = idx === 1 ? -6 * flipAndTiltT : 12 * flipAndTiltT;

                    const innerRadius = Math.round(24 * splitT);
                    const frontRadius =
                      idx === 0
                        ? `24px ${innerRadius}px ${innerRadius}px 24px`
                        : idx === 1
                          ? `${innerRadius}px`
                          : `${innerRadius}px 24px 24px ${innerRadius}px`;

                    const bgPos = idx === 0 ? "0% center" : idx === 1 ? "50% center" : "100% center";
                    // Smooth subpixel overlap prevents any vertical crease when joined, easing cleanly to 1 as cards split
                    const seamScaleX = 1 + 0.004 * (1 - splitT);

                    return (
                      <div
                        key={step.title}
                        role="button"
                        tabIndex={0}
                        aria-label={`${step.eyebrow}: ${step.title}. Click to flip cards.`}
                        onClick={handleToggleFlip}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleToggleFlip();
                          }
                        }}
                        style={{
                          transformStyle: "preserve-3d",
                          transform: `translate3d(${splitX}px, ${fanY}px, 0) rotateZ(${fanZ}deg) rotateY(${rotateY}deg)`,
                          willChange: "transform",
                        }}
                        className="relative h-[430px] @5xl:h-[470px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-[24px]"
                      >
                        {/* Front Face (1/3 slice of unified panoramic banner, zero crease when joined) */}
                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            borderRadius: frontRadius,
                            backgroundImage: `url(${imageSrc})`,
                            backgroundSize: "300% 100%",
                            backgroundPosition: bgPos,
                            transform: `scaleX(${seamScaleX})`,
                          }}
                          className="absolute inset-0 overflow-hidden bg-[#05070e]"
                        >
                          {/* Card border fades in only after the banner splits into 3 cards */}
                          <div
                            aria-hidden="true"
                            style={{
                              borderRadius: frontRadius,
                              borderColor: `rgba(255, 255, 255, ${0.1 * splitT})`,
                            }}
                            className="pointer-events-none absolute inset-0 border"
                          />

                          {/* Dark contrast scrim on the left panel for crisp headline legibility */}
                          {idx === 0 && (
                            <>
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050c]/95 via-[#03050c]/50 to-transparent"
                              />
                              <div className="relative z-10 flex h-full flex-col justify-end p-6 @5xl:p-8">
                                <p className="text-[1.45rem] @4xl:text-[1.68rem] @5xl:text-[1.92rem] font-bold tracking-[-0.03em] leading-[1.12] text-white">
                                  <span className="block whitespace-nowrap">{bannerLines[0]}</span>
                                  <span className="block whitespace-nowrap">{bannerLines[1]}</span>
                                  <span className="block whitespace-nowrap">{bannerLines[2]}</span>
                                </p>
                                <p className="mt-3.5 max-w-[260px] text-xs @5xl:text-[13px] leading-relaxed text-neutral-300/90">
                                  {bannerSubtitle}
                                </p>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Back Face (Metallic/Gradient Step Card) */}
                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                            background: CARD_BACKGROUNDS[step.variant],
                          }}
                          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/25 p-7 @5xl:p-8 text-white shadow-[0_28px_65px_rgba(0,0,0,0.5)]"
                        >
                          {/* Soft top specular sheen */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.22),transparent_52%)]"
                          />

                          <div className="relative z-10 [text-shadow:0_1px_12px_rgba(0,0,0,0.16)]">
                            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                              {step.eyebrow}
                            </span>
                            <h3 className="mt-2 text-4xl @5xl:text-[2.85rem] font-bold tracking-[-0.035em] leading-[1.05] text-white">
                              {step.title}
                            </h3>
                            <p className="mt-3.5 max-w-[240px] text-[13px] @5xl:text-sm leading-relaxed text-white/90">
                              {step.description}
                            </p>
                          </div>

                          {/* 3D Sculpted Emblem anchored bottom-right */}
                          <div className="pointer-events-none absolute -bottom-3 -right-2 z-10">
                            <StepEmblem variant={step.variant} uid={`${uid}-d-${idx}`} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile & Compact Tablet Layout (< @3xl) */}
        <div className="mt-8 space-y-4 @3xl:hidden">
          <div
            className="relative h-[260px] @xl:h-[300px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#05070e]"
            style={{
              backgroundImage: `url(${imageSrc})`,
              backgroundSize: "cover",
              backgroundPosition: "62% center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#04060d]/95 via-[#04060d]/55 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-5 @xl:p-6">
              <p className="text-2xl @xl:text-3xl font-bold tracking-[-0.03em] leading-[1.1] text-white">
                {bannerLines[0]}
                <br />
                {bannerLines[1]}
                <br />
                {bannerLines[2]}
              </p>
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-neutral-300">
                {bannerSubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 @xl:grid-cols-3 gap-4">
            {steps.map((step, idx) => (
              <div
                key={step.title}
                style={{ background: CARD_BACKGROUNDS[step.variant] }}
                className="relative flex min-h-[250px] @xl:min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/25 p-5 text-white shadow-xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.22),transparent_52%)]"
                />
                <div className="relative z-10">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/85">
                    {step.eyebrow}
                  </span>
                  <h3 className="mt-1.5 text-3xl font-bold tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-white/90">
                    {step.description}
                  </p>
                </div>

                <div className="pointer-events-none absolute -bottom-4 -right-3 scale-75 origin-bottom-right">
                  <StepEmblem variant={step.variant} uid={`${uid}-m-${idx}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
