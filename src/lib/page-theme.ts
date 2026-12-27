import { useSyncExternalStore } from "react";

export type PageTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "incepture-ui-theme";
export const THEME_EVENT = "incepture-theme-change";

/** Theme the page currently shows. `data-theme` wins over the `dark` class. */
export function readPageTheme(): PageTheme {
  const root = document.documentElement;
  const attr = root.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return root.classList.contains("dark") ? "dark" : "light";
}

/** Set, store, and announce the page theme so every toggle on the page stays in sync. */
export function applyPageTheme(next: PageTheme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"],
  });
  return () => observer.disconnect();
}

/** Current page theme, updated whenever any toggle changes it. */
export function usePageTheme(): PageTheme {
  return useSyncExternalStore(subscribe, readPageTheme, () => "dark");
}
