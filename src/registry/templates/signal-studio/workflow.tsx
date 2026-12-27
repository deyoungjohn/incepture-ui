"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  CircleDot,
  FileText,
  Hash,
  Image as ImageIcon,
  ListPlus,
  LoaderCircle,
  Send,
  SlidersHorizontal,
  User,
  Zap,
} from "lucide-react";
import { ActionLink, Mark } from "./shared";

type Side = "left" | "right" | "center";

/** Half the width of a stage pill, where the line meets it. */
const PILL_CENTER = 147;
const BEND = 24;

/** The line between two stages. It draws itself as it scrolls through the viewport. */
function Connector({ from, to, label }: { from: Side; to: Side; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const narrow = width < 900;
  const height = narrow ? (label ? 320 : 80) : label ? 356 : 170;
  const x = (side: Side) =>
    narrow || side === "center" ? width / 2 : side === "left" ? PILL_CENTER : width - PILL_CENTER;
  const start = x(from);
  const end = x(to);

  let path: string;
  if (narrow) {
    // Out to one edge, across under the label, then back to the middle.
    const [a, b, right] = [height * 0.28, height * 0.72, width - 1];
    const mid = height / 2;
    path = `M${start} 0V${a - BEND}q0 ${BEND}-${BEND} ${BEND}H${1 + BEND}q-${BEND} 0-${BEND} ${BEND}V${mid - BEND}q0 ${BEND} ${BEND} ${BEND}H${right - BEND}q${BEND} 0 ${BEND} ${BEND}V${b - BEND}q0 ${BEND}-${BEND} ${BEND}H${end + BEND}q-${BEND} 0-${BEND} ${BEND}V${height}`;
    if (!label) path = `M${start} 0V${height}`;
  } else {
    const mid = label ? 174 : 87;
    const way = end > start ? 1 : -1;
    path = `M${start} 0V${mid - BEND}q0 ${BEND} ${way * BEND} ${BEND}H${end - way * BEND}q${way * BEND} 0 ${way * BEND} ${BEND}V${height}`;
  }

  return (
    <div ref={ref} className="ss-connector relative" style={{ height }}>
      <svg width="100%" height="100%" className="absolute inset-0 overflow-visible" aria-hidden="true">
        <path d={path} className="ss-path" stroke="var(--ss-line)" />
        <path d={path} className="ss-path ss-draw" stroke="var(--ss-cobalt)" pathLength={1} strokeDasharray="1" />
      </svg>
      {label && (
        <p
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--ss-canvas)] px-4 font-mono text-[11px] whitespace-nowrap uppercase @5xl:text-xs"
          style={{ top: narrow ? height / 2 : 174 }}
        >
          {label}
        </p>
      )}
    </div>
  );
}

function Stage({ side, title, body, children }: { side: "left" | "right"; title: string; body: string; children: ReactNode }) {
  const note = (
    <div className="flex flex-col items-center">
      <h3 className="flex h-[58px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ss-cobalt)] text-base tracking-[-0.01em] text-white">
        <ListPlus className="h-4 w-4" aria-hidden="true" />
        {title}
      </h3>
      <span className="ss-grow h-8 w-0.5 bg-[var(--ss-cobalt)] @5xl:h-10" />
      <p className="py-3 text-center text-balance text-[15px] leading-[19px] tracking-[-0.01em] text-[var(--ss-muted)]">{body}</p>
      <span className="ss-grow min-h-8 w-0.5 flex-1 bg-[var(--ss-cobalt)]" />
    </div>
  );
  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)] @5xl:gap-x-[10%] ${
        side === "left" ? "@5xl:grid-cols-[294px_1fr]" : "@5xl:grid-cols-[1fr_294px]"
      }`}
    >
      <div className={side === "right" ? "grid @5xl:order-2" : "grid"}>{note}</div>
      <div className="ss-rise min-w-0">{children}</div>
    </div>
  );
}

const FUNNEL = [
  { step: "Visit", value: 100 },
  { step: "Opened offer", value: 83 },
  { step: "Viewed product", value: 60 },
  { step: "Added to cart", value: 33, weak: true },
  { step: "Purchased", value: 19 },
];

const NEXT_STEPS = [
  "Rewrite the repeat buyer emails. People stop at the cart, and support tickets point to confusion about returns that no message answers.",
  "Bring the reminder forward. Most people leave before the current one arrives.",
  "Add a one-tap offer to the banner shown during a trial.",
];

function AgentHeader({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-white/10 px-6 py-[22px]">
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[var(--ss-cobalt)] text-white">
        <Mark className="h-5 w-5" />
      </span>
      <p className="text-xl tracking-[-0.02em]">{title}</p>
      {aside && <span className="ml-auto font-mono text-[11px] text-white/50">{aside}</span>}
    </div>
  );
}

function AgentChat() {
  return (
    <div className="overflow-hidden rounded-3xl bg-[var(--ss-panel)] text-[#efefe3] shadow-[var(--ss-shadow)]">
      <AgentHeader title="Signal Agent" />
      <div className="px-4 pt-[22px] pb-4 @5xl:px-[23px] @5xl:pb-[23px]">
        <p className="ml-auto w-fit rounded-[18px] border border-white/10 px-4 py-3.5 text-[15px] leading-5 tracking-[-0.01em] @5xl:text-base">
          How did repeat buyers behave this week?
        </p>
        <p className="mt-6 max-w-[460px] rounded-3xl bg-[#232323] p-[22px] text-[15px] leading-5 tracking-[-0.01em]">
          Fewer people came back to buy. Here is where they left, with a few ways to respond.
        </p>
        <div className="mt-6 rounded-3xl border border-white/10 bg-linear-to-b from-[#3f3f3f] to-[#232323] p-4 @5xl:p-[22px]">
          <h4 className="font-mono text-xs text-white/60 uppercase">Funnel performance</h4>
          <dl className="mt-4 space-y-[9px]">
            {FUNNEL.map(({ step, value, weak }) => (
              <div key={step} className="grid grid-cols-[100px_1fr_40px] items-center gap-3 @5xl:grid-cols-[148px_1fr_96px]">
                <dt className="text-sm leading-5 tracking-[-0.01em] @5xl:text-[15px]">{step}</dt>
                <dd className="h-4 rounded-full bg-[#181818] p-0.5">
                  <span
                    className={`block h-3 rounded-full ${weak ? "bg-[var(--ss-coral)]" : "bg-[var(--ss-cobalt)]"}`}
                    style={{ width: `${value}%` }}
                  />
                </dd>
                <dd className={`text-right font-mono text-[13px] @5xl:pr-4 ${weak ? "text-[var(--ss-coral)]" : "text-white/60"}`}>
                  {value}%
                </dd>
              </div>
            ))}
          </dl>
          <h4 className="mt-5 border-t border-white/15 pt-[22px] font-mono text-xs text-white/60 uppercase">
            Suggested next steps
          </h4>
          <ul className="mt-5 space-y-1">
            {NEXT_STEPS.map((step, index) => (
              <li
                key={step}
                className={`flex gap-3 rounded-2xl bg-[#1a1a1a] px-4 py-[14px] text-[13px] leading-[17px] text-white/75 ${
                  index === 0 ? "border-2 border-[var(--ss-coral)]" : "border border-white/10"
                }`}
              >
                <Zap
                  className={`mt-px h-3.5 w-3.5 shrink-0 fill-current ${index === 0 ? "text-[var(--ss-coral)]" : ""}`}
                  aria-hidden="true"
                />
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const PLAN = [
  { label: "Write the brief and test plan", Icon: FileText, color: "text-[#2f6fed]" },
  { label: "Set goals, limits, and success metrics" },
  { label: "Draft variations from approved copy", Icon: ImageIcon, color: "text-[#d14f8f]" },
  { label: "Route for approval", Icon: Send, color: "text-[#1c93c9]" },
  { label: "Send emails through Signal Decisioning" },
];

function ToolTile({ step }: { step: (typeof PLAN)[number] }) {
  if (!step.Icon) return null;
  return (
    <span className={`ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white ${step.color}`}>
      <step.Icon className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
  );
}

function Playbook() {
  return (
    <div className="grid overflow-hidden grid-cols-[minmax(0,1fr)] rounded-3xl bg-[var(--ss-panel)] text-[#efefe3] shadow-[var(--ss-shadow)] @3xl:grid-cols-[220px_minmax(0,1fr)]">
      <div className="hidden flex-col border-r border-white/10 px-2 py-6 @3xl:flex">
        <h4 className="px-4 font-mono text-xs text-white/50 uppercase">Playbooks</h4>
        <p className="mt-6 rounded-xl bg-[#2c2c2c] px-4 py-2.5 text-[13px] leading-[18px]">Repeat Buyer Refresh</p>
        <p className="mt-1 px-4 py-2.5 text-[13px] leading-[18px] text-white/70">Weekly Results Review</p>
        <p className="mt-auto px-4 pb-2 text-xs text-white/50">+ New playbook</p>
      </div>
      <div className="bg-linear-to-b from-[#3f3f3f] to-[#232323] p-4 @5xl:p-[23px]">
        <h4 className="text-[23px] leading-7 tracking-[-0.03em]">Repeat Buyer Refresh</h4>
        <div className="mt-6 space-y-4" aria-hidden="true">
          {[
            [84, 72, 28, 54, 66, 20, 36, 32],
            [72, 28, 10, 94, 32, 54, 24, 66],
          ].map((words, row) => (
            <div key={row} className="flex gap-2 overflow-hidden">
              {words.map((width, index) => (
                <span key={index} className="h-1 shrink-0 rounded-full bg-white/30" style={{ width }} />
              ))}
            </div>
          ))}
        </div>
        <ol className="mt-6">
          {PLAN.map((step, index) => (
            <li key={step.label} className="relative flex items-center gap-1 pb-4 last:pb-0">
              {index < PLAN.length - 1 && <span className="absolute bottom-0.5 left-[18px] h-3 w-0.5 bg-white/15" />}
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[14px] border-2 border-white/15 text-white/60">
                <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <span className="flex min-h-[38px] flex-1 items-center gap-2 rounded-[14px] border-2 border-white/15 px-3.5 text-[15px] leading-5 tracking-[-0.01em]">
                {step.label}
                <ToolTile step={step} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const ACTIVITY = [
  ["Channel", "Email"],
  ["Target action", "purchase_completed"],
  ["New variations", "3"],
  ["Qualifying", "—"],
  ["Tags", "repeat_buyer"],
];

function BuilderAndRun() {
  const chip = "inline-flex h-6 items-center gap-2 rounded-full px-2 font-mono text-xs whitespace-nowrap uppercase";
  const joint = <span className="h-3 w-0.5 bg-[var(--ss-line)]" />;
  return (
    <div className="grid gap-4 @3xl:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-[var(--ss-surface)] shadow-[var(--ss-shadow)]">
        <h4 className="border-b border-[var(--ss-line)] px-6 py-[28px] text-xl leading-[27px] tracking-[-0.03em]">Journey Builder</h4>
        <div className="ss-dots-fine flex flex-col items-center px-6 pt-6 pb-6">
          <span className={`${chip} border-2 border-[var(--ss-line)] bg-[var(--ss-surface)]`}>
            <CircleDot className="h-3 w-3" aria-hidden="true" /> Entry source · Warehouse
          </span>
          {joint}
          <span className={`${chip} border-2 border-[var(--ss-line)] bg-[var(--ss-surface)]`}>
            <Zap className="h-3 w-3 fill-current" aria-hidden="true" /> Filter · Away 60d+
          </span>
          {joint}
          <span className={`${chip} bg-[var(--ss-cobalt)] text-white`}>
            <Zap className="h-3 w-3 fill-current" aria-hidden="true" /> Refresh buyer emails
          </span>
          {joint}
          <div className="w-full rounded-xl border-2 border-[var(--ss-line)] bg-[var(--ss-surface)] p-2.5">
            <p className="font-mono text-[11px] text-[var(--ss-link)] uppercase">Setting up activity</p>
            <dl className="mt-2 space-y-0.5">
              {ACTIVITY.map(([name, value]) => (
                <div key={name} className="flex h-5 items-center justify-between rounded bg-[var(--ss-soft)] px-1.5">
                  <dt className="font-mono text-[11px] text-[var(--ss-muted)] uppercase">{name}</dt>
                  <dd className="text-xs text-[var(--ss-muted)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {joint}
          <span className={`${chip} bg-[#181818] text-white`}>
            <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" /> Measure results
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl bg-[var(--ss-panel)] text-[#efefe3] shadow-[var(--ss-shadow)]">
        <AgentHeader title="Studio" aside="4/5" />
        <ol className="px-[22px] py-6">
          {PLAN.map((step, index) => {
            const state = index < 3 ? "done" : index === 3 ? "running" : "waiting";
            return (
              <li key={step.label} className="relative flex items-start gap-0.5 pb-4 last:pb-0">
                {index < PLAN.length - 1 && (
                  <span className={`absolute top-[38px] bottom-0 left-[18px] w-0.5 ${state === "done" ? "bg-[var(--ss-green)]" : "bg-white/15"}`} />
                )}
                <span
                  className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[14px] ${
                    state === "done"
                      ? "bg-[var(--ss-green)] text-[#14351b]"
                      : state === "running"
                        ? "bg-[var(--ss-cobalt)] text-white"
                        : "border-2 border-white/15 text-white/60"
                  }`}
                >
                  {state === "done" ? (
                    <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                  ) : state === "running" ? (
                    <LoaderCircle className="ss-spin h-4 w-4 stroke-[3]" aria-hidden="true" />
                  ) : (
                    <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </span>
                <span
                  className={`flex min-h-[38px] flex-1 items-center gap-2 rounded-[14px] px-3.5 py-2 text-[13px] leading-[17px] ${
                    state === "waiting" ? "border-2 border-white/15 text-white/70" : state === "running" ? "bg-[#343434]" : "bg-[#232323]"
                  }`}
                >
                  {step.label}
                  <ToolTile step={step} />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const FEEDBACK = [
  "Nothing here has raised a concern in past reviews",
  "Return terms are now explained before checkout",
  "Goes to people who bought in the last 60 days, a group you have marked as low risk",
];
const ACTIONS = [
  "Safe to approve for a first send",
  "Check results with support after seven days",
  "Confirm the return terms match your current policy",
];

function Message({ time, children, person }: { time: string; children: ReactNode; person?: boolean }) {
  return (
    <div className="flex gap-3">
      <span
        className={`flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold text-white ${
          person ? "bg-[#6535b0]" : "bg-[var(--ss-cobalt)]"
        }`}
      >
        {person ? "NA" : <Mark className="h-5 w-5" />}
      </span>
      <div className="min-w-0 flex-1 text-sm leading-[22px]">
        <p className="flex items-center gap-1.5">
          <strong className="font-semibold">{person ? "Nia Adler" : "Signal"}</strong>
          {!person && <span className="rounded bg-[var(--ss-soft)] px-1 text-[10px] leading-4 text-[var(--ss-muted)]">APP</span>}
          <span className="text-xs text-[var(--ss-muted)]">{time}</span>
        </p>
        {children}
      </div>
    </div>
  );
}

function Approvals() {
  const [approved, setApproved] = useState(true);
  return (
    <div className="overflow-hidden rounded-3xl bg-[var(--ss-raised)] shadow-[var(--ss-shadow)]">
      <h4 className="flex h-[41px] items-center gap-1.5 border-b border-[var(--ss-line)] px-[22px] text-sm font-semibold">
        <Hash className="h-4 w-4 text-[var(--ss-link)]" aria-hidden="true" />
        campaign-approvals
      </h4>
      <div className="space-y-[18px] p-4">
        <Message time="9:12 AM">
          <p>
            Approval needed: <strong className="font-semibold">Repeat Buyer Refresh</strong> is ready to review.
          </p>
          <div className="mt-3 rounded-lg border border-l-[3px] border-[var(--ss-line)] border-l-[var(--ss-cobalt)] p-4 pt-3 text-xs leading-[15px] text-[var(--ss-muted)]">
            <div className="grid gap-x-5 gap-y-4 @3xl:grid-cols-2">
              <div>
                <h5 className="text-[10px] uppercase">Agent notes</h5>
                <ul className="mt-2 list-disc space-y-2 pl-3">
                  {FEEDBACK.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] uppercase">Recommended actions</h5>
                <ol className="mt-2 space-y-2">
                  {ACTIONS.map((item, index) => (
                    <li key={item} className="flex gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[var(--ss-cobalt)]/12 text-[10px] font-semibold text-[var(--ss-link)]">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                aria-pressed={approved}
                onClick={() => setApproved(true)}
                className="h-[31px] cursor-pointer rounded-md bg-[#2f7a4c] px-3.5 text-[13px] font-semibold text-white hover:bg-[#276640]"
              >
                Approve
              </button>
              <button
                type="button"
                aria-pressed={!approved}
                onClick={() => setApproved(false)}
                className="h-[31px] cursor-pointer rounded-md border border-[var(--ss-line)] px-3.5 text-[13px] font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-soft)]"
              >
                Request changes
              </button>
            </div>
          </div>
        </Message>
        <div className="space-y-[18px]" aria-live="polite">
          <Message time="9:14 AM" person>
            <p className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded px-2 text-xs leading-[17px] font-semibold ${
                  approved ? "bg-[#2f7a4c]/15 text-[var(--ss-success)]" : "bg-[var(--ss-coral)]/15 text-[var(--ss-ink)]"
                }`}
              >
                {approved ? "✓ Approved" : "Changes requested"}
              </span>
              {approved ? "Send it" : "Shorten the subject line"}
            </p>
          </Message>
          <Message time="9:14 AM">
            <p>
              {approved
                ? "Thanks, Nia. Launching now, and I will post the results in this channel."
                : "Thanks, Nia. I will revise it and post a new version here."}
            </p>
          </Message>
        </div>
      </div>
    </div>
  );
}

const PEOPLE = [
  {
    name: "Mara Chan",
    traits: ["Weekend hiker", "2 saved trips", "Saw price drop", "App installed", "Away 9 mo"],
    channel: "Push · 10% off",
    title: "The ridge is calling",
    body: "The trip you saved is now 10% less.",
    status: "Converted",
    dark: true,
  },
  {
    name: "Dev Rossi",
    traits: ["City breaks", "Left a cart", "Opens email", "1 past booking", "Price aware"],
    channel: "Email · 10% off",
    title: "Still deciding?",
    body: "Your city break is held for a day.",
    status: "Pending",
  },
  {
    name: "Ayla Kern",
    traits: ["Loyalty gold", "4 bookings 12m", "Can upgrade", "SMS opt-in", "High value"],
    channel: "SMS · Loyalty",
    title: "A little extra",
    body: "Your next stay comes with an upgrade.",
    status: "Converted",
  },
];

function Personalized() {
  return (
    <div className="rounded-3xl bg-[var(--ss-surface)] p-5 shadow-[var(--ss-shadow)] @5xl:px-[21px]">
      <p className="text-center font-mono text-[10px] text-[var(--ss-muted)] uppercase">One decision per person</p>
      <div className="mt-4 grid gap-4 @3xl:grid-cols-[172px_1fr] @5xl:gap-[42px]">
        <div>
          <p className="inline-flex h-[35px] items-center gap-2 rounded-full bg-[var(--ss-cobalt)] px-4 text-[13px] font-medium whitespace-nowrap text-white">
            <SlidersHorizontal className="h-3 w-3" aria-hidden="true" /> Personal decision
          </p>
          <p className="mt-3 text-[13px] leading-[18px] text-[var(--ss-muted)]">
            Agents score every offer, channel, and moment, then pick one for each customer.
          </p>
        </div>
        <ul className="grid gap-3.5 @xl:grid-cols-3">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex min-w-0 flex-col">
              <div className="rounded-xl border border-[var(--ss-line)] bg-[var(--ss-raised)] p-3">
                <p className="flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap">
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--ss-soft)] text-[var(--ss-muted)]">
                    <User className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {person.name}
                </p>
                <ul className="mt-2.5 font-mono text-[10px] leading-4 text-[var(--ss-muted)] uppercase">
                  {person.traits.map((trait) => (
                    <li key={trait} className="whitespace-nowrap">
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="my-2.5 ml-3.5 h-3.5 w-px bg-[var(--ss-cobalt)]" />
              <div
                className={`rounded-xl border p-3 text-[11px] leading-[14px] shadow-[0_14px_16px_-10px_rgb(35_35_20_/_0.25)] ${
                  person.dark
                    ? "border-[#14141a] bg-[#14141a] text-white/70"
                    : "border-[var(--ss-line)] bg-[var(--ss-raised)] text-[var(--ss-muted)]"
                }`}
              >
                <p className={`font-mono text-[9px] uppercase ${person.dark ? "text-[#8ea0ff]" : "text-[var(--ss-link)]"}`}>
                  {person.channel}
                </p>
                <p className={`mt-1.5 text-[13px] font-semibold ${person.dark ? "text-white" : "text-[var(--ss-ink)]"}`}>
                  {person.title}
                </p>
                <p className="mt-1">{person.body}</p>
              </div>
              <span
                className={`mt-2.5 self-center rounded px-2 font-mono text-[10px] leading-4 uppercase ${
                  person.status === "Converted"
                    ? "bg-[#2f7a4c]/15 text-[var(--ss-success)]"
                    : "bg-[var(--ss-soft)] text-[var(--ss-muted)]"
                }`}
              >
                {person.status === "Converted" ? "✓ " : "• "}
                {person.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Workflow() {
  return (
    <section id="workflow" className="pt-10 pb-16 @5xl:pt-[128px] @5xl:pb-[180px]">
      <div className="ss-wrap">
        <h2 className="ss-display">
          Run like a
          <br />
          bigger team
        </h2>
        <p className="mt-4 max-w-[790px] text-lg leading-6 tracking-[-0.01em] text-[var(--ss-muted)] @5xl:mt-[22px] @5xl:text-2xl @5xl:leading-[31px]">
          Agents learn how your business works, clear the routine jobs, and shape each customer&rsquo;s next
          step, inside the limits you set.
        </p>

        <div className="mt-10 flex flex-col items-center @5xl:mt-[74px] @5xl:flex-row">
          <p className="w-full rounded-xl bg-[var(--ss-raised)] px-5 py-[18px] text-base leading-[17px] tracking-[-0.02em] shadow-[var(--ss-shadow)] @5xl:w-[386px]">
            Can you write up how repeat buyers behaved this week and what we should do next?
          </p>
          <span className="h-14 w-0.5 bg-[var(--ss-cobalt)] @5xl:h-0.5 @5xl:w-auto @5xl:flex-1" />
          <p className="flex h-[58px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ss-cobalt)] text-base text-white @5xl:w-[294px]">
            <CircleDot className="h-4 w-4" aria-hidden="true" /> Waking the agents
          </p>
        </div>

        <Connector from="right" to="left" label="Reading past behavior" />
        <Stage
          side="left"
          title="Find weak campaigns"
          body="Agents check your repeat buyer programs around the clock, separate what works from what does not, and show you where sales are slipping."
        >
          <AgentChat />
        </Stage>
        <Connector from="left" to="right" label="Choosing next steps" />
        <Stage
          side="right"
          title="Build playbooks"
          body="Describe the work once in plain language. Triggers, steps, approvals, and limits become a playbook that agents follow every time."
        >
          <Playbook />
        </Stage>
        <Connector from="right" to="left" label="Checking the playbook" />
        <Stage
          side="left"
          title="Automate repeat work"
          body="Hand the routine to agents. They write the test plan, set up the campaign in your tools, and adjust it as results come in."
        >
          <BuilderAndRun />
        </Stage>
        <Connector from="left" to="right" label="Finding who signs off" />
        <Stage
          side="right"
          title="Speed up approvals"
          body="Each decision goes to the right person in the chat your team already uses. They approve or comment, and work picks up from there."
        >
          <Approvals />
        </Stage>
        <Connector from="right" to="left" label="Tailoring each message" />
        <Stage
          side="left"
          title="Personalize at scale"
          body="Signal makes the call for every customer as it happens, weighing content, offer, channel, and timing to give each one something of their own."
        >
          <Personalized />
        </Stage>
        <Connector from="left" to="center" />

        <div className="text-center">
          <h2 className="ss-title">Run like a bigger team</h2>
          <p className="mt-5 text-lg leading-6 tracking-[-0.01em] text-[var(--ss-muted)] @5xl:mt-7 @5xl:text-xl">
            Give agents the busywork and keep your time for strategy
          </p>
          <ActionLink href="#cta" tone="cobalt" className="mt-8">
            Request a Demo
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
