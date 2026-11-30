"use client";

import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

export interface NavbarLink {
  label: string;
  href: string;
}

export interface NavbarCommandProps {
  brand?: string;
  links?: NavbarLink[];
  ctaLabel?: string;
  ctaHref?: string;
  onOpenSearch?: () => void;
}

export function NavbarCommand({
  brand = "acme.dev",
  links = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Docs", href: "#docs" },
    { label: "Changelog", href: "#changelog" },
  ],
  ctaLabel = "Start building",
  ctaHref = "#start",
  onOpenSearch,
}: NavbarCommandProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-stone-200 bg-stone-50/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-stone-900 dark:text-stone-100"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-stone-900 text-[11px] font-mono text-stone-50 dark:bg-stone-100 dark:text-stone-950">
            A
          </span>
          <span>{brand}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-stone-600 transition hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-500 transition hover:border-stone-300 hover:text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400 dark:hover:border-stone-700"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search...</span>
            <kbd className="ml-2 rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] dark:border-stone-700 dark:bg-stone-800">
              ⌘K
            </kbd>
          </button>

          <a
            href={ctaHref}
            className="hidden sm:inline-flex items-center rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-700 dark:border-stone-800 dark:text-stone-300"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-stone-200 bg-stone-50 px-5 py-4 md:hidden dark:border-stone-800 dark:bg-stone-950">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-stone-50 dark:bg-stone-100 dark:text-stone-950"
            >
              {ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
