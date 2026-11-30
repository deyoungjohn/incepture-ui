"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  heading?: string;
  subheading?: string;
  items?: FaqItem[];
  defaultOpenIndex?: number | null;
  allowMultiple?: boolean;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "How do I import a component from ui.incepture.dev?",
    answer:
      "Run the one-line CLI command shown beneath any block (npx shadcn@latest add https://ui.incepture.dev/r/<slug>.json) to copy the TypeScript component and any companion API routes straight into your repository, or switch to the Code tab to copy individual files manually.",
  },
  {
    question: "Do I have to install a runtime UI library or dependency lock-in?",
    answer:
      "No. Every block is copied directly into your codebase as plain React + Tailwind CSS source code. You own 100% of the markup and styles, so you can edit, restyle, or strip anything during a hackathon without fighting a wrapper package.",
  },
  {
    question: "How do server-rendered and API-backed blocks work on Vercel?",
    answer:
      "Full-stack blocks include both the client component and a Next.js App Router Route Handler (route.ts). When deployed to Vercel, static pages stay cached at the edge while streaming chat and API routes run automatically on serverless compute.",
  },
  {
    question: "Are all sections ready for Tailwind CSS v4 and AMOLED dark mode?",
    answer:
      "Yes. Every component is written for Tailwind CSS v4 with clean utility classes and pure #000000 jet-black surfaces so OLED pixels stay completely off in dark mode.",
  },
  {
    question: "Can I customize the animations, layout, and copy?",
    answer:
      "Every section accepts typed props with sensible defaults and relies on standard CSS transitions—no heavy animation runtime required. Pass your own data array or edit the component file directly to match your brand.",
  },
  {
    question: "Is ui.incepture.dev free to use in hackathon and production projects?",
    answer:
      "Yes. All components and page sections in the registry are free to copy, modify, and ship in personal, hackathon, open-source, or commercial applications.",
  },
];

export function FaqAccordion({
  heading = "FAQ",
  subheading = "Common questions about importing and shipping blocks from ui.incepture.dev.",
  items = DEFAULT_FAQS,
  defaultOpenIndex = 0,
  allowMultiple = false,
}: FaqAccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>(
    defaultOpenIndex !== null ? [defaultOpenIndex] : []
  );

  function toggle(idx: number) {
    setOpenIndices((prev) => {
      const isOpen = prev.includes(idx);
      if (allowMultiple) {
        return isOpen ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return isOpen ? [] : [idx];
    });
  }

  return (
    <section className="w-full bg-black text-white px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-3 text-sm text-neutral-400">{subheading}</p>
          )}
        </div>

        <div className="mt-12 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div
                key={item.question}
                className={`rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-white/20 bg-[#111115]"
                    : "border-white/10 bg-[#0a0a0d] hover:border-white/15 hover:bg-[#0f0f13]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-xl"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-neutral-500 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm sm:text-base font-medium tracking-[-0.01em] text-white">
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-white/25 bg-white/10 text-white rotate-45"
                          : "border-white/10 bg-transparent text-neutral-400 rotate-0"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pl-[3.25rem] sm:pl-[3.5rem] text-sm leading-relaxed text-neutral-400">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
