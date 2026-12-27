"use client";

import { useTheme } from "next-themes";
import { applyPageTheme, usePageTheme } from "./page-theme";

/**
 * `useTheme` for template components. Standalone templates mount a theme provider and use it.
 * Embedded previews don't, so they read and change the host page's theme instead.
 */
export function useTemplateTheme(): {
  resolvedTheme: string | undefined;
  setTheme: (theme: "light" | "dark") => void;
} {
  const { resolvedTheme, setTheme, themes } = useTheme();
  const pageTheme = usePageTheme();
  const hasProvider = themes.length > 0;
  return hasProvider
    ? { resolvedTheme, setTheme }
    : { resolvedTheme: pageTheme, setTheme: applyPageTheme };
}
