import { useId } from "react";
import {
  AtSign, CalendarDays, Code, FileText, GitBranch, Kanban, Mail, MessageSquare, Presentation, Rss, Sheet, Ticket, Video,
} from "lucide-react";
import { ActionLink, Eyebrow, H2, Mark, Scan, Weight } from "./shared";

function Lens() {
  const clip = useId();
  return (
    <div aria-hidden="true" className="relative w-[186px] @3xl:w-[300px] @5xl:w-[61%] @5xl:max-w-[392px]">
      <svg viewBox="0 0 392 410" className="w-full" fill="none">
        <clipPath id={clip}>
          <ellipse cx="196" cy="205" rx="196" ry="205" />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <path
            d={Array.from({ length: 40 }, (_, index) => `M${index * 10 + 1} 0V410`).join("")}
            stroke="var(--pl-ghost)"
          />
          <rect x="118" y="60" width="6" height="50" fill="var(--pl-ghost)" className="pl-slide [--pl-time:8s] [--pl-travel:240px]" />
          <rect x="228" y="70" width="6" height="68" fill="var(--pl-blue)" className="pl-slide [--pl-delay:-5s] [--pl-time:10s] [--pl-travel:270px]" />
          <rect x="278" y="90" width="6" height="58" fill="var(--pl-ghost)" className="pl-slide [--pl-delay:-3s] [--pl-time:12s] [--pl-travel:230px]" />
        </g>
        <circle cx="196" cy="205" r="54" fill="var(--pl-canvas)" />
      </svg>
      <Mark className="absolute top-1/2 left-1/2 h-auto w-[24.5%] -translate-1/2 text-[var(--pl-art)]" />
    </div>
  );
}

const CORNERS = [
  ["leadership", "top-5 left-5 @5xl:top-10 @5xl:left-10"],
  ["managers", "top-5 right-5 text-right @5xl:top-10 @5xl:right-10"],
  ["engineers", "bottom-5 left-5 @5xl:bottom-10 @5xl:left-10"],
  ["operators", "right-5 bottom-5 text-right @5xl:right-10 @5xl:bottom-10"],
];

export function Coordination() {
  return (
    <section className="pt-[92px] @5xl:pt-[158px]">
      <div className="px-5 @5xl:px-10">
        <Eyebrow>The coordination layer</Eyebrow>
        <h2 className={`mt-4 max-w-[1170px] @5xl:mt-7 ${H2}`}>One operating system for people and their agents</h2>
      </div>
      <div className="mt-8 @5xl:mt-[74px] @5xl:grid @5xl:min-h-[536px] @5xl:grid-cols-2 @5xl:grid-rows-[1fr_auto] @5xl:border-y @5xl:border-[var(--pl-line)]">
        <div className="grid max-w-[310px] content-start gap-5 px-5 pb-11 text-base leading-6 tracking-[-0.02em] text-[var(--pl-body)] @3xl:max-w-none @3xl:grid-cols-2 @3xl:gap-8 @5xl:px-10 @5xl:pt-10 @5xl:text-xl @5xl:leading-[30px]">
          <p>Every team now mixes people and agents. Plumb is the control plane that keeps both in step.</p>
          <p>Rather than piecing the story together later, Plumb keeps a live picture of how things really stand.</p>
        </div>
        <div className="relative grid min-h-[352px] place-items-center border-y border-[var(--pl-line)] @5xl:row-span-2 @5xl:border-y-0 @5xl:border-l">
          {CORNERS.map(([name, place]) => (
            <p key={name} className={`pl-mono absolute text-xs leading-[14px] text-[var(--pl-muted)] @5xl:text-base @5xl:leading-[17px] ${place}`}>
              For
              <br />
              {name}
            </p>
          ))}
          {["top-[37%] left-5 @5xl:left-10", "top-[37%] right-5 @5xl:right-10", "bottom-[37%] left-5 @5xl:left-10", "right-5 bottom-[37%] @5xl:right-10"].map((place) => (
            <span key={place} className={`absolute h-2.5 w-2.5 rounded-full bg-[var(--pl-ghost)] @5xl:h-5 @5xl:w-5 ${place}`} />
          ))}
          <Lens />
        </div>
        <div className="px-5 pt-8 @5xl:col-start-1 @5xl:row-start-2 @5xl:px-10 @5xl:pt-0 @5xl:pb-[39px]">
          <div className="grid grid-cols-[1fr_auto] items-center gap-6 @5xl:grid-cols-2 @5xl:gap-8">
            <p className="text-2xl leading-[22px] font-medium tracking-[-0.05em] text-[var(--pl-muted)] uppercase @5xl:text-[min(32px,2.5cqw)] @5xl:leading-[29px]">
              Office of
              <br />
              Coordination
            </p>
            <p className="pl-mono max-w-[190px] text-xs leading-4 text-[var(--pl-muted)] @5xl:text-base @5xl:leading-[21px]">
              Calibrated for teams that move fast
            </p>
          </div>
          <ActionLink href="#start" tone="blue" className="mt-7 @5xl:mt-[67px] @5xl:!h-12 @5xl:!text-xl">Book a Demo</ActionLink>
        </div>
      </div>
    </section>
  );
}

const ROLES: [short: string, role: string, title: string, body: string][] = [
  ["EM", "Engineering manager", "See where things stand without asking around.", "Know what is moving, where work is slipping and what needs you next. Stay close to delivery, risk and team health from one shared view."],
  ["PM", "Product manager", "Keep decisions, dates and delivery in line.", "Tie roadmap changes, decisions, owners and progress together in one place, so priorities can shift without the team losing the thread."],
  ["TPM", "Technical program manager", "Widen your reach. Hand off the overhead.", "Design programs that agents help run, and reuse the steps that work."],
  ["Leadership", "Engineering and executive", "Get a real view of every program.", "See momentum, blockers and risk as they are today. Turn scattered updates into one live picture and decide sooner."],
];

export function Roles() {
  return (
    <section id="roles" className="relative scroll-mt-16 pt-[92px] @5xl:pt-[196px]">
      <div className="relative px-5 pb-10 @5xl:overflow-hidden @5xl:px-10 @5xl:pb-[56px]">
        <Eyebrow>Made for technical managers</Eyebrow>
        <h2 className="mt-3 text-[min(126px,calc(14px+8.75cqw))] leading-[1.04] font-[550] tracking-[-0.045em] @5xl:mt-0.5 @5xl:-ml-1">
          Program-first
          <br />
          orchestration
        </h2>
        <p className="absolute bottom-[52px] left-[67%] hidden text-[min(23px,1.8cqw)] leading-[33px] font-medium tracking-[-0.02em] text-[var(--pl-muted)] @5xl:block">
          Guided start for experts
          <br />
          Linked procedures: 14
        </p>
        <span aria-hidden="true" className="absolute right-0 bottom-14 hidden origin-bottom-right translate-y-[-240px] -rotate-90 @5xl:block">
          <Scan color="var(--pl-link)" className="text-[78px] whitespace-nowrap">Roles</Scan>
        </span>
      </div>
      <ul>
        {ROLES.map(([short, role, title, body], index) => (
          <li
            key={short}
            className="relative border-t border-[var(--pl-line-soft)] px-5 pt-5 pb-12 @5xl:grid @5xl:grid-cols-[32.4%_35.8%_1fr] @5xl:px-10 @5xl:pt-[30px] @5xl:pb-20"
          >
            <span className="absolute top-6 right-5 h-5 w-5 rounded-full bg-[var(--pl-ghost)] @5xl:top-[30px] @5xl:right-10" />
            <div className="flex items-baseline gap-10 font-[550] @5xl:gap-[min(48px,3cqw)]">
              <span className="absolute top-5 right-14 text-2xl leading-7 text-[var(--pl-muted)] @5xl:static @5xl:text-[32px]">
                0{index + 1}/
              </span>
              <h3 className="text-[min(46px,11.8cqw)] leading-none tracking-[-0.045em] @5xl:text-[min(56px,4.3cqw)]">{short}</h3>
            </div>
            <div className="@5xl:pr-16">
              <p className="pl-mono mt-6 text-sm leading-4 font-medium text-[var(--pl-link)] @5xl:mt-0 @5xl:text-base">{role}</p>
              <p className="mt-3 max-w-[340px] text-2xl leading-[27px] font-medium tracking-[-0.03em] @5xl:mt-4 @5xl:max-w-none @5xl:text-[32px] @5xl:leading-[35px]">
                {title}
              </p>
            </div>
            <p className="mt-6 max-w-[345px] text-base leading-6 tracking-[-0.02em] text-[var(--pl-body)] @5xl:mt-0 @5xl:pr-8 @5xl:text-xl @5xl:leading-[30px]">
              {body}
            </p>
          </li>
        ))}
      </ul>
      <div className="px-5 @5xl:px-10">
        <ActionLink href="#start" tone="blue">Book a Demo</ActionLink>
      </div>
    </section>
  );
}

const TOOLS = [
  [MessageSquare, "Chat", "#d9518c"], [Mail, "Email", "#dd6a3c"], [Sheet, "Spreadsheets", "#38a862"],
  [Presentation, "Slides", "#c98a1f"], [CalendarDays, "Calendar", "#3f9aa8"], [Video, "Meetings", "#5a8cf0"],
  [GitBranch, "Code", "var(--pl-ink)"], [FileText, "Docs", "#5a8cf0"], [Ticket, "Tickets", "#8f78e0"],
  [Code, "Editors", "var(--pl-ink)"], [Kanban, "Boards", "#38a862"],
] as const;

export function Integrations() {
  return (
    <section className="px-5 py-[82px] text-center @5xl:pt-[119px] @5xl:pb-[104px]">
      <h2 className="mx-auto max-w-[810px] text-[min(40px,calc(17px+1.8cqw))] leading-[1.2] font-[550] tracking-[-0.03em]">
        Plumb follows the threads between your tools, so the whole team sees each program the same way.
      </h2>
      <ul className="mx-auto mt-9 flex max-w-[330px] flex-wrap justify-center gap-6 @3xl:max-w-none @3xl:gap-8 @5xl:mt-[74px]">
        {TOOLS.map(([Icon, label, color]) => (
          <li key={label}>
            <Icon role="img" aria-label={label} className="h-8 w-8 @5xl:h-12 @5xl:w-12" strokeWidth={1.7} style={{ color }} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Closing() {
  return (
    <section id="start" className="relative scroll-mt-14 overflow-hidden bg-[var(--pl-deep)] px-5 pt-[86px] pb-[86px] text-center @5xl:pt-[150px] @5xl:pb-[168px]">
      <div aria-hidden="true" className="pl-rails absolute inset-0" />
      <Weight className="top-16 left-[calc(round(down,21%,10.7px)-2px)] h-[100px] opacity-50" travel={300} time={11} />
      <Weight className="top-10 left-[calc(round(down,82%,10.7px)-2px)] h-[106px] opacity-50" travel={400} time={13} delay={5} />
      <Weight className="top-40 left-[calc(round(down,73%,10.7px)-2px)] hidden h-[56px] opacity-50 @5xl:block" travel={250} time={9} delay={2} />
      <Weight blue className="top-20 left-[calc(round(down,95.5%,10.7px)-2px)] h-[108px]" travel={420} time={10} delay={8} />
      <div className="relative">
        <h2 className="text-[min(100px,calc(43px+4.5cqw))] leading-[0.9] font-[550] tracking-[-0.04em]">
          Move fast,
          <br />
          stay plumb
        </h2>
        <p className="mx-auto mt-8 max-w-[330px] text-base leading-6 tracking-[-0.02em] @3xl:max-w-[520px] @5xl:mt-[50px] @5xl:text-2xl @5xl:leading-9">
          Live coordination, shared program memory and agents that carry work through, in one system.
        </p>
        <div className="mx-auto mt-12 grid max-w-[672px] gap-2.5 @3xl:grid-cols-2 @3xl:gap-5 @5xl:mt-[50px]">
          <ActionLink href="mailto:hello@plumb.test" tone="blue">Book a Demo</ActionLink>
          <ActionLink href="#top" tone="outline">Sign in</ActionLink>
        </div>
      </div>
    </section>
  );
}

const SITEMAP = [["Coordination", "#why"], ["How It Works", "#how"], ["Results", "#results"], ["Use Cases", "#roles"]];

export function Footer() {
  return (
    <footer className="px-5 pt-[50px] pb-10 @5xl:px-10 @5xl:pt-20">
      <div className="grid gap-12 @5xl:min-h-64 @5xl:grid-cols-[33.4%_1fr_33.4%] @5xl:gap-0">
        <div>
          <div className="flex gap-4 text-[var(--pl-ghost)]">
            <Mark className="h-[90px] w-[90px]" />
            <span className="grid h-[90px] w-[90px] place-content-center rounded-full border border-current text-center font-medium text-[var(--pl-muted)] outline outline-1 -outline-offset-[7px] outline-current/60">
              <span className="text-[10px] leading-3">CHECKED</span>
              <span className="border-y border-current text-lg leading-6 font-semibold tracking-[-0.03em]">Yearly</span>
              <span className="text-[10px] leading-3">SECURITY</span>
            </span>
          </div>
          <p className="mt-10 max-w-[300px] text-xl leading-[30px] tracking-[-0.03em] text-[var(--pl-muted)]">
            Built for the next kind of engineering team, where people set the course and agents speed the work.
          </p>
        </div>
        <nav aria-label="Footer" className="@5xl:border-x @5xl:border-[var(--pl-line-soft)] @5xl:px-10">
          {SITEMAP.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              className="flex h-[68px] justify-between border-b border-[var(--pl-line-soft)] text-[40px] leading-[1] font-medium tracking-[-0.045em] transition-colors last:h-auto last:border-0 hover:text-[var(--pl-link)] @5xl:text-[min(40px,3.1cqw)] not-first:pt-4 first:h-[52px]"
            >
              {label}
              <span className="pl-mono text-base leading-5 tracking-normal text-[var(--pl-muted)] @5xl:text-lg">0{index + 1}</span>
            </a>
          ))}
        </nav>
        <div className="grid grid-cols-[1fr_auto] content-between gap-y-8 border-t border-[var(--pl-line-soft)] pt-6 @5xl:border-0 @5xl:pt-2 @5xl:pl-10">
          <ul className="pl-mono text-base leading-9 font-medium text-[var(--pl-body)] @5xl:text-xl">
            {["Security", "Privacy policy", "Terms of use", "Resources"].map((label) => (
              <li key={label}>
                <a href="#top" className="transition-colors hover:text-[var(--pl-link)]">{label}</a>
              </li>
            ))}
          </ul>
          <div className="pl-mono pt-2 text-[13px] leading-4 text-[var(--pl-muted)] @5xl:text-[min(16px,1.25cqw)]">
            <svg viewBox="0 0 48 28" className="mb-4 w-12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M0 1h48M0 5h48M0 9h48M0 13h48M0 17h48M0 21h48M0 25h48" />
            </svg>
            Built for
            <br />
            operators by
            <br />
            operators
          </div>
          <p className="border-t border-[var(--pl-line-soft)] pt-6 text-base tracking-[-0.03em] text-[var(--pl-muted)] @5xl:border-0 @5xl:pt-0">
            Partnerships
            <a href="mailto:hello@plumb.test" className="block text-[min(24px,6cqw)] leading-8 font-medium text-[var(--pl-ink)] hover:text-[var(--pl-link)] @5xl:text-[min(24px,1.7cqw)]">
              hello@plumb.test
            </a>
          </p>
          <ul className="flex items-end gap-2.5 border-t border-[var(--pl-line-soft)] pt-6 @5xl:border-0 @5xl:pt-0">
            {([[AtSign, "Social"], [Rss, "Feed"]] as const).map(([Icon, label]) => (
              <li key={label}>
                <a href="#top" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full bg-[var(--pl-ghost)] text-[var(--pl-canvas)] transition-colors hover:bg-[var(--pl-blue)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-14 text-base tracking-[-0.02em] text-[var(--pl-muted)]">© 2026 Plumb. All rights reserved.</p>
    </footer>
  );
}
