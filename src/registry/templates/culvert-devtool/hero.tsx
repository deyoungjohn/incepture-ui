"use client";

import { useRef, useState } from "react";
import { Check, Cloud, Copy, Globe, Laptop } from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { ActionLink, Band, PauseButton, PixelHills, useInView, useTicker } from "./shared";

const INSTALL = "curl culvert.test | sh";

function InstallChip() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // The command stays selectable when the clipboard is unavailable.
    }
  };
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy install command: ${INSTALL}`}
      className="cv-mono inline-flex h-[30px] cursor-pointer items-center gap-2 rounded-md border border-white/35 px-3 text-sm font-[350] text-[#e7e5e4] transition-colors hover:border-white/70"
    >
      {INSTALL}
      <Icon className="h-3 w-3 opacity-70" aria-hidden="true" />
    </button>
  );
}

function Expand() {
  return (
    <svg viewBox="0 0 28 52" className="h-[52px] w-7" fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="M2 14 14 2l12 12M2 38l12 12 12-12" />
      <path d="M14 17v22" strokeDasharray="2.4 7" />
    </svg>
  );
}

const ICONS = {
  expand: <Expand />,
  globe: <Globe className="h-11 w-11" strokeWidth={1.3} />,
  laptop: <Laptop className="h-14 w-14" strokeWidth={1.05} />,
  cloud: <Cloud className="h-12 w-12" strokeWidth={1.2} />,
};
type IconName = keyof typeof ICONS;

const GREEN = "#97dd92";
const ORANGE = "#ee9158";
const VIOLET = "#a594e8";

/** Which cells of the eight show an icon, scene by scene. Cell 2 always holds the portrait. */
const SCENES: { icons: Partial<Record<number, [IconName, string]>>; tiles: number[] }[] = [
  { icons: { 1: ["expand", ORANGE], 3: ["globe", GREEN], 6: ["laptop", GREEN] }, tiles: [4, 14, 26, 28, 32] },
  { icons: { 0: ["laptop", ORANGE], 3: ["cloud", VIOLET], 5: ["globe", GREEN] }, tiles: [0, 9, 11, 20, 27, 35] },
  { icons: { 1: ["cloud", ORANGE], 4: ["globe", VIOLET], 7: ["expand", GREEN] }, tiles: [2, 6, 13, 21, 31] },
  { icons: { 0: ["globe", GREEN], 3: ["expand", VIOLET], 6: ["cloud", ORANGE] }, tiles: [8, 10, 17, 19, 29, 34] },
];
const TILE_COLUMNS = 9;
const TILE_ROWS = 4;

function Portrait({ tiles }: { tiles: number[] }) {
  return (
    <>
      <div className="absolute inset-0 bg-[url('/images/templates/culvert-devtool/portrait.jpg')] bg-cover bg-center" />
      <div
        className="absolute inset-0 grid"
        style={{ gridTemplate: `repeat(${TILE_ROWS}, 1fr) / repeat(${TILE_COLUMNS}, 1fr)` }}
      >
        {Array.from({ length: TILE_COLUMNS * TILE_ROWS }, (_, index) => (
          <span
            key={index}
            className={`bg-[#f1ed94] transition-opacity duration-150 ${tiles.includes(index) ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: `${(index * 37) % 260}ms` }}
          />
        ))}
      </div>
    </>
  );
}

export function Hero() {
  const reduced = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [scene, setScene] = useState(0);
  const paused = choice ?? reduced;
  const { icons, tiles } = SCENES[scene];
  useTicker(() => setScene((current) => (current + 1) % SCENES.length), 2600, inView && !paused);

  return (
    <Band className="p-2">
      <div className="rounded-xl bg-[#0b1c09] p-3 text-white @3xl:p-4">
        <div className="grid grid-cols-1 border border-[#5c6d59] @5xl:min-h-[568px] @5xl:grid-cols-2">
          <div id="install" className="flex scroll-mt-24 flex-col items-start px-6 py-8 @3xl:px-12 @3xl:py-10">
            <InstallChip />
            <h1 className="cv-mono mt-6 max-w-[470px] text-[min(50px,calc(24.6px+2.92cqw),10cqw)] leading-none font-[350] tracking-[-0.05em]">
              Public links for&nbsp;builders, designers and agents.
            </h1>
            <p className="mt-6 max-w-[420px] text-lg leading-[1.4] text-[#e7e5e4] @3xl:text-xl @3xl:leading-[25px]">
              Give localhost a permanent public link to catch webhooks or show work in progress. Pin a Snapshot and the
              link stays up while your machine sleeps.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
              <ActionLink href="#start" tone="white" hint="S">
                Start building
              </ActionLink>
              <ActionLink href="#install" tone="outline" hint="D">
                Download
              </ActionLink>
            </div>
            <p className="mt-5 text-sm leading-5 text-white/70">Try it free for 14 days. No card needed.</p>
          </div>

          <div
            ref={ref}
            className="relative grid grid-cols-2 border-t border-[#5c6d59] [grid-auto-rows:128px] @5xl:border-t-0 @5xl:[grid-auto-rows:1fr]"
          >
            {Array.from({ length: 8 }, (_, cell) => {
              const icon = icons[cell];
              return (
                <div
                  key={cell}
                  className={`relative flex items-center justify-center overflow-hidden border-[#5c6d59] @5xl:border-l ${
                    cell % 2 ? "border-l" : ""
                  } ${cell > 1 ? "border-t" : ""} ${cell > 3 ? "hidden @5xl:flex" : ""}`}
                >
                  {cell === 2 ? (
                    <Portrait tiles={tiles} />
                  ) : (
                    icon && (
                      <span key={scene} className="cv-pop" style={{ color: icon[1] }} aria-hidden="true">
                        {ICONS[icon[0]]}
                      </span>
                    )
                  )}
                </div>
              );
            })}
            <PauseButton
              paused={paused}
              onToggle={() => setChoice(!paused)}
              label="hero animation"
              className="absolute right-2 bottom-2"
            />
          </div>
        </div>
      </div>
    </Band>
  );
}

const TEAMS = [
  <span key="a" className="text-[30px] font-extrabold tracking-[-0.07em]">Tidewell</span>,
  <span key="b" className="flex items-center gap-2 text-[17px] leading-[1.05] font-medium">
    <svg viewBox="0 0 40 40" className="h-10 w-10" fill="currentColor" aria-hidden="true">
      <path d="M20 2 38 14 20 26 2 14z" opacity=".55" />
      <path d="M2 18 20 30 38 18v8L20 38 2 26z" />
    </svg>
    <span>
      Strata
      <br />
      Works
    </span>
  </span>,
  <span key="c" className="text-[28px] font-black tracking-[0.06em] italic">FERN</span>,
  <span
    key="d"
    className="cv-mono grid h-9 w-9 place-items-center bg-current text-[11px] leading-[1.05] font-bold"
  >
    <span className="text-[var(--cv-canvas)]">OK
      <br />
      RA
    </span>
  </span>,
  <span key="e" className="text-[28px] font-medium tracking-[-0.03em]">Lodestar</span>,
];

export function Teams() {
  return (
    <Band label="Customers" className="pt-10 @3xl:pt-[72px]">
      <p className="cv-mono text-center text-sm leading-5 font-[350] text-[var(--cv-muted)]">Used by the dev teams at</p>
      <ul className="mt-3 grid grid-cols-2 border-t border-[var(--cv-line)] text-[var(--cv-logo)] @3xl:grid-cols-4 @5xl:grid-cols-5">
        {TEAMS.map((logo, index) => (
          <li
            key={index}
            className={`flex h-[117px] items-center justify-center border-[var(--cv-line)] ${index % 2 ? "border-l" : ""} ${
              index > 1 ? "hidden @3xl:flex" : ""
            } ${index === 2 ? "@3xl:border-l" : ""} ${index === 4 ? "@3xl:hidden @5xl:flex @5xl:border-l" : ""}`}
          >
            {logo}
          </li>
        ))}
      </ul>
    </Band>
  );
}

export function Quote() {
  return (
    <Band className="p-2">
      <figure className="relative flex min-h-[300px] flex-col justify-center overflow-hidden rounded-xl bg-[#0b1c09] px-7 pt-12 pb-24 text-white @3xl:px-12 @3xl:py-20">
        <PixelHills />
        <div className="relative mx-auto w-full max-w-[768px]">
          <blockquote className="max-w-[750px] text-xl leading-8">
            We used to lose whole mornings to host files and expired certificates. Now someone flips a switch and the
            branch is live in seconds. When we did hit a bug, it was fixed the next day.
          </blockquote>
          <figcaption className="mt-5 text-base text-white/60">— Ines O. from Tidewell</figcaption>
        </div>
      </figure>
    </Band>
  );
}
