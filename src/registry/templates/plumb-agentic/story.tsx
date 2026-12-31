import type { ReactNode } from "react";
import { Check, CircleDot, Code, Mail, MessageSquare, SquarePen, Ticket, X } from "lucide-react";
import { ActionLink, Eyebrow, Fit, H2, Scan, Weight } from "./shared";

const CURVES: { path: string; tip: [number, number, number]; color: string }[] = [
  { path: "M0 261H80C330 261 480 190 577 14", tip: [580, 10, -62], color: "var(--pl-ink)" },
  { path: "M0 281H90C340 281 500 230 576 158", tip: [580, 154, -45], color: "var(--pl-link)" },
  { path: "M0 302H110C340 302 460 288 575 254", tip: [580, 252, -18], color: "var(--pl-ghost)" },
];

export function Bottleneck() {
  return (
    <section
      id="why"
      className="grid scroll-mt-16 gap-10 px-5 pt-20 pb-[60px] @5xl:grid-cols-2 @5xl:gap-x-10 @5xl:px-10 @5xl:pt-[158px] @5xl:pb-[160px]"
    >
      <div>
        <Eyebrow>The bottleneck moved</Eyebrow>
        <h2 className={`mt-4 @5xl:mt-7 @5xl:max-w-[540px] ${H2}`}>Agents sped up output. Alignment couldn&apos;t keep up.</h2>
        <p className="mt-9 max-w-[400px] text-base leading-6 tracking-[-0.02em] text-[var(--pl-body)] @5xl:mt-[72px] @5xl:text-xl @5xl:leading-[30px]">
          Engineering teams ship more code, make more decisions and juggle more moving parts than ever. Writing software
          is no longer the slow part.
        </p>
      </div>
      <figure className="relative @5xl:pt-1">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 aspect-[580/303] [background:repeating-linear-gradient(90deg,var(--pl-line-soft)_0_1px,transparent_1px_5%)] opacity-60"
        />
        <p className="pl-mono absolute top-0 left-0 max-w-[190px] bg-[var(--pl-canvas)] pr-3 pb-2 text-[8.5px] leading-[1.1] font-medium @3xl:max-w-[228px] @3xl:text-xs">
          What counts now is knowing what changed, why, who owns it and where to look next. Plumb keeps teams level as
          work piles up.
        </p>
        <svg viewBox="0 0 582 303" className="relative w-full overflow-visible" fill="none" role="img" aria-label="Agent output climbs steeply. Coordination without Plumb stays nearly flat, while coordination with Plumb climbs ahead of output.">
          {CURVES.map(({ path, tip, color }) => (
            <g key={path}>
              <path d={path} pathLength="1" className="pl-draw" stroke={color} strokeWidth="1.4" />
              <path d="M0 0-7-3.5v7z" transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} fill={color} />
            </g>
          ))}
        </svg>
        <figcaption className="pl-mono mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[8.5px] font-medium @3xl:mt-5 @3xl:gap-x-8 @3xl:text-[11px]">
          {[
            ["Agent coordination", "var(--pl-muted)"],
            ["Agent output", "var(--pl-link)"],
            ["Plumb coordination", "var(--pl-ink)"],
          ].map(([label, color]) => (
            <span key={label} className="flex items-center gap-1.5" style={{ color }}>
              <span className="h-2.5 w-2.5 rounded-full bg-current" /> {label}
            </span>
          ))}
        </figcaption>
      </figure>
    </section>
  );
}

const line = (x: number, y1: number, y2: number) => `M${x} ${y1}V${y2}`;
const BLUE = "var(--pl-blue)";

const STEPS: { title: string; body: string; art: ReactNode }[] = [
  {
    title: "Connect your tools",
    body: "Link chat, tickets, code, meetings, documents and email. Plumb starts reading straight away.",
    art: (
      <>
        <path d="M2 2v76M76 2v76M2 40h25M51 40h25M20 2v25h7M57 2v25h-6M20 78V53h7M57 78V53h-6M39 2v25M39 53v25M32 33h14v14H32z" />
        <path d="M20 58v11" strokeWidth="7" />
        <path d="M76 50v19" strokeWidth="7" stroke={BLUE} />
      </>
    ),
  },
  {
    title: "Plumb spots your programs",
    body: "It follows the threads between tools and shows the work already under way. You name it, own it and choose who sees it.",
    art: (
      <>
        <path d="M2 40C26 5 68 5 92 40 68 75 26 75 2 40z" />
        <path d={[line(10, 36, 44), line(19, 30, 52), line(28, 24, 56), line(37, 20, 60), line(47, 18, 62), line(56, 20, 60), line(65, 24, 56), line(75, 30, 50), line(84, 36, 44)].join("")} />
        <path d="M56 20v9" strokeWidth="6" />
      </>
    ),
  },
  {
    title: "Each program gets a memory",
    body: "Decisions, risks, owners and history stay up to date on their own as the work moves.",
    art: (
      <>
        <path d="M17 10h61v61H17z" />
        <path d={[27, 35, 43, 51, 59, 67].map((x) => line(x, 21, 60) + line(x, 2, 10) + line(x, 71, 79)).join("")} />
        <path d={[21, 29, 37, 45, 53, 61].map((y) => `M9 ${y}h8M78 ${y}h8`).join("")} />
        <path d="M43 2v8M43 71v8M59 71v8M78 53h8" stroke={BLUE} />
        <path d="M51 46v14" strokeWidth="6" />
      </>
    ),
  },
  {
    title: "Ask, report and follow up",
    body: "Question any program, send updates on schedule and turn meetings into next steps.",
    art: (
      <>
        <path d="M16 14h51v61H16zM27 14V3h51v61H67" />
        <path d={[27, 33, 39, 45, 51, 57].map((x) => line(x, 24, 65)).join("")} />
        <path d="M16 57v18" strokeWidth="6" />
        <path d="M67 57v18M27 2v4" strokeWidth="6" stroke={BLUE} />
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-[var(--pl-band)]">
      <div className="pl-rails h-[30px] [--pl-pitch:11px] [--pl-rail:var(--pl-line)]" aria-hidden="true" />
      <div className="px-2 pt-[86px] pb-[60px] text-center @5xl:pt-32 @5xl:pb-[72px]">
        <Eyebrow>How it works</Eyebrow>
        <h2 className={`mt-4 @5xl:mt-7 ${H2}`}>
          Connect your tools.
          <br />
          Plumb does the rest.
        </h2>
      </div>
      <ol className="grid border-t border-[var(--pl-line)] @3xl:grid-cols-2 @5xl:min-h-[399px] @5xl:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className={`border-b border-[var(--pl-line)] px-4 pt-8 pb-8 @3xl:px-8 @5xl:pt-[54px] ${
              index % 2 ? "@3xl:border-l" : ""
            } ${index ? "@5xl:border-l" : ""}`}
          >
            <svg viewBox="0 0 94 80" className="h-20 w-[94px]" fill="none" stroke="var(--pl-art)" strokeWidth="2" aria-hidden="true">
              {step.art}
            </svg>
            <h3 className="mt-9 text-2xl leading-[29px] font-medium tracking-[-0.03em]">{step.title}</h3>
            <p className="mt-3 text-base leading-6 tracking-[-0.02em] text-[var(--pl-muted)]">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const TINY = "pl-mono text-[8px] font-medium tracking-[0.06em]";
const FAINT = "text-[var(--pl-muted)]";

function Readme() {
  return (
    <div className="flex h-full flex-col px-3 pt-3 pb-3 text-[10px] leading-[17px] tracking-[-0.01em]">
      <p className="flex items-center justify-between text-[15px] leading-[18px] font-semibold">
        Program notes <SquarePen className="h-3.5 w-3.5" />
      </p>
      <p className={`${TINY} mt-5 ${FAINT}`}>Standing context</p>
      <p className="text-[var(--pl-body)]">
        Moving old sign-in flows to <b>one provider</b>, merging duplicate accounts and rolling out <b>passkeys</b> to
        staff and customers. Shared by Platform, Security and Product.
      </p>
      <p className={`${TINY} mt-3 ${FAINT}`}>Agent instructions</p>
      <div className="border border-[var(--pl-line)] px-2.5 py-1.5 leading-[15px]">
        <p className={TINY}>Security review agent</p>
        <p className="text-[var(--pl-body)]">
          Watch code, tickets and chat for policy drift. Flag changes to sign-in that nobody reviewed and send access
          questions to @noor.
        </p>
      </div>
      <p className={`${TINY} mt-auto flex justify-between ${FAINT}`}>
        <span>readme.md · next-steps.md</span> <span>Updated 2h ago</span>
      </p>
    </div>
  );
}

function Loops() {
  const row = "flex items-center justify-between text-[10px] leading-[15px]";
  const state = `${TINY} flex items-center gap-1.5 text-[var(--pl-link)]`;
  const dot = <span className="h-1.5 w-1.5 rounded-full bg-current" />;
  return (
    <div className="flex h-full flex-col gap-2 bg-[var(--pl-card)]">
      <div className="h-[74px] bg-[var(--pl-win)] px-3 pt-2">
        <p className="flex items-center justify-between text-[13px] leading-[18px] font-semibold">
          Weekly sign-in digest
          <span className={`${state} border border-[var(--pl-blue)] px-1.5`}>{dot} Running</span>
        </p>
        <p className={`${TINY} mt-2 flex items-center gap-2.5 ${FAINT}`}>
          Watches <Mail className="h-2.5 w-2.5" /> 9 <Code className="h-2.5 w-2.5" /> 1 <MessageSquare className="h-2.5 w-2.5" /> 7{" "}
          <Ticket className="h-2.5 w-2.5" /> 2
        </p>
        <span className="mt-2.5 block h-px bg-[var(--pl-win-line)]">
          <span className="pl-grow block h-px w-1/2 bg-[var(--pl-blue)]" />
        </span>
      </div>
      <div className="h-[98px] bg-[var(--pl-win)] px-3 pt-2">
        <p className="mb-2 flex items-center justify-between border-b border-[var(--pl-win-line)] pb-2 text-[13px] leading-[18px] font-semibold">
          Test cases <span className={state}>{dot} Live</span>
        </p>
        <p className={row}><span className={FAINT}>Changes · auth service</span><span className={state}><Check className="h-2.5 w-2.5" /> 12s ago</span></p>
        <p className={row}><span className={FAINT}>Expired session check</span><span className={state}><Check className="h-2.5 w-2.5" /> 3 passed</span></p>
        <p className={row}><span className={FAINT}>Review task → @noor</span><span className={state}>{dot} Running</span></p>
      </div>
      <div className="flex-1 bg-[var(--pl-win)] px-3 pt-2">
        <p className="mb-2 flex items-center justify-between border-b border-[var(--pl-win-line)] pb-2 text-[13px] leading-[18px] font-semibold">
          Launch readiness <span className={`${TINY} ${FAINT}`}>Weekly</span>
        </p>
        <p className={row}><span className={FAINT}>8 launch checks</span><span className={state}><Check className="h-2.5 w-2.5" /> Mon 09:00</span></p>
        <p className={row}><span className={FAINT}>Blockers · urgent only</span><span className={`${state} !text-[var(--pl-red)]`}><X className="h-2.5 w-2.5" /> 2 failing</span></p>
        <p className={row}><span className={FAINT}>Escalate → program lead</span><span className={`${state} !text-[var(--pl-muted)]`}>{dot} Queued</span></p>
      </div>
    </div>
  );
}

const AGENTS = [
  ["Marit's code agent", "Security"],
  ["Idris's terminal agent", "Report"],
  ["Lena's review agent", "Monitoring"],
  ["Tomas's code agent", "Releases"],
  ["Noor's ticket agent", "Tickets"],
];

function Governance() {
  return (
    <div className="h-full px-3 pt-3 text-[10px]">
      <p className="flex items-center gap-2 border-b border-[var(--pl-win-line)] pb-2.5 text-[15px] leading-[18px] font-semibold">
        Agents
        <span className={`${TINY} ml-auto text-[var(--pl-link)]`}>Instructions</span>
        <span className={`${TINY} border border-[var(--pl-ink)] px-1.5 py-0.5`}>Invite</span>
      </p>
      <ul className="mt-3">
        {AGENTS.map(([name, scope], index) => {
          const idle = index === AGENTS.length - 1;
          return (
            <li key={name} className="flex h-[26.5px] items-center border-b border-[var(--pl-win-line)] last:border-0">
              <span className={`mr-2 h-1 w-1 rounded-full ${idle ? "bg-[var(--pl-amber)]" : "bg-[var(--pl-blue)]"}`} />
              <span className={TINY}>{name}</span>
              <span className={`ml-auto ${FAINT}`}>{scope}</span>
              <span className={`ml-2 w-9 py-0.5 text-center text-[9px] ${idle ? `bg-[var(--pl-win-card)] ${FAINT}` : "bg-[var(--pl-blue)]/20 text-[var(--pl-link)]"}`}>
                {idle ? "Idle" : "Active"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={`${TINY} mt-5 flex gap-2 border border-[var(--pl-win-line)] bg-[var(--pl-win-card)] px-3 py-2 leading-[13px] ${FAINT}`}>
        <CircleDot className="h-2.5 w-2.5 shrink-0" />
        Agents only see the sources linked to their program. Writing needs a separate grant.
      </p>
    </div>
  );
}

const EFFORT = [
  ["New product work", 31, 45, "var(--pl-red)"],
  ["Feature delivery", 42, 35, "var(--pl-green)"],
  ["Fixes and upkeep", 19, 15, "var(--pl-amber)"],
  ["Support and incidents", 13, 17, "var(--pl-link)"],
] as const;

function Analytics() {
  return (
    <div className="h-full px-3 pt-3.5 text-[10px]">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ["31%", "New work, actual", "↓ 9 pts vs plan"],
          ["8/11", "Roadmap shipped", "3 moved to Q4"],
          ["76%", "Sprint delivery", "↓ 82% target"],
        ].map(([value, label, note]) => (
          <div key={label} className="h-[74px] bg-[var(--pl-win-card)] px-2.5 pt-2">
            <p className="text-xl leading-6 font-semibold tracking-[-0.03em]">{value}</p>
            <p className={`${TINY} leading-[9px]`}>{label}</p>
            <p className={`mt-1.5 text-[7.5px] leading-none whitespace-nowrap ${FAINT}`}>{note}</p>
          </div>
        ))}
      </div>
      <p className={`${TINY} mt-5 flex items-center gap-1.5 border-b border-[var(--pl-win-line)] pb-1 ${FAINT}`}>
        Effort, plan vs actual
        <span className="ml-auto h-0.5 w-2.5 bg-[var(--pl-ghost)]" /> Plan
        <span className="ml-1 h-0.5 w-2.5 bg-[var(--pl-green)]" /> Actual
      </p>
      {EFFORT.map(([name, actual, plan, color]) => (
        <div key={name} className="mt-2.5">
          <p className="flex justify-between text-[11px] leading-4 font-medium">
            {name} <span style={{ color }}>{actual}%</span>
          </p>
          <div className="relative mt-1 h-1 bg-[var(--pl-win-line)]">
            <span className="pl-grow absolute inset-y-0 left-0" style={{ width: `${actual}%`, background: color }} />
            <span className="absolute -top-0.5 h-2 w-px" style={{ left: `${plan}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const SYSTEMS: { label: string; title: string; art: ReactNode; holes: number[] }[] = [
  { label: "Program memory", title: "A living record of every active program", art: <Readme />, holes: [20] },
  { label: "Program loops", title: "Loops that keep hard work moving", art: <Loops />, holes: [20, 225] },
  { label: "Agent governance", title: "One control layer for people and agents", art: <Governance />, holes: [20, 123, 225] },
  { label: "Program analytics", title: "A clear view across the whole company", art: <Analytics />, holes: [20, 88, 157, 225] },
];

export function Systems() {
  return (
    <section className="bg-[var(--pl-band)] px-5 pt-[78px] pb-[50px] @5xl:px-10 @5xl:pt-[139px] @5xl:pb-[83px]">
      <div className="grid gap-6 @5xl:grid-cols-[1fr_440px] @5xl:items-end @5xl:pl-[50px]">
        <div>
          <Eyebrow>Core features</Eyebrow>
          <h2 className={`mt-4 max-w-[680px] @5xl:mt-7 ${H2}`}>Four systems behind every program</h2>
        </div>
        <p className="max-w-[260px] text-base leading-6 tracking-[-0.02em] text-[var(--pl-body)] @3xl:max-w-[400px] @5xl:text-xl @5xl:leading-[30px]">
          Memory keeps the state. Loops push the work. Controls guide the agents. Analytics show the whole picture.
        </p>
      </div>
      <ul className="mt-12 grid gap-8 @3xl:grid-cols-2 @3xl:gap-[30px] @5xl:mt-[98px]">
        {SYSTEMS.map((system, index) => (
          <li key={system.label} className="relative @6xl:h-[315px]">
            <div className="absolute inset-0 top-[50px] bg-[var(--pl-card)] @6xl:left-[30px]">
              {system.holes.map((top) => (
                <span
                  key={top}
                  className="absolute right-3 h-3 w-3 rounded-full bg-[var(--pl-band)] @6xl:right-5 @6xl:h-5 @6xl:w-5"
                  style={{ top: `${(top / 265) * 100}%` }}
                />
              ))}
            </div>
            <Fit
              width={288}
              height={285}
              className="mr-[35px] bg-[var(--pl-win)] text-[var(--pl-ink)] @6xl:absolute @6xl:top-0 @6xl:left-0 @6xl:mr-0 @6xl:w-72"
            >
              {system.art}
            </Fit>
            <div className="relative px-5 pt-7 pr-10 pb-6 @6xl:absolute @6xl:top-[86px] @6xl:left-[318px] @6xl:p-0 @6xl:pr-8">
              <p className="text-2xl leading-8 font-medium text-[var(--pl-muted)]">0{index + 1}/</p>
              <p className="pl-mono mt-[43px] hidden text-base leading-5 font-medium text-[var(--pl-link)] @6xl:block">
                {system.label}
              </p>
              <h3 className="mt-2.5 text-2xl leading-[29px] font-medium tracking-[-0.03em] @6xl:mt-2">{system.title}</h3>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-11 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-9 @5xl:mt-[103px] @5xl:grid-cols-[auto_1fr_265px_290px] @5xl:gap-x-[30px] @5xl:gap-y-0">
        <Scan color="var(--pl-link)" className="text-[56px] @5xl:text-[84px]">PL-2</Scan>
        <span className="hidden h-px bg-[var(--pl-line)] @5xl:block" />
        <p className="pl-mono max-w-[265px] text-xs leading-4 text-[var(--pl-muted)] @5xl:text-base @5xl:leading-[21px]">
          Report [7H42K]: active
          <br />
          See how Plumb keeps every program current
        </p>
        <ActionLink href="#start" tone="outline" className="col-span-2 !bg-transparent hover:!bg-[var(--pl-ink)] @5xl:col-span-1">
          Book a Demo
        </ActionLink>
      </div>
    </section>
  );
}

const RESULTS = [
  ["Six figures", "In research credits from work already done"],
  ["Hours a week", "Of coordinating and reporting handed back to each manager"],
  ["Day one", "No setup, runs on the data you have"],
];

export function Results() {
  return (
    <section id="results" className="scroll-mt-16 px-5 pt-[66px] @5xl:px-10 @5xl:pt-[100px]">
      <div className="relative">
        <div aria-hidden="true" className="absolute -top-[100px] bottom-[166px] left-1/2 hidden w-1/2 @5xl:block">
          {["11.5%", "41%", "62.7%", "68.8%"].map((left) => (
            <span key={left} className="absolute inset-y-0 w-px bg-[var(--pl-line)]/70" style={{ left }} />
          ))}
          <Weight blue className="top-[60px] left-[calc(11.5%-2px)] h-[98px]" travel={420} time={10} />
          <Weight className="top-[110px] left-[calc(68.8%-2px)] h-[174px]" travel={300} time={12} delay={3} />
        </div>
        <Eyebrow>Real return</Eyebrow>
        <h2 className="mt-4 max-w-[560px] text-[min(72px,calc(49px+1.8cqw))] leading-[0.91] font-semibold tracking-[-0.04em] @5xl:mt-8">
          Earns its keep on day one
        </h2>
        <dl className="pl-mono mt-12 text-sm leading-[18px] font-medium @5xl:mt-[84px] @5xl:max-w-[min(580px,50cqw)] @5xl:text-base @5xl:leading-[19px]">
          {RESULTS.map(([name, detail]) => (
            <div key={name} className="flex justify-between gap-8 border-b border-[var(--pl-line)] py-[9px] last:border-0">
              <dt className="shrink-0">{name}</dt>
              <dd className="max-w-[212px] text-right text-[var(--pl-muted)] @3xl:max-w-none">{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 grid grid-cols-2 items-end gap-x-3 @5xl:mt-0 @5xl:gap-x-10">
          <div className="@5xl:pt-[64px]">
            <Scan color="var(--pl-ghost)" className="text-[56px] @5xl:text-[92px]">DO</Scan>
            <p className="pl-mono mt-2 text-sm text-[var(--pl-muted)] @5xl:mt-3 @5xl:text-xl">Start</p>
            <div aria-hidden="true" className="pl-rails mt-5 h-5 w-full max-w-[270px] [--pl-pitch:11px] [--pl-rail:var(--pl-ink)] @5xl:mt-7 @5xl:h-[50px]" />
          </div>
          <div className="text-right">
            <Scan color="var(--pl-link)" className="text-[56px] @5xl:text-[92px]">D1</Scan>
            <p className="pl-mono mt-2 mb-4 text-sm text-[var(--pl-link)] @5xl:mt-3 @5xl:mb-[34px] @5xl:text-xl">Day one</p>
            <div className="relative flex h-[82px] items-center justify-center bg-[var(--pl-blue)] text-left text-[#1b1b1b] @5xl:h-[166px] @5xl:justify-start @5xl:pl-[60px]">
              {["top-2.5 left-2.5 @5xl:top-7 @5xl:left-5", "top-2.5 right-2.5 @5xl:top-7 @5xl:right-5", "bottom-2.5 left-2.5 @5xl:bottom-7 @5xl:left-5", "right-2.5 bottom-2.5 @5xl:right-5 @5xl:bottom-7"].map((corner) => (
                <span key={corner} className={`absolute h-3 w-3 rounded-full bg-[#282828] @5xl:h-5 @5xl:w-5 ${corner}`} />
              ))}
              <span className="text-[min(138px,11.2cqw)] leading-none tracking-[-0.055em]">100%</span>
              <span className="pl-mono absolute top-7 right-[67px] hidden w-[97px] text-xs leading-4 font-bold @6xl:block">
                Return shown on day one
              </span>
            </div>
          </div>
        </div>
      </div>
      <ActionLink href="#start" tone="outline" className="mt-6 @5xl:mt-10">Get Early Access</ActionLink>
    </section>
  );
}
