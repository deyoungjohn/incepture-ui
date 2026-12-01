"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Eye,
  Monitor,
  Palette,
  Server,
  Smartphone,
  Tablet,
  Terminal,
} from "lucide-react";
import type { RegistryItemWithCode } from "@/lib/registry-meta";
import { REGISTRY_BASE_URL } from "@/lib/registry-meta";
import { RegistryPreview } from "./registry-preview";

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: "w-full",
  tablet: "w-full max-w-[768px] mx-auto border-x border-[var(--line)]",
  mobile: "w-full max-w-[390px] mx-auto border-x border-[var(--line)]",
};

export function BlockWorkbench({
  item,
  showDetailLink = true,
}: {
  item: RegistryItemWithCode;
  showDetailLink?: boolean;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [accentColor, setAccentColor] = useState<string>(
    item.accentConfig?.defaultColor ?? ""
  );

  const cliCommand = `npx shadcn@latest add ${REGISTRY_BASE_URL}/r/${item.slug}.json`;
  const activeSource = item.sources[activeFileIdx] ?? item.sources[0];

  // Dynamically reflect the picked accentColor in the code snippet & copy payload
  const displayedCode = useMemo(() => {
    if (!item.accentConfig || !accentColor) return activeSource.content;
    const def = item.accentConfig.defaultColor;
    if (accentColor.toLowerCase() === def.toLowerCase()) {
      return activeSource.content;
    }
    return activeSource.content.replaceAll(def, accentColor);
  }, [activeSource.content, item.accentConfig, accentColor]);

  async function copyText(text: string, which: "code" | "cli") {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "code") {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1800);
      } else {
        setCopiedCli(true);
        setTimeout(() => setCopiedCli(false), 1800);
      }
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <article
      id={item.slug}
      className="scroll-mt-24 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] overflow-x-clip"
    >
      {/* Top metadata & controls bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
              {item.index}
            </span>
            <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--ink)]">
              {item.title}
            </h3>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              / {item.category}
            </span>
            {item.runtime === "fullstack" && (
              <span className="inline-flex items-center gap-1 rounded border border-[var(--line-strong)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)]">
                <Server className="h-3 w-3 text-[var(--accent)]" />
                Server Route
              </span>
            )}
          </div>
          <p className="max-w-2xl text-xs sm:text-sm text-[var(--ink-secondary)]">
            {item.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Live Accent Color Picker (updates preview + code simultaneously) */}
          {item.accentConfig && (
            <div
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1"
              aria-label={`Accent color picker for ${item.title}`}
            >
              <Palette className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              <div className="flex items-center gap-1">
                {item.accentConfig.presets.map((preset) => {
                  const selected =
                    accentColor.toLowerCase() === preset.value.toLowerCase();
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      title={preset.label}
                      aria-label={`Set accent color to ${preset.label}`}
                      onClick={() => setAccentColor(preset.value)}
                      style={{ backgroundColor: preset.value }}
                      className={`h-4 w-4 rounded-full transition cursor-pointer ${
                        selected
                          ? "ring-2 ring-white ring-offset-1 ring-offset-black scale-110"
                          : "opacity-80 hover:opacity-100"
                      }`}
                    />
                  );
                })}
              </div>
              <label className="ml-1 inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  aria-label="Custom accent hex color"
                  className="h-4 w-4 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <span className="font-mono text-[11px] uppercase text-[var(--ink-secondary)] tabular-nums">
                  {accentColor}
                </span>
              </label>
            </div>
          )}

          {/* Preview / Code switch */}
          <div
            className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--bg)] p-0.5"
            role="tablist"
            aria-label={`${item.title} view`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              onClick={() => setTab("preview")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                tab === "preview"
                  ? "bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              onClick={() => setTab("code")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                tab === "code"
                  ? "bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Code{item.sources.length > 1 ? ` (${item.sources.length})` : ""}</span>
            </button>
          </div>

          {/* Viewport switcher */}
          {tab === "preview" && (
            <div
              className="hidden sm:inline-flex rounded-lg border border-[var(--line)] bg-[var(--bg)] p-0.5"
              aria-label="Preview viewport width"
            >
              {(
                [
                  { id: "desktop", icon: Monitor, label: "Desktop" },
                  { id: "tablet", icon: Tablet, label: "Tablet" },
                  { id: "mobile", icon: Smartphone, label: "Mobile" },
                ] as const
              ).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewport(id)}
                  title={label}
                  aria-label={`${label} viewport`}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition cursor-pointer ${
                    viewport === id
                      ? "bg-[var(--surface)] text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          )}

          {showDetailLink && (
            <Link
              href={`/blocks/${item.slug}`}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--line)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            >
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Stage: Preview or Code */}
      {tab === "preview" ? (
        <div className="bg-[var(--surface)] overflow-x-clip">
          <div className={`transition-all duration-300 ${VIEWPORT_WIDTH[viewport]}`}>
            <RegistryPreview
              slug={item.slug}
              accentColor={item.accentConfig ? accentColor : undefined}
            />
          </div>
        </div>
      ) : (
        <div className="bg-[var(--code-bg)] text-[var(--code-ink)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {item.sources.map((src, idx) => (
                <button
                  key={src.targetPath}
                  type="button"
                  onClick={() => setActiveFileIdx(idx)}
                  className={`rounded px-2.5 py-1 font-mono text-xs transition cursor-pointer ${
                    idx === activeFileIdx
                      ? "bg-white/15 text-white"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => copyText(displayedCode, "code")}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 font-mono text-xs text-stone-200 transition hover:bg-white/10 cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy file</span>
                </>
              )}
            </button>
          </div>

          <pre className="max-h-[460px] overflow-auto p-4 font-mono text-xs leading-relaxed">
            <code>{displayedCode}</code>
          </pre>
        </div>
      )}

      {/* Bottom CLI import bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--bg)] px-5 py-3">
        <div className="flex items-center gap-2 overflow-x-auto font-mono text-xs text-[var(--ink-secondary)]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
          <code className="whitespace-nowrap">{cliCommand}</code>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`/r/${item.slug}.json`}
            className="font-mono text-[11px] text-[var(--ink-muted)] underline underline-offset-4 transition hover:text-[var(--ink)]"
          >
            JSON
          </a>
          <button
            type="button"
            onClick={() => copyText(cliCommand, "cli")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)] transition hover:border-[var(--line-strong)] cursor-pointer"
          >
            {copiedCli ? (
              <>
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span>Copied CLI</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy CLI</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
