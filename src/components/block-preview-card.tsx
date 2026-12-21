"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Link2, Palette, Server } from "lucide-react";
import type { RegistryItemMeta } from "@/lib/registry-meta";
import { getBlockHref, REGISTRY_BASE_URL } from "@/lib/registry-meta";
import { RegistryPreview } from "./registry-preview";

/**
 * Preview-only showcase card used on the Home page, Catalog, and Category pages.
 * Code is intentionally shown only on the dedicated `/{category}/{slug}` page.
 */
export function BlockPreviewCard({ item }: { item: RegistryItemMeta }) {
  const [accentColor, setAccentColor] = useState<string>(
    item.accentConfig?.defaultColor ?? ""
  );
  const [copiedUrl, setCopiedUrl] = useState(false);

  const href = getBlockHref(item);
  const fullUrl = `${REGISTRY_BASE_URL}${href}`;

  async function copyAgentLink() {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <article
      id={item.slug}
      className="scroll-mt-24 rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] overflow-x-clip"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
              {item.index}
            </span>
            <Link
              href={href}
              className="text-base font-semibold tracking-[-0.02em] text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              {item.title}
            </Link>
            <Link
              href={`/${item.categorySlug}`}
              className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] transition hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            >
              /{item.categorySlug}
            </Link>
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
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                aria-label="Custom accent hex color"
                className="ml-1 h-4 w-4 cursor-pointer rounded border-0 bg-transparent p-0"
              />
            </div>
          )}

          <button
            type="button"
            onClick={copyAgentLink}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 font-mono text-[11px] text-[var(--ink-secondary)] transition hover:border-[var(--line-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            {copiedUrl ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied URL</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <Link
            href={href}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[var(--btn-bg)] px-3 text-xs font-medium text-[var(--btn-ink)] transition hover:bg-[var(--btn-bg-hover)]"
          >
            <span>Open &amp; Get Code</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Live Preview Only — templates show hero only on listing pages */}
      <div
        className={
          item.categorySlug === "templates"
            ? "relative bg-[var(--surface)] overflow-hidden max-h-[700px]"
            : "bg-[var(--surface)] overflow-x-clip"
        }
      >
        <RegistryPreview
          slug={item.slug}
          accentColor={item.accentConfig ? accentColor : undefined}
          heroOnly={item.categorySlug === "templates"}
        />
        {item.categorySlug === "templates" && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-black/25 to-transparent pb-5 pt-20">
            <div className="pointer-events-auto flex flex-wrap items-center gap-2">
              <Link
                href={href}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-neutral-950 shadow-lg transition hover:bg-neutral-100"
              >
                <span>Inspect Full Template</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/templates/${item.slug}/preview`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-4 text-xs font-medium text-white backdrop-blur-md transition hover:bg-black/80"
              >
                <span>Live Full Preview</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
