"use client";

import { useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Agents } from "./agents";
import { Closing, Footer, Questions, Voices } from "./closing";
import { InspectDemo, ProtectDemo, ShareDemo } from "./demos";
import { FlatPrice, MoreThanLinks, Protocols, Regions } from "./features";
import { culvertFont } from "./fonts";
import { Hero, Quote, Teams } from "./hero";
import { Brand, KeyHint } from "./shared";
import { Team } from "./team";
import "./tokens.css";

const NAV = [
  ["Features", "#features"],
  ["Teams", "#teams"],
  ["FAQ", "#faq"],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--cv-line)] bg-[var(--cv-canvas)]/85 backdrop-blur-md">
      <div className="flex h-[62px] items-center pr-3 pl-4 @3xl:pr-4 @3xl:pl-[22px]">
        <a href="#top" aria-label="Culvert home">
          <Brand />
        </a>
        <nav aria-label="Main" className="ml-auto flex items-center gap-3 text-sm font-medium @3xl:gap-6">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} className="hidden text-[var(--cv-ink)]/80 transition-colors hover:text-[var(--cv-ink)] @3xl:block">
              {label}
            </a>
          ))}
          <a href="#start" className="whitespace-nowrap text-[var(--cv-ink)]/80 transition-colors hover:text-[var(--cv-ink)]">
            Log in
          </a>
          <ThemeToggle className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--cv-ink)]/80 transition-colors hover:bg-[var(--cv-line)] hover:text-[var(--cv-ink)]" />
          <a
            href="#start"
            className="inline-flex h-[38px] items-center gap-2 rounded-lg bg-[var(--cv-button)] px-4 font-semibold tracking-[-0.01em] whitespace-nowrap text-[var(--cv-button-ink)] transition-opacity hover:opacity-85 @3xl:pr-2"
          >
            <span>Start<span className="hidden @[380px]:inline"> building</span></span>
            <KeyHint>S</KeyHint>
          </a>
        </nav>
      </div>
    </header>
  );
}

/** S and D follow the two main links, as their key hints say. */
function useShortcuts(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const id = { s: "start", d: "install" }[event.key.toLowerCase()];
      if (id) document.getElementById(id)?.scrollIntoView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}

export function CulvertLanding({ embedded = false }: { embedded?: boolean }) {
  useShortcuts(!embedded);
  return (
    <div id="top" data-embedded={embedded || undefined} className={`cv-root @container ${culvertFont}`}>
      <div className="mx-auto max-w-[1280px] @3xl:px-4">
        <div className="border-[var(--cv-line)] @3xl:border-x">
          <Header />
          <main>
            <Hero />
            <Teams />
            <Quote />
            <InspectDemo />
            <ShareDemo />
            <ProtectDemo />
            <Agents />
            <MoreThanLinks />
            <Protocols />
            <FlatPrice />
            <Regions />
            <Team />
            <Questions />
            <Voices />
            <Closing />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
