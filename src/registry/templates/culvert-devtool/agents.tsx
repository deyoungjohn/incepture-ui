"use client";

import { useRef, useState, type ReactNode } from "react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { Band, PauseButton, useInView, useTicker } from "./shared";

const STEPS = ["Open a public link", "Publish a Snapshot", "Set a password", "Trace a failing webhook"];

const Hit = ({ children }: { children: ReactNode }) => <span className="text-[#a7e68f]">{children}</span>;
const Strong = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-[#e7e5e4]">{children}</strong>
);

function Prompt({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-2 rounded border border-[#44403c] bg-[#232222] px-3 py-2 text-[#e7e5e4]">
      <Hit>&gt;</Hit>
      <span>{children}</span>
    </p>
  );
}

function Call({ name, args, children }: { name: string; args: string; children: ReactNode }) {
  return (
    <div className="flex gap-2 text-[#a8a29e]">
      <Hit>●</Hit>
      <div className="min-w-0 break-words">
        <p>
          culvert - <Strong>{name}</Strong> {args}
        </p>
        <div className="flex gap-1.5">
          <span className="text-[#79716b]">⎿</span>
          <div className="min-w-0 break-words">{children}</div>
        </div>
      </div>
    </div>
  );
}

const Say = ({ children }: { children: ReactNode }) => <p className="text-[#f5f5f4]">{children}</p>;

const SESSION: { step: number; line: ReactNode }[] = [
  {
    step: 0,
    line: <Prompt>Send this prototype to the client. It has to stay up when I shut my laptop, and only they can see it.</Prompt>,
  },
  {
    step: 0,
    line: (
      <Say>
        I&apos;ll open a <Strong>public link</Strong>, attach a <Strong>Snapshot</Strong> to cover you while offline, then
        add a <Strong>password</Strong>.
      </Say>
    ),
  },
  {
    step: 0,
    line: (
      <Call name="open_link" args={'(MCP)(port: 3000, name: "lumora")'}>
        {'{"url":"'}
        <Hit>lumora.culvert.test</Hit>
        {'","state":"live","target":"http://localhost:3000"}'}
      </Call>
    ),
  },
  {
    step: 1,
    line: (
      <Call name="publish_snapshot" args={'(MCP)(url: "lumora.culvert.test", path: "~/lumora/dist")'}>
        Published to <Hit>https://lumora.culvert.test</Hit> (38 files, 1.6 MB).
      </Call>
    ),
  },
  {
    step: 2,
    line: (
      <Call name="set_password" args={'(MCP)(url: "lumora.culvert.test")'}>
        <p>lumora.culvert.test now asks for a password.</p>
        <p>
          <Hit>
            Password: <b className="font-semibold">quiet-otter-4417</b>
          </Hit>
        </p>
        <p>Pass it to the people who need access. You can read it back with get_access.</p>
      </Call>
    ),
  },
  {
    step: 2,
    line: (
      <Say>
        Done. It&apos;s live at <Hit>https://lumora.culvert.test</Hit>, password <Hit>quiet-otter-4417</Hit>.
      </Say>
    ),
  },
  { step: 2, line: <Say>When your laptop closes, the Snapshot answers on the same link.</Say> },
  { step: 3, line: <Prompt>The payments webhook keeps failing. Find out why.</Prompt> },
  {
    step: 3,
    line: (
      <Call name="list_traffic" args={'(MCP)(status: "5xx", last: 2)'}>
        <p>8c2e91d0 14:22:07 POST <b className="font-semibold text-[#f87171]">500</b> 412ms</p>
        <p>37af05b4 14:21:58 POST <b className="font-semibold text-[#f87171]">500</b> 398ms</p>
      </Call>
    ),
  },
  {
    step: 3,
    line: (
      <Call name="get_request" args={'(MCP)(id: "8c2e91d0")'}>
        <p>POST /webhooks/payments</p>
        <p className="text-[#f87171]">{'{"error":"signature check failed"}'}</p>
      </Call>
    ),
  },
  {
    step: 3,
    line: (
      <Say>
        The handler parses the body before it checks the signature. Verify the <Strong>raw body</Strong> first, then replay.
      </Say>
    ),
  },
];
const POSTER = SESSION.findLastIndex((entry) => entry.step === 2) + 1;
/** Extra ticks to leave the finished session on screen. */
const HOLD = 5;

export function Agents() {
  const reduced = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [count, setCount] = useState(1);
  const [picked, setPicked] = useState(false);
  const paused = choice ?? reduced;
  const shown = reduced && choice === null && !picked ? POSTER : Math.min(count, SESSION.length);
  const step = SESSION[shown - 1].step;
  useTicker(() => setCount((current) => (current >= SESSION.length + HOLD ? 1 : current + 1)), 1500, inView && !paused);

  const show = (index: number) => {
    setPicked(true);
    // Still pages show the whole step; playing ones start it.
    const last = SESSION.findLastIndex((entry) => entry.step === index);
    setCount((paused ? last : SESSION.findIndex((entry) => entry.step === index)) + 1);
  };

  return (
    <Band className="p-2">
      <div ref={ref} data-paused={paused} className="rounded-xl bg-[#181818] p-3 text-white @3xl:p-4">
        <div className="grid grid-cols-1 border border-[#44403c] @5xl:h-[562px] @5xl:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div className="flex gap-6 px-6 pt-8 pb-8 @3xl:px-12 @3xl:pt-10">
              <span className="cv-mono text-[min(42px,calc(20.5px+2.44cqw))] leading-[1.05] font-[350] tracking-[-0.05em] text-[#79716b]">
                04
              </span>
              <div>
                <h2 className="cv-mono max-w-[433px] text-[min(42px,calc(20.5px+2.44cqw))] leading-[1.05] font-[350] tracking-[-0.05em]">
                  Everything above, <span className="cv-agents">agents</span> can run
                </h2>
                <p className="mt-5 max-w-[350px] text-lg leading-[25px] text-[#a8a29e] @3xl:text-xl">
                  Through MCP or the command line, from any coding agent.
                </p>
              </div>
            </div>
            <ul>
              {STEPS.map((label, index) => (
                <li key={label} className="border-t border-[#44403c] last:border-b @5xl:last:border-b-0">
                  <button
                    type="button"
                    onClick={() => show(index)}
                    aria-current={index === step ? "step" : undefined}
                    className={`cv-mono flex h-12 w-full cursor-pointer items-center gap-3 pl-6 text-left text-sm font-[350] transition-colors hover:text-white @3xl:pl-[92px] ${
                      index === step ? "text-[#f5f5f4]" : "text-[#8a827c]"
                    }`}
                  >
                    <span className="w-4 text-[#a7e68f]" aria-hidden="true">
                      {index === step ? ">" : index < step ? "●" : ""}
                    </span>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[560px] overflow-hidden border-[#44403c] @5xl:h-auto @5xl:border-l">
            <div className="cv-mono absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-[12px] leading-[1.7] font-[350] @3xl:text-[13.7px]">
              {SESSION.slice(0, shown).map((entry, index) => (
                <div key={index} className="cv-in">
                  {entry.line}
                </div>
              ))}
            </div>
            <PauseButton
              paused={paused}
              onToggle={() => setChoice(!paused)}
              label="agent session"
              className="absolute top-1 right-1 bg-[#181818]"
            />
          </div>
        </div>
      </div>
    </Band>
  );
}
