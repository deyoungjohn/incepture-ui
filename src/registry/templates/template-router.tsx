"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronUp, Layers } from "lucide-react";
import type { TemplatePageSpec } from "@/lib/registry-meta";
import { SkylinePreview } from "./skyline-saas/skyline-preview";
import { ObsidianPreview } from "./obsidian-crypto/obsidian-preview";
import { OpenRailRealPreview } from "./openrail/openrail-preview";
import { CartlyRealPreview } from "./cartly/cartly-preview";
import { TemperRealPreview } from "./temper/temper-preview";
import { SignalStudioLanding } from "./signal-studio/landing-page";
import { CulvertLanding } from "./culvert-devtool/landing-page";
import { PlumbLanding } from "./plumb-agentic/landing-page";

function renderTemplatePage(slug: string, subpath: string[]) {
  if (slug === "skyline-saas") {
    return <SkylinePreview subpath={subpath} />;
  }

  if (slug === "obsidian-crypto") {
    return <ObsidianPreview subpath={subpath} />;
  }

  if (slug === "openrail") {
    return <OpenRailRealPreview subpath={subpath} />;
  }

  if (slug === "cartly") {
    return <CartlyRealPreview subpath={subpath} />;
  }

  if (slug === "temper") {
    return <TemperRealPreview subpath={subpath} />;
  }

  if (slug === "signal-studio") {
    return <SignalStudioLanding />;
  }

  if (slug === "culvert-devtool") {
    return <CulvertLanding />;
  }

  if (slug === "plumb-agentic") {
    return <PlumbLanding />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-8 text-sm">
      Template preview unavailable for &ldquo;{slug}&rdquo;.
    </div>
  );
}

/**
 * Frameless multi-page preview host for `/templates/[slug]/preview` and
 * `/templates/[slug]/preview/[...path]`.
 */
export function TemplatePreviewRouter({
  slug,
  subpath,
  pages,
}: {
  slug: string;
  subpath: string[];
  pages: TemplatePageSpec[];
}) {
  const [open, setOpen] = useState(false);
  const currentKey = subpath.join("/");

  return (
    <div className="relative min-h-screen">
      {renderTemplatePage(slug, subpath)}

      {/* Collapsible Floating Route Switcher */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        {open && (
          <div className="max-h-[70vh] w-64 overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950/95 p-2 text-white shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Template Routes
              </span>
              <Link
                href={`/templates/${slug}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-400 hover:underline"
              >
                <ArrowLeft className="h-3 w-3" />
                Workbench
              </Link>
            </div>
            <div className="mt-1.5 space-y-0.5">
              {pages.map((pg) => {
                const href = pg.subpath
                  ? `/templates/${slug}/preview/${pg.subpath}`
                  : `/templates/${slug}/preview`;
                const isActive = currentKey === pg.subpath;
                return (
                  <Link
                    key={pg.subpath || "root"}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                      isActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-neutral-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{pg.label}</span>
                    <span className="font-mono text-[10px] text-neutral-400">
                      /{pg.subpath}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-neutral-950/90 px-3.5 py-2 font-mono text-[11px] font-medium text-white shadow-xl backdrop-blur-md transition hover:bg-neutral-900 cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#3b93ff]" />
          <span>/{currentKey || "landing"}</span>
          <ChevronUp
            className={`h-3.5 w-3.5 text-neutral-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
