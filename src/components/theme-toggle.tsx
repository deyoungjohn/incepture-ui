"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "incepture-ui-theme";
const THEME_EVENT = "incepture-theme-change";

export type ThemeRectStart =
  | "bottom-up"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center";

const RECT_FROM: Record<ThemeRectStart, string> = {
  "bottom-up": "inset(100% 0 0 0)",
  "top-left": "inset(0 100% 100% 0)",
  "top-right": "inset(0 0 100% 100%)",
  "bottom-left": "inset(100% 100% 0 0)",
  "bottom-right": "inset(100% 0 0 100%)",
  center: "inset(50% 50% 50% 50%)",
};

export interface ThemeToggleProps {
  /** Rectangle View-Transition reveal origin (defaults to bottom-up) */
  start?: ThemeRectStart;
  className?: string;
}

export function ThemeToggle({
  start = "bottom-up",
  className,
}: ThemeToggleProps) {
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      const stored = (() => {
        try {
          return localStorage.getItem(STORAGE_KEY);
        } catch {
          return null;
        }
      })();
      const isDark = stored !== "light";
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
      document.documentElement.classList.toggle("dark", isDark);
      setDark(isDark);
      setMounted(true);
    };

    syncFromDom();
    window.addEventListener(THEME_EVENT, syncFromDom);
    return () => window.removeEventListener(THEME_EVENT, syncFromDom);
  }, []);

  function applyTheme(nextDark: boolean) {
    const nextValue = nextDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextValue);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextValue);
    } catch {
      // ignore storage errors
    }
    setDark(nextDark);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  function toggleTheme() {
    const nextDark = !dark;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (reduce || typeof doc.startViewTransition !== "function") {
      applyTheme(nextDark);
      return;
    }

    const root = document.documentElement;
    root.style.setProperty("--theme-vt-from", RECT_FROM[start]);
    root.dataset.themeVt = "rect";

    const vt = doc.startViewTransition(() => {
      applyTheme(nextDark);
    });

    vt.finished.finally(() => {
      delete root.dataset.themeVt;
    });
  }

  return (
    <button
      type="button"
      id="theme-toggle"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className={
        className ??
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink-secondary)] transition hover:border-[var(--line-strong)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
      }
    >
      {mounted && dark ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
