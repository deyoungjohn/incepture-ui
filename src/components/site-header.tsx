import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const PRIMARY_NAV = [
  { href: "/templates", label: "Templates" },
  { href: "/hero", label: "Hero" },
  { href: "/cta", label: "CTA" },
  { href: "/features", label: "Features" },
  { href: "/carousel", label: "Carousel" },
  { href: "/footer", label: "Footer" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.025em] text-[var(--ink)] shrink-0"
        >
          <svg
            className="h-5 w-5 text-[var(--accent)]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.38"
            />
            <circle cx="12" cy="12" r="4" fill="currentColor" />
          </svg>
          <span>
            <span className="font-mono text-xs text-[var(--accent)] mr-1">ui.</span>
            incepture
            <span className="font-normal text-[var(--ink-muted)]">.dev</span>
          </span>
        </Link>

        <nav
          aria-label="Primary categories"
          className="hidden md:flex items-center gap-6 text-sm text-[var(--ink-secondary)]"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="/r/registry.json"
            className="font-mono text-xs text-[var(--ink-muted)] transition hover:text-[var(--ink)]"
          >
            /r/registry.json
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://github.com/deyoungjohn/incepture-ui"
            rel="noopener"
            aria-label="Incepture UI on GitHub"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-3 text-xs font-medium text-[var(--ink)] transition hover:border-[var(--line-strong)] hover:bg-[var(--surface)]"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
              />
            </svg>
            <span className="hidden sm:inline">GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>
        </div>
      </div>
    </header>
  );
}
