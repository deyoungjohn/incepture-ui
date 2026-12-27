"use client";

import "./tokens.css";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { signalFont } from "./fonts";
import { Hero } from "./hero";
import { Journeys } from "./journeys";
import { Platform } from "./platform";
import { Brands, DecisionStream, Stories } from "./proof";
import { ActionLink, Brand } from "./shared";
import { Workflow } from "./workflow";

const NAV = [
  { label: "Workflow", href: "#workflow" },
  { label: "Stories", href: "#stories" },
  { label: "Security", href: "#enterprise" },
];

const PRODUCTS = [
  { label: "Signal Studio", href: "#platform" },
  { label: "Signal Decisioning", href: "#platform" },
];

function Header() {
  const [productsOpen, setProductsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-40 bg-[var(--ss-canvas)]"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setProductsOpen(false);
        setMenuOpen(false);
      }}
    >
      <div className="ss-wrap flex h-16 items-center justify-between @5xl:h-[72px]">
        <a href="#" aria-label="Signal home">
          <Brand />
        </a>
        <div className="flex items-center gap-3">
          <nav className="mr-[30px] hidden items-center gap-[34px] text-base tracking-[-0.01em] text-[var(--ss-muted)] @5xl:flex" aria-label="Main">
            {NAV.map((item) => (
              <a key={item.label} href={item.href} className="transition-colors hover:text-[var(--ss-ink)]">
                {item.label}
              </a>
            ))}
            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                onClick={() => setProductsOpen((open) => !open)}
                className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-[var(--ss-ink)]"
              >
                Products
                <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {productsOpen && (
                <div className="absolute top-full right-0 mt-4 w-56 rounded-xl border border-[var(--ss-line)] bg-[var(--ss-surface)] p-2 shadow-[var(--ss-shadow)]">
                  {PRODUCTS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="block rounded-lg px-3 py-2 text-[var(--ss-ink)] hover:bg-[var(--ss-soft)]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <a
            href="#cta"
            className="hidden h-9 items-center rounded-[10px] bg-[var(--ss-cobalt)] px-5 text-base tracking-[-0.01em] text-white transition-colors hover:bg-[var(--ss-cobalt-hover)] @5xl:inline-flex"
          >
            Request a demo
          </a>
          <span className="mx-1 hidden h-5 w-0.5 bg-[var(--ss-line)] @5xl:block" />
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--ss-link)] @5xl:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="absolute inset-x-0 top-full border-b border-[var(--ss-line)] bg-[var(--ss-canvas)] px-5 pb-6 @5xl:hidden" aria-label="Mobile">
          {[...NAV, ...PRODUCTS].map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-2xl tracking-[-0.03em]">
              {item.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex h-12 items-center justify-center rounded-xl bg-[var(--ss-cobalt)] text-white"
          >
            Request a Demo
          </a>
        </nav>
      )}
    </header>
  );
}

function StarRing() {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" fill="currentColor" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <path
          key={index}
          transform={`rotate(${index * 30} 40 40) translate(40 6) rotate(${index * -30})`}
          d="M0-6 1.6-2h4.2L2.4.6l1.3 4.2L0 2.2l-3.7 2.6 1.3-4.2L-5.8-2h4.2z"
        />
      ))}
    </svg>
  );
}

const TRUST = [
  {
    title: ["SOC 2 Type II", "Certified"],
    body: "Security and controls checked by independent auditors.",
    icon: (
      <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
        <path d="M40 8 68 17v24c0 14-12 25-28 32C24 66 12 55 12 41V17zM29 40l8 8 14-15" />
      </svg>
    ),
  },
  {
    title: ["Private By", "Design"],
    body: "Your customer data never trains shared models or leaves your account.",
    icon: (
      <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
        <path d="M15 32h50v40H15zM29 32V20a11 11 0 0 1 22 0v12M40 45v14" />
      </svg>
    ),
  },
  { title: ["GDPR", "Compliant"], body: "Meets GDPR and other data protection rules worldwide.", icon: <StarRing /> },
];

function Enterprise() {
  return (
    <section id="enterprise" className="bg-[var(--ss-band)] py-16 text-[var(--ss-cream)] @5xl:py-[128px]">
      <div className="ss-wrap">
        <div className="grid items-end gap-6 @5xl:grid-cols-[1fr_400px]">
          <h2 className="ss-title">
            <span className="text-[#8f8f86]">Cleared by security.</span>
            <br />
            Ready for scale.
          </h2>
          <p className="max-w-[360px] text-xl leading-[26px] tracking-[-0.01em]">
            Security, privacy, and uptime come first, which is why careful teams around the world run on Signal.
          </p>
        </div>
        <ul className="mt-10 grid gap-10 @5xl:mt-[128px] @5xl:grid-cols-3 @5xl:gap-4">
          {TRUST.map((item) => (
            <li key={item.title[0]} className="border-l-4 border-[var(--ss-cobalt)] pl-5">
              {item.icon}
              <h3 className="mt-8 text-2xl leading-none tracking-[-0.04em] @5xl:mt-[50px] @5xl:text-[clamp(36px,3.75cqw,52px)] @5xl:leading-[0.95]">
                {item.title[0]} <br className="hidden @5xl:block" />
                {item.title[1]}
              </h3>
              <p className="mt-3 max-w-[310px] text-lg leading-[19px] tracking-[-0.03em] text-[#a0a097]">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FOOTER = [
  { title: "Company", links: [{ label: "Stories", href: "#stories" }] },
  { title: "Product", links: [{ label: "Platform", href: "#platform" }] },
  {
    title: "Resources",
    links: [
      { label: "Workflow", href: "#workflow" },
      { label: "Security", href: "#enterprise" },
    ],
  },
];

function Footer() {
  return (
    <footer id="cta" className="relative overflow-hidden bg-[var(--ss-cobalt)] text-[var(--ss-cream)]">
      <div className="ss-dots absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
      <div className="ss-wrap relative pt-20 pb-10 @5xl:pt-[180px]">
        <h2 className="ss-title">
          Turn every signal
          <br />
          into the next step.
        </h2>
        <div className="mt-6 flex flex-col gap-3 @3xl:flex-row @3xl:gap-4 @5xl:mt-[30px]">
          <ActionLink href="#cta" tone="white">
            Request a Demo
          </ActionLink>
          <ActionLink href="#workflow" tone="dark">
            See how it works
          </ActionLink>
        </div>
        <p className="ss-wordmark mt-[72px] @5xl:mt-[130px]" aria-hidden="true">
          signal
        </p>
        <div className="mt-8 flex flex-col-reverse gap-8 @5xl:mt-10 @5xl:flex-row @5xl:justify-between">
          <div className="flex flex-col-reverse gap-6 @5xl:flex-col @5xl:justify-between">
            <p className="font-mono text-xs uppercase">© 2026 Signal. All rights reserved.</p>
            <p className="flex items-center gap-3 text-base">
              <a href="#cta" className="hover:underline">Terms</a>
              <span className="h-1 w-1 rounded-full bg-current opacity-60" />
              <a href="#cta" className="hover:underline">Privacy</a>
            </p>
          </div>
          <div className="grid gap-6 @3xl:grid-cols-3 @5xl:w-[592px] @5xl:gap-0">
            {FOOTER.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs uppercase opacity-80">{group.title}</h3>
                <ul className="mt-4 space-y-4 text-lg leading-[26px]">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="hover:underline">{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SignalStudioLanding({ embedded = false }: { embedded?: boolean } = {}) {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [paused, setPaused] = useState(false);
  const motion = { paused, onToggle: () => setPaused((value) => !value) };

  return (
    <div
      className={`ss-root @container ${signalFont}`}
      data-embedded={embedded ? "true" : undefined}
      data-paused={paused ? "" : undefined}
    >
      {bannerOpen && (
        <div className="relative flex h-10 items-center justify-start bg-[var(--ss-cobalt)] px-5 text-sm text-white @3xl:justify-center @3xl:text-base">
          <a href="#platform" className="inline-flex items-center gap-1 font-medium tracking-[-0.02em] hover:underline">
            Signal Introduces Studio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setBannerOpen(false)}
            className="absolute right-3 flex h-8 w-8 cursor-pointer items-center justify-center @5xl:right-9"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <Header />
      <main>
        <Hero paused={paused} />
        <Brands {...motion} />
        <Journeys />
        <Platform />
        <Workflow />
        <DecisionStream {...motion} />
        <Stories {...motion} />
        <Enterprise />
      </main>
      <Footer />
    </div>
  );
}
