"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, ChevronDown, Copy, CornerDownRight, Ellipsis, ExternalLink, Globe, ListFilter,
  MousePointer2, PanelLeft, Pause, Play, Plus, RotateCw, ScanEye, Sprout, Sun, TextSearch, Trash2, Wifi,
} from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { Band, Fit, useInView } from "./shared";

/** One moment of a demo: where the pointer rests, whether it presses, and for how long. */
interface Beat {
  ms: number;
  at: [x: number, y: number];
  press?: boolean;
  /** The window fades out to hide the return to the start. */
  out?: boolean;
}

const RING = 2 * Math.PI * 22;

/** Plays its beats while in view. With reduced motion it holds the poster beat until played. */
function useBeats(beats: Beat[], poster: number) {
  const reduced = useHydratedReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const elapsed = useRef(0);
  const inView = useInView(stageRef, 0.35);
  const [beat, setBeat] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;

  useEffect(() => {
    if (paused || !inView) return;
    const total = beats.reduce((sum, item) => sum + item.ms, 0);
    let previous = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      elapsed.current = (elapsed.current + now - previous) % total;
      previous = now;
      let rest = elapsed.current;
      let index = 0;
      while (index < beats.length - 1 && rest >= beats[index].ms) rest -= beats[index++].ms;
      setBeat(index);
      ringRef.current?.setAttribute("stroke-dashoffset", String(RING * (1 - elapsed.current / total)));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [beats, inView, paused]);

  return {
    stageRef,
    ringRef,
    beat: reduced && choice === null ? poster : beat,
    paused,
    toggle: () => setChoice(!paused),
  };
}

function Demo({
  number,
  title,
  body,
  beats,
  poster,
  children,
}: {
  number: string;
  title: string;
  body: string;
  beats: Beat[];
  poster: number;
  children: (beat: number) => ReactNode;
}) {
  const { stageRef, ringRef, beat, paused, toggle } = useBeats(beats, poster);
  const { at, press, out } = beats[beat];
  const Icon = paused ? Play : Pause;

  return (
    <Band className="p-2">
      <div className="relative overflow-hidden rounded-xl bg-[var(--cv-stage)]">
        <div className="flex gap-5 px-6 pt-10 pb-2 @3xl:gap-6 @3xl:px-16 @3xl:pt-16 @3xl:pb-0">
          <span className="cv-mono text-[min(42px,calc(20.5px+2.44cqw))] leading-[1.05] font-[350] tracking-[-0.05em] text-[var(--cv-faint)]">
            {number}
          </span>
          <div>
            <h2 className="max-w-[725px] text-[min(42px,calc(20.5px+2.44cqw))] leading-[1.05] font-semibold tracking-[-0.05em]">
              {title}
            </h2>
            <p className="mt-5 max-w-[725px] text-lg leading-[1.375] text-[var(--cv-muted)] @3xl:text-xl @3xl:leading-[27.5px]">
              {body}
            </p>
          </div>
        </div>
        <div ref={stageRef} aria-hidden="true" className="select-none">
          <Fit width={1230} className="-mx-[4%] aspect-[1230/692] @3xl:mx-0">
            <div className={`relative h-[692px] transition-opacity duration-500 ${out ? "opacity-0" : ""}`}>
              {children(beat)}
              <div
                className="absolute top-0 left-0 transition-transform duration-700 ease-in-out"
                style={{ transform: `translate(${at[0]}px, ${at[1]}px)` }}
              >
                <span
                  className={`absolute -top-9 -left-9 h-[72px] w-[72px] rounded-full bg-[#8a8785] transition-[opacity,scale] duration-200 ${
                    press ? "scale-75 opacity-70" : "opacity-40"
                  }`}
                />
                <MousePointer2
                  className="absolute -top-0.5 -left-0.5 h-7 w-7 fill-black text-white drop-shadow"
                  strokeWidth={1.6}
                />
              </div>
            </div>
          </Fit>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={`${paused ? "Play" : "Pause"} demo: ${title}`}
          className="absolute right-3 bottom-3 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-[#1c1917]/60 text-white transition-colors hover:bg-[#1c1917]/80 @3xl:right-4 @3xl:bottom-4"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" fill="none" stroke="currentColor" strokeWidth="3">
            <circle cx="24" cy="24" r="22" opacity=".25" />
            <circle ref={ringRef} cx="24" cy="24" r="22" strokeDasharray={RING} strokeDashoffset={RING} />
          </svg>
          <Icon className="h-4 w-4 fill-current" strokeWidth={1} aria-hidden="true" />
        </button>
      </div>
    </Band>
  );
}

const WINDOW =
  "absolute overflow-hidden bg-[var(--cv-win)] text-[var(--cv-win-ink)] shadow-[inset_0_1px_0_var(--cv-win-line),var(--cv-win-shadow)]";
const PANEL = "absolute bg-[var(--cv-win-panel)]";
const MUTED = "text-[var(--cv-win-muted)]";
const BLUE = "bg-[#2c62d6] text-white";

function TitleBar({ back = false }: { back?: boolean }) {
  return (
    <div className={`flex h-9 items-center gap-2.5 px-3 ${MUTED}`}>
      {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
        <span key={color} className="h-[13px] w-[13px] rounded-full" style={{ background: color }} />
      ))}
      <PanelLeft className="ml-2 h-4 w-4" />
      <ArrowLeft className={`ml-5 h-3.5 w-3.5 ${back ? "" : "opacity-40"}`} />
      <ArrowRight className="ml-4 h-3.5 w-3.5 opacity-40" />
    </div>
  );
}

function AppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-[22%] bg-[#17120a] text-[#ffc65c] ${className}`}>
      <Sun className="h-[72%] w-[72%]" />
    </span>
  );
}

/* 01: inspect a failed webhook, replay it, get a 200. */

const INSPECT: Beat[] = [
  { ms: 1500, at: [470, 420] },
  { ms: 1300, at: [1046, 165] },
  { ms: 350, at: [1046, 165], press: true },
  { ms: 1500, at: [1046, 165] },
  { ms: 3000, at: [760, 330] },
  { ms: 600, at: [760, 330], out: true },
];

interface Request {
  time: string;
  status: number;
  note?: string;
  replay?: boolean;
}
const REPLAYED: Request = { time: "6 Aug 15:09:02", status: 200, note: "OK", replay: true };
const REQUESTS: Request[] = [
  { time: "6 Aug 15:08:19", status: 500, note: "Internal Server Error" },
  { time: "6 Aug 15:08:07", status: 200 },
  { time: "6 Aug 15:07:33", status: 200 },
  { time: "6 Aug 15:04:41", status: 500 },
  { time: "6 Aug 14:59:11", status: 200 },
  { time: "6 Aug 14:57:26", status: 200 },
];

function RequestRow({ request, selected }: { request: Request; selected: boolean }) {
  return (
    <div className={`relative h-[82px] rounded-lg px-3 pt-2.5 text-sm transition-colors ${selected ? BLUE : ""}`}>
      <p className="flex items-center gap-1.5 font-medium">
        POST {request.replay && <RotateCw className="h-3 w-3 opacity-70" />}
        <span className={`ml-auto font-normal ${selected ? "opacity-60" : "hidden"}`}>{request.note}</span>
        <span className={`mr-2 ${selected ? "" : "ml-auto"}`}>{request.status}</span>
      </p>
      <p className="mt-1">/webhooks/payments</p>
      <p className={`mt-1 text-xs ${selected ? "opacity-60" : MUTED}`}>{request.time}</p>
      <span
        className="absolute top-2 right-2 bottom-2 w-0.5"
        style={{ background: request.status === 200 ? "#2fb35c" : "#a678d8" }}
      />
    </div>
  );
}

const HEADERS = [
  ["Host", "payments.lumora.test"],
  ["Content-Type", "application/json"],
  ["User-Agent", "Payments/1.0"],
  ["X-Region", "ams"],
  ["X-Signature", "t=1786021691,v1=e206a8248a491b10304afaa7ab8e0a"],
  ["Content-Length", "1310"],
];

export function InspectDemo() {
  return (
    <Demo
      number="01"
      title="Catch webhooks and sign-in redirects"
      body="Point your payment or sign-in provider at a link that never changes, and see each delivery as it lands. When one fails, replay it from the inspector instead of triggering it again."
      beats={INSPECT}
      poster={4}
    >
      {(beat) => {
        const replayed = beat >= 3;
        const current = replayed ? REPLAYED : REQUESTS[0];
        return (
          <div className={`${WINDOW} top-[47px] left-[125px] h-[700px] w-[980px] rounded-2xl`}>
            <TitleBar />
            <div className={`${PANEL} top-9 left-1.5 h-[700px] w-[186px] rounded-t-xl px-3.5 pt-2 text-sm`}>
              <p className={`text-xs ${MUTED}`}>Projects</p>
              <div className={`mt-3 space-y-[17px] font-medium ${MUTED}`}>
                <p className="flex items-center gap-2.5"><AppIcon /> Lumora</p>
                <p className="flex items-center gap-2.5"><ScanEye className="h-5 w-5 p-0.5" /> Side project</p>
                <p className="flex items-center gap-2.5"><Sprout className="h-5 w-5 p-0.5 text-[#2fb35c]" /> Sandbox</p>
                <p className="flex items-center gap-2.5"><Plus className="h-5 w-5 p-0.5" /> Add project</p>
              </div>
              <p className={`absolute top-[568px] right-1 left-1 flex h-9 items-center gap-2.5 rounded-lg px-2.5 font-medium ${BLUE}`}>
                <TextSearch className="h-4 w-4" /> Inspector
              </p>
            </div>

            <div className={`${PANEL} top-9 left-[196px] h-[700px] w-[290px] rounded-t-xl px-2`}>
              <p className="flex items-center gap-4 px-3 pt-5 text-xl font-semibold tracking-[-0.02em]">
                Inspect traffic
                <ListFilter className={`ml-auto h-4 w-4 ${MUTED}`} />
                <Ellipsis className={`h-4 w-4 ${MUTED}`} />
              </p>
              <p className="mx-1 mt-4 flex h-[35px] items-center justify-between rounded-lg border border-[var(--cv-win-rule)] px-3 text-sm">
                payments.lumora.test <ChevronDown className="h-4 w-4" />
              </p>
              <div className="mt-3">
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    replayed ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <RequestRow request={REPLAYED} selected={replayed} />
                    <div className="h-1.5" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  {REQUESTS.map((request, index) => (
                    <RequestRow key={request.time} request={request} selected={!replayed && index === 0} />
                  ))}
                </div>
              </div>
            </div>

            <div className={`${PANEL} top-9 left-[490px] h-[700px] w-[486px] rounded-t-xl px-7`}>
              <p className="pt-5 text-2xl tracking-[-0.02em]">
                POST <span className={`font-light ${MUTED}`}>/webhooks/payments</span>
              </p>
              <p className={`mt-3 flex h-9 items-center text-[13px] ${MUTED}`}>
                <span>
                  From IP <span className="text-[var(--cv-win-ink)]">203.0.113.169</span> at{" "}
                  <span className="text-[var(--cv-win-ink)]">{current.time}</span>
                </span>
                <span className="ml-auto text-[var(--cv-win-ink)]">Copy as…</span>
                <span
                  className={`ml-4 rounded-md px-2.5 py-1 text-[var(--cv-win-ink)] transition-colors ${
                    beat === 2 ? "bg-[var(--cv-win-control)]" : ""
                  }`}
                >
                  Replay
                </span>
              </p>
              <p className="mt-6 flex items-center text-base font-medium">
                Response
                <span
                  className={`ml-auto rounded-full px-2.5 py-0.5 text-[13px] font-medium text-white transition-colors ${
                    replayed ? "bg-[#1f7a3d]" : "bg-[#7a4bb0]"
                  }`}
                >
                  {current.status} {current.note}
                </span>
              </p>
              <p className="mt-7 text-base font-medium">Headers</p>
              <dl className="mt-2 text-sm">
                {HEADERS.map(([name, value]) => (
                  <div key={name} className="flex border-t border-[var(--cv-win-rule)] py-2.5">
                    <dt className="w-[175px] shrink-0">{name}</dt>
                    <dd className={`min-w-0 break-words ${MUTED}`}>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-base font-medium">Body</p>
              <pre className="cv-mono -mx-2.5 mt-2.5 rounded-lg bg-[var(--cv-win-code)] px-3.5 py-3 text-[13px] leading-5">
                {"{\n"}
                <span className="text-[var(--cv-code-key)]">{'  "id"'}</span>:{" "}
                <span className="text-[var(--cv-code-string)]">&quot;evt_170332a9efb81c5bd8&quot;</span>
                {",\n"}
                <span className="text-[var(--cv-code-key)]">{'  "type"'}</span>:{" "}
                <span className="text-[var(--cv-code-string)]">&quot;invoice.paid&quot;</span>
                {",\n  …"}
              </pre>
            </div>
          </div>
        );
      }}
    </Demo>
  );
}

/* Shared by 02 and 03: one local service and the addresses that reach it. */

interface Address {
  name: string;
  suffix: string;
  local?: boolean;
  hidden?: boolean;
}

function Service({
  name,
  port,
  addresses,
  big = false,
  selected,
  open = false,
}: {
  name: string;
  port: number;
  addresses: Address[];
  big?: boolean;
  selected?: string;
  open?: boolean;
}) {
  const pill = `flex items-center justify-center rounded-full bg-[var(--cv-win-control)] ${MUTED} ${
    big ? "h-[30px] w-[52px] gap-1 [&_svg]:h-5 [&_svg]:w-5" : "h-6 w-10 gap-0.5 [&_svg]:h-4 [&_svg]:w-4"
  }`;
  return (
    <div className={`rounded-xl bg-[var(--cv-win-card)] ${big ? "text-[17px]" : "text-sm"}`}>
      <div className={`flex items-center border-b border-[var(--cv-win-rule)] ${big ? "h-[82px] px-5" : "h-16 px-4"}`}>
        <div>
          <p className="font-medium">{name}</p>
          <p className={`flex items-center gap-1 ${MUTED}`}>
            <CornerDownRight className="h-[1em] w-[1em]" /> http://localhost:{port}
          </p>
        </div>
        <div className="ml-auto flex gap-2.5">
          <span className={`${pill} ${open ? "!bg-[color-mix(in_srgb,var(--cv-win-control),var(--cv-win-ink)_16%)]" : ""}`}><Globe /><Plus className="!h-3.5 !w-3.5" /></span>
          <span className={pill}><Wifi /><Plus className="!h-3.5 !w-3.5" /></span>
          <span className={`${pill} ${big ? "!w-[30px]" : "!w-6"}`}><Ellipsis className="!h-4 !w-4" /></span>
        </div>
      </div>
      <div className={big ? "py-1.5" : "p-1.5"}>
        {addresses.map((address) => {
          const active = selected === address.name;
          const Icon = address.local ? Wifi : Globe;
          return (
            <div
              key={address.name}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                address.hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className={`flex items-center rounded-lg ${big ? "h-12 gap-3 px-5" : "h-9 gap-2.5 px-2.5"} ${active ? BLUE : ""}`}>
                  <Icon className={`${big ? "h-6 w-6" : "h-5 w-5"} ${active ? "" : "text-[#2fb35c]"}`} strokeWidth={1.6} />
                  <span>
                    <span className="font-medium">{address.name}</span>
                    <span className={active ? "opacity-70" : MUTED}>{address.suffix}</span>
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const APP: Address = { name: "app.lumora", suffix: ".local", local: true };
const API: Address[] = [
  { name: "api.lumora", suffix: ".local", local: true },
  { name: "api", suffix: ".lumora.test" },
];

/* 02: open the link menu and give the web service a public address. */

const SHARE: Beat[] = [
  { ms: 900, at: [620, 430] },
  { ms: 1000, at: [896, 280] },
  { ms: 300, at: [896, 280], press: true },
  { ms: 700, at: [896, 280] },
  { ms: 1300, at: [952, 374] },
  { ms: 300, at: [952, 374], press: true },
  { ms: 3400, at: [420, 440] },
  { ms: 600, at: [420, 440], out: true },
];

export function ShareDemo() {
  return (
    <Demo
      number="02"
      title="Show it before you ship it"
      body="Your agent built it and it runs on localhost. Send a real HTTPS link right now: no commit, no build to wait for and no host to sign up with."
      beats={SHARE}
      poster={4}
    >
      {(beat) => {
        const open = beat >= 3 && beat <= 5;
        return (
          <>
            <div className={`${WINDOW} top-[89px] -left-[200px] h-[660px] w-[1275px] rounded-[20px]`}>
              <ArrowRight className={`absolute top-4 left-[227px] h-4 w-4 opacity-50 ${MUTED}`} />
              <div className={`${PANEL} top-11 left-2 h-[640px] w-[263px] rounded-t-xl`}>
                <span className={`absolute top-[37px] right-2 h-[45px] w-[220px] rounded-lg ${BLUE}`} />
              </div>
              <div className={`${PANEL} top-11 left-[276px] h-[640px] w-[994px] rounded-t-xl px-5`}>
                <div className="flex h-[106px] items-center px-2.5">
                  <div>
                    <p className="flex items-center gap-2.5 text-[26px] font-semibold tracking-[-0.02em]">
                      <AppIcon className="h-[30px] w-[30px]" /> Lumora
                    </p>
                    <p className={`mt-1 text-[15px] ${MUTED}`}>~/.culvert/projects/lumora.yml</p>
                  </div>
                  <Plus className={`mb-5 ml-auto h-5 w-5 ${MUTED}`} />
                  <Ellipsis className={`mb-5 ml-6 h-5 w-5 ${MUTED}`} />
                </div>
                <div className="space-y-2.5">
                  <Service
                    big
                    name="web"
                    port={3000}
                    open={open}
                    selected={beat >= 6 ? "staging" : undefined}
                    addresses={[APP, { name: "staging", suffix: ".lumora.test", hidden: beat < 6 }]}
                  />
                  <Service big name="api" port={4000} addresses={API} />
                  <Service big name="webhooks" port={3000} addresses={[{ name: "payments", suffix: ".lumora.test" }]} />
                </div>
              </div>
            </div>
            <div
              className={`absolute top-[290px] left-[905px] w-[243px] origin-top-left rounded-xl border border-[var(--cv-win-line)]/60 bg-[var(--cv-win-panel)] p-1.5 text-base text-[var(--cv-win-ink)] shadow-[var(--cv-win-shadow)] transition-[opacity,scale] duration-200 ${
                open ? "" : "scale-95 opacity-0"
              }`}
            >
              <p className="flex h-[30px] items-center px-3">New public link</p>
              <p className="mx-3 my-1.5 border-t border-[var(--cv-win-rule)]" />
              <p className={`flex h-[30px] items-center px-3 opacity-70 ${MUTED}`}>On your domain</p>
              <p className={`flex h-[30px] items-center rounded-md px-3 ${beat >= 4 ? BLUE : ""}`}>staging.lumora.test</p>
              <p className="flex h-[30px] items-center px-3">preview.lumora.test</p>
              <p className={`flex h-[30px] items-center px-3 opacity-70 ${MUTED}`}>api.lumora.test (in use)</p>
              <p className="mx-3 my-1.5 border-t border-[var(--cv-win-rule)]" />
              <p className="flex h-[30px] items-center px-3">Refresh list</p>
              <p className="flex h-[30px] items-center px-3">Add a domain…</p>
            </div>
          </>
        );
      }}
    </Demo>
  );
}

/* 03: protect the link with a password. */

const PROTECT: Beat[] = [
  { ms: 900, at: [640, 480] },
  { ms: 1000, at: [980, 413] },
  { ms: 300, at: [980, 413], press: true },
  { ms: 700, at: [980, 413] },
  { ms: 1100, at: [980, 482] },
  { ms: 300, at: [980, 482], press: true },
  { ms: 3400, at: [1040, 560] },
  { ms: 600, at: [1040, 560], out: true },
];

export function ProtectDemo() {
  return (
    <Demo
      number="03"
      title="Share the link. Shut the lid."
      body="Publish a Snapshot and the same link answers with a static copy whenever your machine is offline. Add a password or a secret link, and it holds on your own domain while you sleep."
      beats={PROTECT}
      poster={6}
    >
      {(beat) => {
        const open = beat >= 3 && beat <= 5;
        const locked = beat >= 6;
        const setting = "flex h-11 items-center border-t border-[var(--cv-win-rule)] px-3";
        return (
          <div className={`${WINDOW} top-[46px] left-[125px] h-[700px] w-[980px] rounded-2xl`}>
            <TitleBar back />
            <div className={`${PANEL} top-9 left-1.5 flex h-[700px] w-[46px] flex-col items-center gap-5 rounded-t-xl pt-1.5 ${MUTED}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-lg ${BLUE}`}><AppIcon /></span>
              <ScanEye className="h-4 w-4" />
              <Sprout className="h-4 w-4 text-[#2fb35c]" />
              <Plus className="h-4 w-4" />
              <TextSearch className="absolute top-[572px] h-4 w-4" />
            </div>
            <div className={`${PANEL} top-9 left-14 h-[700px] w-[548px] rounded-t-xl px-4`}>
              <div className="flex h-[82px] items-center px-2">
                <div>
                  <p className="flex items-center gap-2 text-xl font-semibold tracking-[-0.02em]">
                    <AppIcon className="h-6 w-6" /> Lumora
                  </p>
                  <p className={`mt-1 text-xs ${MUTED}`}>~/.culvert/projects/lumora.yml</p>
                </div>
                <Plus className={`mb-4 ml-auto h-4 w-4 ${MUTED}`} />
                <Ellipsis className={`mb-4 ml-5 h-4 w-4 ${MUTED}`} />
              </div>
              <div className="space-y-2">
                <Service
                  name="web"
                  port={3000}
                  selected="staging"
                  addresses={[APP, { name: "staging", suffix: ".lumora.test" }, { name: "preview", suffix: ".lumora.test" }]}
                />
                <Service name="api" port={4000} addresses={API} />
                <Service name="webhooks" port={3000} addresses={[{ name: "payments", suffix: ".lumora.test" }]} />
              </div>
            </div>
            <div className={`${PANEL} top-9 left-[608px] h-[700px] w-[368px] rounded-t-xl px-2 text-sm`}>
              <p className="flex h-[62px] items-center gap-2.5 px-2 text-base">
                <Globe className="h-6 w-6 text-[#2fb35c]" strokeWidth={1.6} />
                <span>staging<span className={MUTED}>.lumora.test</span></span>
              </p>
              <div className={`mx-2 flex h-[26px] items-center divide-x divide-[var(--cv-win-rule)] rounded-md bg-[var(--cv-win-control)] text-[13px] ${MUTED}`}>
                <span className="flex flex-1 items-center justify-center gap-1.5"><Play className="h-3 w-3" /> Go live</span>
                <span className="flex flex-1 items-center justify-center gap-1.5"><ExternalLink className="h-3 w-3" /> Open</span>
                <span className="grid w-10 place-items-center"><Copy className="h-3 w-3" /></span>
                <span className="grid w-10 place-items-center"><TextSearch className="h-3 w-3" /></span>
                <span className="grid w-10 place-items-center"><Trash2 className="h-3 w-3" /></span>
              </div>
              <p className={`mx-2 mt-4 flex h-11 items-center gap-2 border-t border-[var(--cv-win-rule)] ${MUTED}`}>
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </p>
              <div className="rounded-xl bg-[var(--cv-win-card)]">
                <div className="h-[82px] px-3 pt-3">
                  <p className="font-medium">Access control</p>
                  <p className={`mt-1 text-xs leading-[17px] ${MUTED}`}>
                    Who can open this link and its Snapshot. Checked at the edge, before a request reaches you.
                  </p>
                </div>
                <p className={setting}>
                  <span className="w-[170px]">Status</span>
                  <span className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${locked ? "bg-[#2fb35c]" : "bg-[#d9a514]"}`} />
                    {locked ? "Password needed" : "Open to anyone"}
                  </span>
                </p>
                <p className={setting}>
                  <span className="w-[170px]">Policy</span> This link only <ChevronDown className={`ml-auto h-4 w-4 ${MUTED}`} />
                </p>
                <p className={`${setting} ${open ? "bg-[var(--cv-win-control)]" : ""}`}>
                  <span className="w-[170px]">Protection</span> {locked ? "Password" : "None (public)"}
                  <ChevronDown className={`ml-auto h-4 w-4 ${MUTED}`} />
                </p>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    locked ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className={setting}>
                      <span className="w-[170px]">Password</span>
                      <span className="cv-mono text-[13px]">quiet-otter-4417</span>
                      <Copy className={`ml-auto h-3.5 w-3.5 ${MUTED}`} />
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-[var(--cv-win-card)] px-3 py-3">
                <p className="flex items-center justify-between font-medium">
                  Advanced <ChevronDown className={`h-4 w-4 ${MUTED}`} />
                </p>
                <p className={`mt-1 text-xs ${MUTED}`}>Address and user agent rules</p>
              </div>
              <div
                className={`absolute top-[354px] left-[182px] w-[176px] rounded-lg border border-[var(--cv-win-line)]/60 bg-[var(--cv-win-panel)] p-1 shadow-[var(--cv-win-shadow)] transition-[opacity,scale] duration-200 ${
                  open ? "" : "scale-95 opacity-0"
                }`}
              >
                {["None (public)", "Password", "Secret link"].map((option, index) => (
                  <p key={option} className={`flex h-[30px] items-center rounded-md px-2.5 ${beat >= 4 && index === 1 ? BLUE : ""}`}>
                    {option}
                  </p>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    </Demo>
  );
}
