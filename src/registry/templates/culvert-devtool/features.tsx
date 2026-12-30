"use client";

import { useRef, useState, type ReactNode } from "react";
import { Asterisk, Braces, Check, Lock, Network, Radio, Terminal, TriangleAlert, Waypoints } from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { Band, Mark, PauseButton, useInView, useTicker } from "./shared";

const H2 = "text-[min(52px,calc(16px+3.5cqw))] leading-none font-semibold tracking-[-0.05em]";

const NODES: [number, number][] = [[107, 8], [299, 8], [203, 42], [107, 98], [299, 98], [203, 150]];
const SPOKES: [number, number, number, number][] = [
  [165, 18, 130, -4], [241, 18, 276, -4], [165, 65, 130, 86], [250, 71, 282, 90], [203, 86, 203, 122],
];

const CARDS: { title: string; body: string; color: string; art: ReactNode }[] = [
  {
    title: "Open raw TCP ports",
    body: "Reach a database, an SSH box or a cluster from anywhere. If it speaks TCP, it fits through, not just HTTP.",
    color: "var(--cv-teal)",
    art: (
      <>
        {[-10, 24, 58, 93, 127].map((y) => (
          <ellipse key={y} cx="203" cy={y} rx="105" ry="29" />
        ))}
        <path d="M203-20V180" strokeDasharray="12 12" />
      </>
    ),
  },
  {
    title: "Try it on a phone",
    body: "Load your local build on real hardware over HTTPS. Nothing to deploy and no certificate warnings to dismiss.",
    color: "var(--cv-violet)",
    art: (
      <>
        <rect x="168" y="-30" width="69" height="63" rx="6" />
        <rect x="160" y="42" width="84" height="47" rx="6" />
        <rect x="148" y="98" width="109" height="82" rx="6" />
      </>
    ),
  },
  {
    title: "Host MCP servers",
    body: "Hosted AI clients can only call a public address. Give your server one, then read every payload they send.",
    color: "var(--cv-leaf)",
    art: (
      <>
        {NODES.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y - 1} r="22" />
        ))}
        {SPOKES.map(([x1, y1, x2, y2]) => (
          <path key={`${x1}-${y1}`} d={`M${x1} ${y1}L${x2} ${y2}`} strokeDasharray="12 10" />
        ))}
      </>
    ),
  },
];

export function MoreThanLinks() {
  return (
    <Band id="features" className="px-2 pt-10 pb-2 @3xl:pt-[120px]">
      <h2 className={`px-3 @3xl:px-10 ${H2}`}>More than public links</h2>
      <ul className="mt-10 grid gap-2 @3xl:mt-12 @3xl:grid-cols-2 @5xl:grid-cols-3">
        {CARDS.map((card) => (
          <li key={card.title} className="overflow-hidden rounded-xl bg-[var(--cv-panel)]">
            <div className="flex h-[142px] justify-center overflow-hidden @3xl:h-[214px]">
              <svg
                viewBox="0 0 406 214"
                className="cv-art-drift h-[214px] w-[406px] max-w-none shrink-0"
                fill="none"
                stroke={card.color}
                strokeWidth="1.2"
                aria-hidden="true"
              >
                {card.art}
              </svg>
            </div>
            <div className="px-6 pt-4 pb-6">
              <h3 className="cv-mono inline-flex h-6 items-center gap-0.5 bg-[var(--cv-tag)] pr-2.5 pl-1 text-sm leading-none tracking-[0.06em] text-white uppercase">
                <Asterisk className="h-4 w-4" strokeWidth={3} style={{ color: card.color }} aria-hidden="true" />
                {card.title}
              </h3>
              <p className="mt-4 min-h-[66px] text-base leading-[22px] text-[var(--cv-ink)]">{card.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Band>
  );
}

const PROTOCOLS: [ReactNode, string][] = [
  [<Network key="i" />, "HTTP/2"],
  [<Radio key="i" />, "WebSocket"],
  [<Waypoints key="i" />, "TCP"],
  [<Lock key="i" />, "TLS 1.3"],
  [<Terminal key="i" />, "SSH"],
  [<Braces key="i" />, "JSON-RPC"],
];

export function Protocols() {
  return (
    <Band label="Supported protocols" className="px-6 pt-10 pb-11">
      <p className="text-center text-base text-[var(--cv-muted)]">
        Culvert doesn&apos;t mind what you build with. It&apos;s been fully tested over:
      </p>
      <ul className="mx-auto mt-6 flex max-w-[1020px] flex-wrap items-center justify-center gap-x-10 gap-y-5 text-[var(--cv-logo)] opacity-80 @5xl:justify-between">
        {PROTOCOLS.map(([icon, name]) => (
          <li
            key={name}
            className="flex h-[52px] items-center gap-2 text-[22px] font-bold tracking-[-0.04em] [&_svg]:h-7 [&_svg]:w-7"
          >
            {icon}
            {name}
          </li>
        ))}
      </ul>
    </Band>
  );
}

const CHARGES: [string, number][] = [
  ["Base", 24],
  ["Endpoints", 180],
  ["Transfer", 46],
  ["HTTP requests", 31],
  ["TCP connections", 9],
  ["Hours overage", 22],
];

const SPLIT = "grid items-center gap-10 px-5 py-12 @3xl:px-12 @3xl:py-[72px] @5xl:grid-cols-2 @5xl:gap-14";
const SPLIT_TITLE = "text-[min(44px,calc(16px+3.1cqw))] leading-none font-medium tracking-[-0.05em]";
const SPLIT_BODY = "mt-4 max-w-[510px] text-lg leading-6 tracking-[-0.015em] text-[var(--cv-muted)] @3xl:text-xl @3xl:leading-6";

export function FlatPrice() {
  const reduced = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.5);
  const [count, setCount] = useState(0);
  const shown = reduced ? CHARGES.length : count;
  const total = CHARGES.slice(0, shown).reduce((sum, [, amount]) => sum + amount, 0);
  useTicker(() => setCount((current) => current + 1), 650, inView && !reduced && count < CHARGES.length);

  return (
    <Band className={`${SPLIT} @5xl:min-h-[480px]`}>
      <div>
        <h2 className={SPLIT_TITLE}>
          One flat price.
          <br />
          No meter running.
        </h2>
        <p className={SPLIT_BODY}>
          Nothing to top up, nothing billed by the gigabyte and no surprise at the end of the month. You see the number
          before you start, and a busy week of testing doesn&apos;t change it.
        </p>
      </div>
      <div ref={ref} className="cv-mono grid items-start gap-3 text-sm @3xl:grid-cols-2 @5xl:h-[300px] @5xl:w-full @5xl:max-w-[494px] @5xl:justify-self-end @6xl:mr-7">
        <div className="cv-receipt bg-[var(--cv-paper)] px-5 pt-5">
          <p className="flex items-center justify-between leading-5 text-[var(--cv-muted)]">
            Culvert <Mark className="h-4 w-4 text-[var(--cv-ink)]" />
          </p>
          <p className="mt-1.5 text-lg leading-6 font-semibold">Invoice</p>
          <p className="mt-5 flex justify-between leading-5">
            10 seats <span>$120</span>
          </p>
          <p className="mt-7 flex justify-between leading-5 text-[var(--cv-paid)]">
            <span className="flex items-center gap-1.5">
              Flat <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>$120</span>
          </p>
        </div>
        <div className="cv-receipt bg-[var(--cv-paper-2)] px-5 pt-5 text-[var(--cv-muted)]">
          <p className="leading-5">Metered tool</p>
          <p className="mt-1.5 text-lg leading-6 font-semibold">Invoice</p>
          <ul className="mt-5">
            {CHARGES.slice(0, shown).map(([name, amount]) => (
              <li key={name} className="cv-in flex justify-between leading-6">
                {name} <span>${amount}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex justify-between leading-5">
            <span className="flex items-center gap-2">
              Varies <TriangleAlert className="h-4 w-4 text-[#d9a514]" aria-hidden="true" />
            </span>
            <span className="text-[var(--cv-due)]">${total}</span>
          </p>
        </div>
      </div>
    </Band>
  );
}

const MAP_W = 548;
const MAP_H = 310;
const halfWidth = (t: number) => 273 - 100.6 * t ** 2 - 25.9 * t ** 4;
const MERIDIANS = Array.from({ length: 13 }, (_, index) => {
  const fraction = (index - 6) / 6;
  return Array.from({ length: 25 }, (_, step) => {
    const t = step / 12 - 1;
    return `${step ? "L" : "M"}${(MAP_W / 2 + fraction * halfWidth(t)).toFixed(1)} ${(1 + (step * (MAP_H - 2)) / 24).toFixed(1)}`;
  }).join("");
}).join("");
const PARALLELS = Array.from({ length: 7 }, (_, index) => {
  const half = halfWidth(index / 3 - 1);
  return `M${(MAP_W / 2 - half).toFixed(1)} ${1 + (index * (MAP_H - 2)) / 6}h${(half * 2).toFixed(1)}`;
}).join("");

const REGIONS: { code: string; x: number; y: number; fill: string; peers: [number, number][] }[] = [
  { code: "SFO", x: 115, y: 107, fill: "#dc3f3d", peers: [[60, 72], [161, 144], [114, 187]] },
  { code: "AMS", x: 337, y: 119, fill: "#3f63e6", peers: [[324, 69], [391, 126], [293, 179]] },
  { code: "SGP", x: 457, y: 184, fill: "#238636", peers: [[427, 126], [512, 173], [465, 242]] },
];

export function Regions() {
  const [paused, setPaused] = useState(false);
  return (
    <Band className={`${SPLIT} @5xl:min-h-[488px]`}>
      <div data-paused={paused} className="relative order-2 @5xl:order-1">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full" role="img" aria-label="Edge regions: San Francisco, Amsterdam and Singapore">
          <path d={MERIDIANS + PARALLELS} fill="none" stroke="var(--cv-map)" strokeWidth="1" />
          {REGIONS.map((region, index) => (
            <g key={region.code}>
              {region.peers.map(([x, y], peer) => (
                <g key={peer} className="cv-link-pulse" style={{ animationDelay: `${-5 + index * 0.7 + peer * 0.9}s` }}>
                  <path d={`M${region.x} ${region.y}L${x} ${y}`} stroke="var(--cv-dot)" strokeDasharray="4 3" />
                  <circle cx={x} cy={y} r="7" fill="var(--cv-dot)" />
                </g>
              ))}
              <circle cx={region.x} cy={region.y} r="25.5" fill={region.fill} />
              <text
                x={region.x}
                y={region.y + 6}
                textAnchor="middle"
                className="cv-mono text-[16px] font-bold"
                fill="#fff"
              >
                {region.code}
              </text>
            </g>
          ))}
        </svg>
        <PauseButton
          paused={paused}
          onToggle={() => setPaused(!paused)}
          label="map animation"
          className="absolute right-0 bottom-0 motion-reduce:hidden"
        />
      </div>
      <div className="order-1 @5xl:order-2">
        <h2 className={SPLIT_TITLE}>
          No detour
          <br />
          around the world
        </h2>
        <p className={SPLIT_BODY}>
          Every region runs its own edge. When you and a teammate share a city, your traffic never leaves it.
        </p>
      </div>
    </Band>
  );
}
