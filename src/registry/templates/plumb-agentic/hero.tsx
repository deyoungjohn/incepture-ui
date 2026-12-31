"use client";

import { useState, type ReactNode } from "react";
import { ArrowUp, Briefcase, CalendarDays, ChevronRight, House, PanelLeft, Paperclip, Pause, Play } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ActionLink, Brand, Fit, Mark, Weight } from "./shared";

const NAV = [
  ["How It Works", "#how"],
  ["Why Plumb", "#why"],
  ["Use Cases", "#roles"],
  ["Results", "#results"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--pl-line)] bg-[var(--pl-canvas)]">
      <div className="flex h-[57px] items-center px-4 @5xl:h-[68px] @5xl:px-5">
        <a href="#top" aria-label="Plumb home">
          <Brand />
        </a>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-[54%] items-center text-base font-medium tracking-[-0.02em] @5xl:flex">
          {NAV.map(([label, href], index) => (
            <span key={href} className="flex items-center">
              {index > 0 && <span className="mx-4 h-3.5 w-3.5 rounded-full bg-[var(--pl-ghost)] opacity-60 @6xl:mx-6" />}
              <a href={href} className="whitespace-nowrap transition-colors hover:text-[var(--pl-link)]">
                {label}
              </a>
            </span>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 @3xl:gap-2 @5xl:gap-4">
          <ThemeToggle className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--pl-ink)] transition-colors hover:text-[var(--pl-link)]" />
          <a href="#start" className="hidden text-base font-medium tracking-[-0.01em] hover:text-[var(--pl-link)] @5xl:block">
            Sign in
          </a>
          <a
            href="#start"
            className="flex h-8 w-[min(109px,31cqw)] items-center justify-center border border-[var(--pl-blue)] text-[13px] font-medium whitespace-nowrap transition-colors hover:bg-[var(--pl-blue)] hover:text-white @5xl:h-10 @5xl:w-40 @5xl:text-base"
          >
            Book a Demo
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="pl-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 @5xl:hidden"
          >
            <span className={`h-px w-6 bg-[var(--pl-link)] transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-[var(--pl-link)] transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <nav
        id="pl-menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-[var(--pl-line)] bg-[var(--pl-canvas)] px-5 pb-4 @5xl:hidden"
      >
        {[...NAV, ["Sign in", "#start"]].map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setOpen(false)}
            className="block border-b border-[var(--pl-line-soft)] py-3 text-2xl font-medium tracking-[-0.03em] last:border-0"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

const REPORTS = [
  ["Team health report", "10 reports", "1m ago"],
  ["Weekly status report", "20 reports", "2h ago"],
  ["Daily standup", "10 reports", "5h ago"],
  ["Brief: export flow", "10 reports", "7d ago"],
];

const PROGRAMS: [title: string, body: string][] = [
  ["Sign-in modernization", "Moving to one identity provider, merging old accounts and rolling out passkeys to staff and customers"],
  ["Build speed", "Cutting pipeline times, improving local environments and removing flaky tests across all"],
  ["API reliability", "Tightening response targets, rate limits and the retirement plan for older public endpoints."],
  ["Access review rollout", ""],
  ["Fewer incidents", ""],
];

const PILL = "absolute flex items-center justify-center border border-[var(--pl-win-line)] text-[11px] font-medium";

function AppWindow() {
  return (
    <div className="relative h-full border border-[var(--pl-line)] bg-[var(--pl-win)]">
      <div className="flex h-[31px] items-center gap-2.5 border-b border-[var(--pl-line)] bg-[var(--pl-canvas)] px-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-[var(--pl-ghost)]" />
        ))}
      </div>
      <div className="absolute top-[31px] bottom-0 left-0 w-[54px] bg-[var(--pl-win-side)] text-[var(--pl-muted)]">
        <PanelLeft className="absolute top-8 left-[18px] h-4 w-4" />
        <House className="absolute top-[92px] left-[18px] h-4 w-4" />
        <CalendarDays className="absolute top-[133px] left-[18px] h-4 w-4" />
        <span className="absolute bottom-3 left-3 grid h-7 w-7 place-items-center rounded-full bg-[#dcd6ca] text-xs font-medium text-[#282828]">
          MO
        </span>
      </div>

      <p className="absolute top-[76px] left-[107px] text-[22px] leading-6 font-semibold tracking-[-0.03em]">
        Good morning, <span className="text-[var(--pl-link)]">Marit</span>
      </p>
      <p className="absolute top-[136px] left-[107px] flex items-center gap-1 text-lg leading-6 font-medium">
        Recent reports <ChevronRight className="mt-1 h-5 w-5" />
      </p>
      <span className={`${PILL} top-[126px] right-[57px] h-[29px] w-[84px]`}>New report</span>

      {REPORTS.map(([title, count, age], index) => (
        <div
          key={title}
          className="absolute top-[171px] h-[124px] w-[183px] overflow-hidden border border-[var(--pl-win-line)]"
          style={{ left: 107 + index * 203 }}
        >
          <span className="absolute top-[14px] left-[33px] h-16 w-[128px] rotate-6 bg-[var(--pl-win-paper)] opacity-40" />
          <span className="absolute top-[19px] left-[22px] h-16 w-[129px] bg-[var(--pl-win-paper)]" />
          <Folder title={title} count={count} age={age} />
        </div>
      ))}
      <div
        className="absolute top-[171px] h-[124px] w-[183px] border border-[var(--pl-win-line)]"
        style={{ left: 107 + 4 * 203 }}
      >
        <Folder title="Brief: search ranking for the help center" count="Created Feb 6" tall />
      </div>

      <p className="absolute top-[359px] left-[103px] text-lg leading-6 font-medium text-[var(--pl-body)]">Active programs</p>
      <span className={`${PILL} top-[357px] right-[57px] h-[29px] w-[101px]`}>+ New program</span>

      {PROGRAMS.map(([title, body], index) => (
        <div
          key={title}
          className="absolute h-40 w-[318px] border border-[var(--pl-win-line)]/50 bg-[var(--pl-win-card)] px-[18px]"
          style={{ left: 108 + (index % 3) * 338, top: index < 3 ? 415 : 596 }}
        >
          <span className="pl-mono mt-[19px] flex h-[23px] w-[82px] items-center justify-center gap-1.5 border border-[var(--pl-line)] text-[10px] font-medium">
            <Briefcase className="h-2.5 w-2.5" /> Program
          </span>
          <ChevronRight className="absolute top-6 right-5 h-3.5 w-3.5" />
          <p className="mt-[42px] text-sm leading-[18px] font-semibold tracking-[-0.02em]">{title}</p>
          <p className="mt-1.5 text-[11px] leading-4 text-[var(--pl-muted)]">{body}</p>
        </div>
      ))}

      <div className="absolute bottom-[18px] left-[432px] flex h-[43px] w-[346px] items-center border border-[var(--pl-line)] bg-[var(--pl-win-paper)]/60 px-3 text-xs backdrop-blur-[3px]">
        Ask Plumb anything
        <Paperclip className="ml-auto h-3 w-3" />
        <span className="ml-2.5 grid h-[18px] w-[18px] place-items-center rounded-full bg-[var(--pl-blue)] text-white">
          <ArrowUp className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

function Folder({ title, count, age, tall = false }: { title: string; count: string; age?: string; tall?: boolean }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 ${tall ? "h-[92px]" : "h-[72px]"}`}>
      <svg viewBox="0 0 183 92" className="absolute top-0 left-0 h-[92px] w-[183px]" fill="var(--pl-win-folder)">
        <path d="M0 0h50l14 8h119v84H0z" />
      </svg>
      <div className={`relative flex h-full flex-col px-3 ${tall ? "pt-6" : "pt-[27px]"}`}>
        <p className="text-[12.5px] leading-[15px] font-semibold tracking-[-0.01em]">{title}</p>
        <p className={`flex justify-between text-[10px] leading-4 text-[var(--pl-muted)] ${tall ? "mt-1.5" : "mt-0.5"}`}>
          {count} <span>{age}</span>
        </p>
      </div>
    </div>
  );
}

const TEAMS: ReactNode[] = [
  <svg key="a" viewBox="0 0 40 40" className="h-9 w-9" fill="currentColor" role="img" aria-label="Halden">
    <path d="M20 2 36 34H26L20 20 14 34H4z" />
  </svg>,
  <span key="b" className="text-[28px] font-bold tracking-[-0.06em] lowercase">nimbo</span>,
  <svg key="c" viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="6" role="img" aria-label="Orbel">
    <circle cx="17" cy="25" r="10" />
    <path d="M27 25V4c1 6 4 9 10 10" />
  </svg>,
  <span key="d" className="text-[27px] font-medium tracking-[-0.05em]">Lodestar</span>,
  <span key="e" className="text-[31px] font-semibold tracking-[-0.09em] lowercase">crux</span>,
  <span key="f" className="flex items-center gap-1.5 text-lg font-semibold tracking-[-0.03em]">
    <span className="grid grid-cols-2 gap-0.5">
      {[0, 1, 2, 3].map((tile) => (
        <span key={tile} className="h-2.5 w-2.5 bg-current" />
      ))}
    </span>
    Fieldstone
  </span>,
  <span key="g" className="font-serif text-[22px] tracking-[-0.03em]">Wren College</span>,
];

export function Hero({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  const Icon = paused ? Play : Pause;
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-3 w-px bg-[var(--pl-line-soft)] @5xl:left-[50px]" />
        <div className="absolute inset-y-0 left-[22px] w-px bg-[var(--pl-line)]/60 @5xl:left-[60px]" />
        <div className="absolute inset-y-0 right-[60px] hidden w-px bg-[var(--pl-line)]/60 @5xl:block" />
        <Weight className="top-0 left-5 h-20 @5xl:left-[58px]" travel={390} time={11} />
        <div className="relative px-10 pt-[46px] pb-[50px] text-center @5xl:pt-[92px] @5xl:pb-[90px]">
          <h1 className="flex items-center justify-center gap-2 text-[min(104px,calc(12px+7.2cqw))] leading-none font-[550] tracking-[-0.035em] whitespace-nowrap @5xl:gap-6">
            <Mark className="h-[0.85em] w-[0.85em]" />
            Agentic PMO
          </h1>
          <p className="mx-auto mt-8 max-w-[250px] text-base leading-6 tracking-[-0.02em] text-[var(--pl-body)] @3xl:max-w-none @5xl:mt-[57px] @5xl:text-2xl">
            Shared agents that remember every program, for managers
          </p>
          <div className="mx-auto mt-14 grid max-w-[672px] gap-2.5 @3xl:grid-cols-2 @3xl:gap-5 @5xl:mt-16">
            <ActionLink href="#start" tone="blue">Book a Demo</ActionLink>
            <ActionLink href="#start" tone="outline">Sign in</ActionLink>
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden border-y border-[var(--pl-line)] px-[22px] @5xl:px-[60px]">
        <div className="pl-rails absolute inset-0 [--pl-pitch:10.4px]" />
        <Weight className="top-6 left-[8px] h-12 @5xl:left-[18px] @5xl:h-28" travel={130} time={10} />
        <Weight blue className="top-[40%] right-[8px] h-6 @5xl:right-[16px] @5xl:h-24" travel={60} time={8} delay={4} />
        <Fit width={1160} height={709} className="relative -my-px">
          <AppWindow />
        </Fit>
      </div>

      <section
        aria-label="Background"
        className="relative border-b border-[var(--pl-line)] py-8 @5xl:flex @5xl:h-[117px] @5xl:items-center @5xl:px-10 @5xl:py-0"
      >
        <p className="pl-mono text-center text-[13px] text-[var(--pl-muted)] @5xl:shrink-0 @5xl:text-base @5xl:whitespace-nowrap">
          Built by a team from:
        </p>
        <div className="mt-3 overflow-hidden text-[var(--pl-muted)] motion-reduce:overflow-x-auto @5xl:mt-0 @5xl:ml-14 @5xl:flex-1">
          <div className="pl-marquee flex w-max @5xl:w-full @5xl:animate-none">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className={`flex h-11 items-center gap-10 pr-10 @5xl:w-full @5xl:justify-between @5xl:gap-4 @5xl:pr-0 ${copy ? "@5xl:hidden" : ""}`}
              >
                {TEAMS.map((logo, index) => (
                  <li key={index} className="whitespace-nowrap">
                    {logo}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-label={paused ? "Play page motion" : "Pause page motion"}
          className="absolute top-1.5 right-2 grid h-8 w-8 cursor-pointer place-items-center text-[var(--pl-muted)] transition-colors hover:text-[var(--pl-ink)] motion-reduce:hidden"
        >
          <Icon className="h-3 w-3 fill-current" aria-hidden="true" />
        </button>
      </section>
    </>
  );
}
