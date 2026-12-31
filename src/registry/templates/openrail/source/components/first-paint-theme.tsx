"use client";

import { useEffect, useRef } from "react";

const SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||t!=='dark'&&matchMedia('(prefers-color-scheme: light)').matches)document.currentScript.parentElement.dataset.first='light'}catch(e){}`;

/**
 * Marks the template's root as light before the first paint, which is dark otherwise. It leaves <html> alone, so any
 * layout can hydrate, and drops the mark once the theme provider has set the real theme.
 */
export function FirstPaintTheme() {
  const script = useRef<HTMLScriptElement>(null);
  useEffect(() => {
    let frame = 0;
    const release = () => {
      if (document.documentElement.dataset.theme) script.current?.parentElement?.removeAttribute("data-first");
      else frame = requestAnimationFrame(release);
    };
    release();
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <script
      ref={script}
      // Only the server's copy should run. A script React creates in the browser never does, and React warns about it.
      type={typeof window === "undefined" ? "text/javascript" : "application/json"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
