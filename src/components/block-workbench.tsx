"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Layers,
  Link2,
  Monitor,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
  Terminal,
  Type,
} from "lucide-react";
import type { RegistryItemWithCode } from "@/lib/registry-meta";
import { getBlockHref, REGISTRY_BASE_URL } from "@/lib/registry-meta";
import { RegistryPreview } from "./registry-preview";

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  desktop: "w-full",
  tablet: "w-full max-w-[768px] mx-auto border-x border-[var(--line)]",
  mobile: "w-full max-w-[390px] mx-auto border-x border-[var(--line)]",
};

/**
 * Full section workbench rendered on dedicated `/{category}/{slug}` pages.
 * Renders both the interactive live preview and the 100% byte-identical source code
 * directly in the page so both humans and AI agents fetching the URL have immediate access.
 */
export function BlockWorkbench({ item }: { item: RegistryItemWithCode }) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [accentColor, setAccentColor] = useState<string>(
    item.accentConfig?.defaultColor ?? ""
  );

  const pageUrl = `${REGISTRY_BASE_URL}${getBlockHref(item)}`;
  const cliCommand = `npx shadcn@latest add ${REGISTRY_BASE_URL}/r/${item.slug}.json`;
  const activeSource = item.sources[activeFileIdx] ?? item.sources[0];

  const displayedCode = useMemo(() => {
    if (!item.accentConfig || !accentColor) return activeSource.content;
    const def = item.accentConfig.defaultColor;
    if (accentColor.toLowerCase() === def.toLowerCase()) {
      return activeSource.content;
    }
    return activeSource.content.replaceAll(def, accentColor);
  }, [activeSource.content, item.accentConfig, accentColor]);

  async function copyText(text: string, which: "code" | "cli" | "url") {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "code") {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1800);
      } else if (which === "cli") {
        setCopiedCli(true);
        setTimeout(() => setCopiedCli(false), 1800);
      } else {
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 1800);
      }
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="space-y-8">
      {/* Interactive Preview Stage */}
      <article
        id={item.slug}
        className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] overflow-x-clip"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                {item.index}
              </span>
              <h1 className="text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                {item.title}
              </h1>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                /{item.categorySlug}/{item.slug}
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
            {/* Live Accent Color Picker */}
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

            {/* Viewport switcher */}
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

            {/* Full-Viewport Preview link for Templates */}
            {item.categorySlug === "templates" && (
              <a
                href={`/templates/${item.slug}/preview`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-3 font-mono text-[11px] font-medium text-[var(--ink)] transition hover:bg-[var(--bg)]"
              >
                <span>Open Full Preview</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {/* Copy Agent Link */}
            <button
              type="button"
              onClick={() => copyText(pageUrl, "url")}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--btn-bg)] px-3 font-mono text-[11px] font-medium text-[var(--btn-ink)] transition hover:bg-[var(--btn-bg-hover)] cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied Agent URL</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Copy Agent URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Preview */}
        <div className="bg-[var(--surface)] overflow-x-clip">
          <div className={`transition-all duration-300 ${VIEWPORT_WIDTH[viewport]}`}>
            <RegistryPreview
              slug={item.slug}
              accentColor={item.accentConfig ? accentColor : undefined}
            />
          </div>
        </div>

        {/* CLI Import Bar */}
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
                  <Check className="h-3 w-3 text-emerald-400" />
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

      {/* Template Multi-Page Route Map (when templatePages is provided) */}
      {item.templatePages && item.templatePages.length > 0 && (
        <section
          aria-label="Template pages"
          className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
              <Layers className="h-4 w-4 text-[var(--accent)]" />
              <h2>Included Template Pages (Ready to Port)</h2>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              /templates/{item.slug}/preview/*
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {item.templatePages.map((pg) => {
              const previewHref = pg.subpath
                ? `/templates/${item.slug}/preview/${pg.subpath}`
                : `/templates/${item.slug}/preview`;
              return (
                <a
                  key={pg.subpath || "root"}
                  href={previewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3.5 transition hover:border-[var(--line-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      {pg.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition group-hover:text-[var(--ink)]" />
                  </div>
                  <p className="mt-1 break-words font-mono text-[11px] text-[var(--accent)]">
                    /{pg.subpath}
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                    {pg.description}
                  </p>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Design System & Agent Specification (SSR HTML for instant agent parsing) */}
      {item.designSystem && (
        <section
          aria-label="Design system specification"
          className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <Palette className="h-4 w-4 text-[var(--accent)]" />
                <h2>Design System &amp; Agent Specification</h2>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                {item.designSystem.aesthetic}
              </p>
            </div>
            <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
              Mode: {item.designSystem.themeMode}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Color Tokens */}
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Color Tokens
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.designSystem.colors.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5"
                  >
                    <span
                      aria-hidden="true"
                      style={{ background: c.value }}
                      className="h-7 w-7 shrink-0 rounded-md border border-white/15 shadow-inner"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--ink)] truncate">
                        {c.name}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--ink-muted)] truncate">
                        {c.value}
                      </p>
                      <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                        {c.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography & Radii */}
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <Type className="h-3.5 w-3.5" />
                  <h3>Typography Stack</h3>
                </div>
                <div className="space-y-2">
                  {item.designSystem.fonts.map((f) => (
                    <div
                      key={f.role}
                      className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--ink)]">
                          {f.family}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--accent)]">
                          {f.role} · {f.weights}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                        {f.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Radius Scale
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.designSystem.radii.map((r) => (
                    <span
                      key={r.token}
                      className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {r.token}: <strong className="text-[var(--ink)]">{r.value}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Edge Cases Handled */}
          <div className="border-t border-[var(--line)] pt-4 space-y-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
              <h3>Edge Cases Already Handled</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.designSystem.edgeCasesHandled.map((edge) => (
                <li
                  key={edge}
                  className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>{edge}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Byte-Identical Source Code Panel (rendered in SSR HTML for humans & AI agents) */}
      <section
        aria-label="Source code"
        className="rounded-xl border border-[var(--line)] bg-[var(--code-bg)] text-[var(--code-ink)] overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <Code2 className="h-4 w-4 text-[var(--accent)]" />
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
                  {src.targetPath}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => copyText(displayedCode, "code")}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 font-mono text-xs text-stone-200 transition hover:bg-white/10 cursor-pointer"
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

        <pre className="max-h-[560px] overflow-auto p-5 font-mono text-xs leading-relaxed">
          <code>{displayedCode}</code>
        </pre>
      </section>
    </div>
  );
}
