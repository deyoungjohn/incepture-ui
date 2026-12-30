"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Check, LoaderCircle, User } from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { ActionLink, StagePill } from "./shared";

const TASKS = [
  "Audit live campaigns",
  "Draft campaign brief",
  "Set goals, limits",
  "Fetch approved copy",
  "Request sign-off",
  "Send via Signal",
];

const PERSONAS = [
  {
    lines: ["Weekend hiker", "2 trips shared", "Sorts by price"],
    title: "Ridge walks from $90",
    body: "Short trails, early starts, and a bunk at the top.",
    action: "See trails",
    sky: "#f3c27b",
    land: ["#7a4a63", "#5b3656", "#3b2643", "#221a2c"],
  },
  {
    lines: ["Frequent flyer", "12 bookings", "Joined loyalty"],
    title: "Your suite is waiting",
    body: "Members check in early and leave late this month.",
    action: "Use points",
    sky: "#9db7f5",
    land: ["#3f5fae", "#2f4787", "#21305c", "#141b33"],
  },
  {
    lines: ["Family planner", "App installed", "Rated last stay"],
    title: "Find your canyon",
    body: "Quiet valleys, warm cabins, and easy walks for all ages.",
    action: "Book now",
    sky: "#6fc3c4",
    land: ["#d9823f", "#a94f3a", "#6d2f3c", "#2b1a22"],
  },
];

const START = { done: 2, persona: 2 };

function Landscape({ sky, land }: { sky: string; land: string[] }) {
  return (
    <svg viewBox="0 0 230 294" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="230" height="294" fill={sky} />
      <path d="M0 0h230v62C196 78 176 50 140 58 96 68 70 104 0 92z" fill={land[2]} />
      <path d="M0 0h230v34C180 52 150 22 108 40 70 56 44 74 0 66z" fill={land[3]} opacity=".75" />
      <path d="M0 116c38-22 66 14 104 2s70-46 126-26v202H0z" fill={land[0]} />
      <path d="M0 150c44-14 70 22 116 8s66-40 114-26v162H0z" fill={land[1]} />
      <path d="M0 136c50 8 74 44 124 34s64-32 106-26" fill="none" stroke={land[0]} strokeWidth="3" opacity=".8" />
      <path d="M0 178c48 0 78 34 128 22s62-26 102-22v116H0z" fill={land[2]} />
      <path d="M0 164c46 2 84 34 130 24s60-30 100-26" fill="none" stroke={land[0]} strokeWidth="2" opacity=".5" />
      <path d="M0 214c56-8 90 22 138 14s62-18 92-14v80H0z" fill={land[3]} />
    </svg>
  );
}

function PromptCard({ onRun, className = "h-[165px]" }: { onRun: () => void; className?: string }) {
  return (
    <div
      className={`flex flex-col justify-between rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-4 pt-2.5 shadow-[var(--ss-shadow)] ${className}`}
    >
      <p className="text-base leading-[20.7px] tracking-[-0.01em]">
        Find where repeat buyers drop off and launch campaigns that win them back
      </p>
      <button
        type="button"
        onClick={onRun}
        aria-label="Run the agent again"
        className="flex h-6 w-6 cursor-pointer items-center justify-center self-end rounded-[5px] bg-[var(--ss-cobalt)] text-white hover:bg-[var(--ss-cobalt-hover)]"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function TaskList({ done }: { done: number }) {
  return (
    <ul className="space-y-2">
      {TASKS.map((task, index) => {
        const complete = index < done;
        return (
          <li key={task} className="flex">
            <span
              className={`inline-flex h-[22.5px] items-center gap-1.5 rounded-full border-2 border-[var(--ss-line)] px-1.5 pr-2 font-mono text-[11px] whitespace-nowrap uppercase transition-colors ${
                complete ? "text-[var(--ss-ink)]" : "text-[var(--ss-faint)]"
              }`}
            >
              {complete ? (
                <Check className="h-3 w-3 stroke-[3.5] text-[var(--ss-link)]" aria-hidden="true" />
              ) : (
                <LoaderCircle className="ss-spin h-3 w-3 stroke-[3] text-[var(--ss-link)] opacity-70" aria-hidden="true" />
              )}
              {task}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function PersonaList({ active }: { active: number }) {
  return (
    <ul className="space-y-[26px] font-mono text-xs leading-[15.5px] uppercase">
      {PERSONAS.map((persona, index) => (
        <li
          key={persona.title}
          className={`flex gap-3 transition-colors duration-300 ${
            index === active ? "text-[var(--ss-ink)]" : "text-[var(--ss-faint)]"
          }`}
        >
          <User
            className={`mt-0.5 h-2.5 w-2.5 shrink-0 fill-current ${index === active ? "text-[var(--ss-link)]" : ""}`}
            aria-hidden="true"
          />
          <span>
            {persona.lines.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

function VariantCard({ active }: { active: number }) {
  const persona = PERSONAS[active];
  return (
    <div className="relative h-[294px] rounded-xl shadow-[var(--ss-shadow)] @5xl:shadow-[0_34px_10px_-6px_rgb(0_0_0_/_0.75),0_90px_60px_-20px_rgb(35_35_20_/_0.4)]">
      <div className="absolute inset-0 overflow-hidden rounded-xl text-[#efefe3]">
        <Landscape sky={persona.sky} land={persona.land} />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-transparent" />
        <div className="absolute inset-x-4 bottom-4">
          <p className="text-[19px] leading-tight tracking-[-0.03em] whitespace-nowrap">{persona.title}</p>
          <p className="mt-2 text-[10.5px] leading-[13px]">{persona.body}</p>
          <span className="mt-2.5 inline-flex h-[30px] items-center rounded-md bg-white/20 px-3 text-[13px]">
            {persona.action}
          </span>
        </div>
      </div>
    </div>
  );
}

const STAGES = ["Ask agent", "Agent workflow", "Decisioning", "Personal variant"];
const STAGE_CARD =
  "flex h-full items-center justify-center rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-5 shadow-[var(--ss-shadow)]";

/** Narrow layouts show the stages one at a time, in a row that scrolls and snaps. */
function StageCarousel({ children }: { children: ReactNode[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const track = () => {
    const element = trackRef.current;
    if (!element) return;
    const distance = element.scrollWidth - element.clientWidth;
    if (distance > 0) setCurrent(Math.round((element.scrollLeft / distance) * (STAGES.length - 1)));
  };
  const show = (index: number) => {
    const element = trackRef.current;
    element?.scrollTo({ left: ((element.scrollWidth - element.clientWidth) * index) / (STAGES.length - 1) });
  };

  return (
    <div className="pb-10 @5xl:hidden" role="region" aria-roledescription="carousel" aria-label="How it works">
      <ul
        ref={trackRef}
        onScroll={track}
        tabIndex={0}
        aria-label="Stages"
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-20 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {STAGES.map((stage, index) => (
          <li
            key={stage}
            aria-label={`${index + 1} of ${STAGES.length}`}
            className="relative w-full shrink-0 snap-start snap-always px-5 @3xl:w-1/2"
          >
            <span className="absolute inset-x-0 top-[13px] border-t-2 border-[var(--ss-cobalt)]" />
            <StagePill className="relative">{stage}</StagePill>
            <div className="mt-5 h-[294px]">{children[index]}</div>
          </li>
        ))}
      </ul>
      <div className="-mt-6 flex justify-center gap-1 @3xl:hidden">
        {STAGES.map((stage, index) => (
          <button
            key={stage}
            type="button"
            onClick={() => show(index)}
            aria-label={`Show ${stage}`}
            aria-current={index === current ? "true" : undefined}
            className="flex h-8 min-w-8 cursor-pointer items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-[width,background-color] ${
                index === current ? "w-6 bg-[var(--ss-link)]" : "w-2 bg-[#8f8f86]"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero({ paused }: { paused: boolean }) {
  const reduceMotion = useHydratedReducedMotion();
  const [stage, setStage] = useState(START);

  // Plays once: the agent finishes its list while each audience gets its own variant.
  useEffect(() => {
    if (paused || reduceMotion || stage.done >= TASKS.length) return;
    const timer = setTimeout(() => {
      setStage((current) => ({ done: current.done + 1, persona: (current.persona + 1) % PERSONAS.length }));
    }, 1200);
    return () => clearTimeout(timer);
  }, [paused, reduceMotion, stage]);

  const run = () => setStage(reduceMotion ? { done: TASKS.length, persona: 2 } : { done: 0, persona: 1 });
  const line = "absolute border-[var(--ss-cobalt)]";

  return (
    <section className="relative border-b border-[var(--ss-line)]">
      {/* Wide layout: one stepped line joins the four stages. */}
      <div className="ss-wrap relative hidden @5xl:block">
        <div className="relative h-[440px]">
          <span className={`${line} top-[53px] right-full mr-[-242px] w-[100cqw] border-t-2`} />
          <span className={`${line} top-[53px] left-[241px] h-[35px] w-[26px] rounded-tr-[24px] border-t-2 border-r-2`} />
          <span className={`${line} top-[87px] left-[265px] h-[35px] w-[26px] rounded-bl-[24px] border-b-2 border-l-2`} />
          <span className={`${line} top-[120px] left-[290px] w-[100cqw] border-t-2`} />

          <div className="absolute top-10 left-0 w-48">
            <StagePill>Ask agent</StagePill>
            <div className="mt-[25px]">
              <PromptCard onRun={run} />
            </div>
          </div>
          <div className="absolute top-[108px] left-[39.33%]">
            <StagePill>Agent workflow</StagePill>
            <div className="mt-[19px]">
              <TaskList done={stage.done} />
            </div>
          </div>
          <div className="absolute top-[108px] left-[max(58%,min(60%,100%-480px))]">
            <StagePill>Decisioning</StagePill>
            <div className="mt-[25px] pl-3">
              <PersonaList active={stage.persona} />
            </div>
          </div>
          <div className="absolute top-[108px] right-0 w-[230px]">
            <StagePill>Personal variant</StagePill>
            <div className="mt-[19px]">
              <VariantCard active={stage.persona} />
            </div>
          </div>
        </div>
      </div>

      <div className="ss-wrap relative pt-10 pb-10 @5xl:pt-0 @5xl:pb-[58px]">
        <h1 className="ss-display">
          Every signal,
          <br />
          answered
        </h1>
        <p className="mt-5 max-w-[520px] text-lg leading-6 tracking-[-0.01em] @5xl:mt-[42px] @5xl:text-xl @5xl:leading-[26px]">
          Signal is the decisioning platform that runs campaigns across your tools and gives each customer
          the message meant for them.
        </p>
        <div className="mt-6 flex flex-col gap-2 @3xl:flex-row @3xl:gap-4 @5xl:mt-[42px]">
          <ActionLink href="#cta" tone="cobalt">
            Request a Demo
          </ActionLink>
          <ActionLink href="#workflow" tone="plain">
            See how it works
          </ActionLink>
        </div>
      </div>

      <StageCarousel>
        <PromptCard onRun={run} className="h-full" />
        <div className={STAGE_CARD}>
          <TaskList done={stage.done} />
        </div>
        <div className={STAGE_CARD}>
          <PersonaList active={stage.persona} />
        </div>
        <VariantCard active={stage.persona} />
      </StageCarousel>
    </section>
  );
}
