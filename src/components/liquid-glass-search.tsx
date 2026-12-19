"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Compass,
  CornerDownLeft,
  GalleryHorizontalEnd,
  LayoutDashboard,
  Layers,
  PanelBottom,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { CategorySlug, RegistryItemMeta } from "@/lib/registry-meta";
import { CATEGORIES, getBlockHref } from "@/lib/registry-meta";

interface DropletLayer {
  slug: CategorySlug;
  label: string;
  icon: typeof Sparkles;
}

const DROPLET_LAYERS: DropletLayer[] = [
  { slug: "hero", label: "Hero", icon: Sparkles },
  { slug: "features", label: "Features", icon: Layers },
  { slug: "carousel", label: "Carousel", icon: GalleryHorizontalEnd },
  { slug: "footer", label: "Footer", icon: PanelBottom },
];

const EXTRA_ICONS: Partial<Record<CategorySlug, typeof Sparkles>> = {
  dashboard: LayoutDashboard,
  navigation: Compass,
};

function scoreItem(item: RegistryItemMeta, q: string): number {
  const query = q.toLowerCase();
  const title = item.title.toLowerCase();
  const slug = item.slug.toLowerCase();
  const cat = item.category.toLowerCase();
  const summary = item.summary.toLowerCase();

  if (title.startsWith(query) || slug.startsWith(query)) return 100;
  if (title.split(/\s+/).some((w) => w.startsWith(query))) return 80;
  if (title.includes(query) || slug.includes(query)) return 60;
  if (cat.includes(query)) return 50;
  if (item.keywords?.some((k) => k.toLowerCase().includes(query))) return 40;
  if (summary.includes(query)) return 20;
  return 0;
}

export function LiquidGlassSearch({
  items,
  defaultCategory = null,
  placeholder = "Search sections, categories, or components...",
}: {
  items: RegistryItemMeta[];
  defaultCategory?: CategorySlug | null;
  placeholder?: string;
}) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [activeLayer, setActiveLayer] = useState<CategorySlug | null>(defaultCategory);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [budded, setBudded] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [rimPos, setRimPos] = useState({ x: 50, y: 50 });

  // Global Cmd+K / Ctrl+K shortcut to summon the Liquid Glass Search
  useEffect(() => {
    function onGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  // Liquid Glass signature behavior: left empty under focus or hover, category droplets bud off
  useEffect(() => {
    if (query.trim().length > 0 || activeLayer !== null) {
      setBudded(false);
      return;
    }
    if (!focused && !hovered) {
      setBudded(false);
      return;
    }
    const timer = window.setTimeout(() => setBudded(true), 220);
    return () => window.clearTimeout(timer);
  }, [focused, hovered, query, activeLayer]);

  // Close dropdown on outside click
  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const rankedResults = useMemo(() => {
    const q = query.trim();
    const pool = activeLayer
      ? items.filter((item) => item.categorySlug === activeLayer)
      : items;

    if (!q) {
      return activeLayer ? pool : [];
    }

    return pool
      .map((item) => ({ item, score: scoreItem(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }, [items, query, activeLayer]);

  const showResults = focused && (query.trim().length > 0 || activeLayer !== null);

  // Inline ghost autocomplete for the best matching label
  const ghostCompletion = useMemo(() => {
    const q = query;
    if (!q.trim() || rankedResults.length === 0) return "";
    const top = rankedResults[0].title;
    if (top.toLowerCase().startsWith(q.toLowerCase())) {
      return top.slice(q.length);
    }
    return "";
  }, [query, rankedResults]);

  // Available layer chips from matched results
  const matchingLayers = useMemo(() => {
    if (!query.trim()) return [];
    const slugs = new Set(rankedResults.map((i) => i.categorySlug));
    return CATEGORIES.filter((c) => slugs.has(c.slug));
  }, [query, rankedResults]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [query, activeLayer]);

  function openItem(item: RegistryItemMeta) {
    setFocused(false);
    setQuery("");
    router.push(getBlockHref(item));
  }

  function onKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      if (rankedResults.length > 0) {
        e.preventDefault();
        setHighlightIdx((i) => (i + 1) % rankedResults.length);
      }
    } else if (e.key === "ArrowUp") {
      if (rankedResults.length > 0) {
        e.preventDefault();
        setHighlightIdx((i) => (i - 1 + rankedResults.length) % rankedResults.length);
      }
    } else if (e.key === "Enter") {
      if (rankedResults[highlightIdx]) {
        e.preventDefault();
        openItem(rankedResults[highlightIdx]);
      }
    } else if ((e.key === "Tab" || e.key === "ArrowRight") && ghostCompletion) {
      const input = inputRef.current;
      if (
        e.key === "Tab" ||
        (input && input.selectionStart === query.length && input.selectionEnd === query.length)
      ) {
        e.preventDefault();
        setQuery(query + ghostCompletion);
      }
    } else if (e.key === "Escape") {
      if (query) {
        setQuery("");
      } else if (activeLayer) {
        setActiveLayer(null);
      } else {
        setFocused(false);
        inputRef.current?.blur();
      }
    } else if (e.key === "Backspace" && query === "" && activeLayer) {
      setActiveLayer(null);
    }
  }

  function onMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setRimPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  const activeLayerMeta = activeLayer
    ? CATEGORIES.find((c) => c.slug === activeLayer)
    : null;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative z-30 w-full max-w-2xl"
    >
      <div className="flex items-start gap-2">
        {/* Main Liquid Glass Search Body (grows smoothly downward into results) */}
        <div
          onMouseMove={onMouseMove}
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.035) 100%)",
            boxShadow: `
              inset 0 1px 0 rgba(255,255,255,0.22),
              inset 0 0 0 1px rgba(0,0,0,0.65),
              0 16px 40px -14px rgba(0,0,0,0.85)
            `,
          }}
          className="relative flex-1 min-w-0 rounded-[24px] border border-white/15 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
        >
          {/* Specular pointer-tracking rim light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
            style={{
              background: `radial-gradient(220px circle at ${rimPos.x}% ${rimPos.y}%, rgba(255,255,255,0.16), transparent 65%)`,
            }}
          />

          {/* Input Row (48px at rest) */}
          <div className="relative flex h-12 items-center gap-2.5 px-4">
            <Search className="h-4 w-4 shrink-0 text-white/60" />

            {activeLayerMeta && (
              <button
                type="button"
                onClick={() => setActiveLayer(null)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/12 px-2.5 py-0.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
              >
                <span>{activeLayerMeta.label}</span>
                <X className="h-3 w-3 opacity-75" />
              </button>
            )}

            <div className="relative flex-1 min-w-0 flex items-center">
              {/* Inline ghost autocomplete */}
              {ghostCompletion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center text-sm whitespace-pre overflow-hidden"
                >
                  <span className="invisible">{query}</span>
                  <span className="text-white/30">{ghostCompletion}</span>
                </span>
              )}

              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={showResults}
                aria-controls="liquid-glass-search-results"
                aria-label="Search sections and components"
                value={query}
                onFocus={() => setFocused(true)}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={activeLayerMeta ? `Search in ${activeLayerMeta.label}...` : placeholder}
                className="relative w-full bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
              />
            </div>

            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex shrink-0 items-center rounded-md border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-white/55">
                ⌘K
              </kbd>
            )}
          </div>

          {/* Smoothly expanding single-body results drawer */}
          <div
            id="liquid-glass-search-results"
            className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showResults
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden">
              <div className="border-t border-white/10 px-3 pb-3 pt-2.5">
                {/* Category layer chips above results */}
                {matchingLayers.length > 1 && !activeLayer && (
                  <div className="mb-2 flex flex-wrap items-center gap-1.5 px-1">
                    {matchingLayers.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => {
                          setActiveLayer(cat.slug);
                          inputRef.current?.focus();
                        }}
                        className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-white/75 transition hover:border-white/30 hover:bg-white/12 hover:text-white cursor-pointer"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}

                {rankedResults.length === 0 ? (
                  <p className="px-2 py-5 text-center text-xs text-white/50">
                    No matching sections found.
                  </p>
                ) : (
                  <ul
                    role="listbox"
                    className="max-h-72 overflow-y-auto space-y-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {rankedResults.map((item, idx) => {
                      const highlighted = idx === highlightIdx;
                      const Icon =
                        DROPLET_LAYERS.find((d) => d.slug === item.categorySlug)?.icon ??
                        EXTRA_ICONS[item.categorySlug] ??
                        Sparkles;

                      return (
                        <li key={item.slug} role="option" aria-selected={highlighted}>
                          <button
                            type="button"
                            onMouseEnter={() => setHighlightIdx(idx)}
                            onClick={() => openItem(item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition cursor-pointer ${
                              highlighted
                                ? "bg-white/14 text-white"
                                : "text-white/80 hover:bg-white/[0.07]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-[#ef8a5b]">
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-medium truncate">
                                  {item.title}
                                </p>
                                <p className="font-mono text-[11px] text-white/45 truncate">
                                  /{item.categorySlug}/{item.slug}
                                </p>
                              </div>
                            </div>

                            <span className="flex items-center gap-1.5 shrink-0 font-mono text-[10px] text-white/50">
                              <span>{item.category}</span>
                              {highlighted ? (
                                <CornerDownLeft className="h-3.5 w-3.5 text-white/80" />
                              ) : (
                                <ArrowRight className="h-3 w-3 opacity-50" />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Liquid Glass Budding Category Droplets (emerge when empty under focus/hover) */}
        <div
          className={`hidden sm:flex items-center gap-1.5 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            budded
              ? "max-w-[220px] opacity-100 translate-x-0"
              : "max-w-0 opacity-0 -translate-x-3 overflow-hidden pointer-events-none"
          }`}
          aria-hidden={!budded}
        >
          {DROPLET_LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <button
                key={layer.slug}
                type="button"
                tabIndex={budded ? 0 : -1}
                title={`Filter ${layer.label}`}
                aria-label={layer.label}
                onClick={() => {
                  setActiveLayer(layer.slug);
                  setFocused(true);
                  inputRef.current?.focus();
                }}
                style={{
                  transitionDelay: budded ? `${idx * 45}ms` : "0ms",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.24), 0 10px 24px -8px rgba(0,0,0,0.8)",
                }}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-white/35 hover:text-white cursor-pointer ${
                  budded ? "scale-100 blur-0" : "scale-75 blur-[3px]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
