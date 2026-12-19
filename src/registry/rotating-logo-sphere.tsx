"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

export interface SphereLogoItem {
  id: string;
  name: string;
  accent: string;
  glyph: string;
}

export interface RotatingLogoSphereProps {
  heading?: string;
  subheading?: string;
  radius?: number;
  autoRotateSpeed?: number;
  items?: SphereLogoItem[];
}

const DEFAULT_LOGOS: SphereLogoItem[] = [
  { id: "nextjs", name: "Next.js", accent: "#ffffff", glyph: "N" },
  { id: "vercel", name: "Vercel", accent: "#f5f5f5", glyph: "▲" },
  { id: "stripe", name: "Stripe", accent: "#635bff", glyph: "S" },
  { id: "linear", name: "Linear", accent: "#5e6ad2", glyph: "◈" },
  { id: "supabase", name: "Supabase", accent: "#3ecf8e", glyph: "⚡" },
  { id: "github", name: "GitHub", accent: "#e5e7eb", glyph: "⌥" },
  { id: "figma", name: "Figma", accent: "#f24e1e", glyph: "✦" },
  { id: "openai", name: "OpenAI", accent: "#10a37f", glyph: "✳" },
  { id: "resend", name: "Resend", accent: "#ffffff", glyph: "R" },
  { id: "cloudflare", name: "Cloudflare", accent: "#f38020", glyph: "☁" },
  { id: "postgres", name: "Postgres", accent: "#336791", glyph: "⛁" },
  { id: "tailwind", name: "Tailwind", accent: "#38bdf8", glyph: "≈" },
  { id: "prisma", name: "Prisma", accent: "#5a67d8", glyph: "△" },
  { id: "slack", name: "Slack", accent: "#e01e5a", glyph: "#" },
  { id: "notion", name: "Notion", accent: "#f5f5f4", glyph: "N" },
  { id: "docker", name: "Docker", accent: "#2496ed", glyph: "⬡" },
  { id: "redis", name: "Redis", accent: "#dc382d", glyph: "❖" },
  { id: "raycast", name: "Raycast", accent: "#ff6363", glyph: "⌘" },
  { id: "clerk", name: "Clerk", accent: "#6c47ff", glyph: "◉" },
  { id: "sentry", name: "Sentry", accent: "#fb4226", glyph: "▲" },
  { id: "planetscale", name: "PlanetScale", accent: "#e4e4e7", glyph: "◐" },
  { id: "turso", name: "Turso", accent: "#4ff8d2", glyph: "◈" },
  { id: "posthog", name: "PostHog", accent: "#f9bd2b", glyph: "◎" },
  { id: "anthropic", name: "Anthropic", accent: "#d97757", glyph: "A" },
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** Distributes N points evenly across a unit sphere using a Fibonacci lattice. */
function fibonacciSphere(count: number): Vec3[] {
  const pts: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
    });
  }
  return pts;
}

export function RotatingLogoSphere({
  heading = "Connects with the tools your team already ships on.",
  subheading = "Drag the 3D sphere to explore integrations. Logos conform smoothly to the spherical surface with depth perspective and momentum.",
  radius = 152,
  autoRotateSpeed = 0.0045,
  items = DEFAULT_LOGOS,
}: RotatingLogoSphereProps) {
  const basePoints = useMemo(() => fibonacciSphere(items.length), [items.length]);

  const [rot, setRot] = useState({ x: -0.22, y: 0.4 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const velRef = useRef({ vx: 0, vy: autoRotateSpeed });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      if (!dragRef.current.active) {
        const vx = velRef.current.vx * 0.94;
        const targetVy = reduced ? 0 : autoRotateSpeed;
        const vy = velRef.current.vy * 0.94 + targetVy * 0.06;
        velRef.current = { vx, vy };

        if (Math.abs(vx) > 0.00005 || Math.abs(vy) > 0.00005) {
          setRot((prev) => ({
            x: Math.max(-1.25, Math.min(1.25, prev.x + vx)),
            y: prev.y + vy,
          }));
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoRotateSpeed]);

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setDragging(true);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    const vy = dx * 0.0075;
    const vx = -dy * 0.0075;
    velRef.current = { vx, vy };

    setRot((prev) => ({
      x: Math.max(-1.25, Math.min(1.25, prev.x + vx)),
      y: prev.y + vy,
    }));
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.active = false;
    setDragging(false);
  }

  const cosY = Math.cos(rot.y);
  const sinY = Math.sin(rot.y);
  const cosX = Math.cos(rot.x);
  const sinX = Math.sin(rot.x);

  const projected = basePoints.map((pt, i) => {
    // Rotate around Y axis
    const x1 = pt.x * cosY - pt.z * sinY;
    const z1 = pt.x * sinY + pt.z * cosY;
    // Rotate around X axis
    const y2 = pt.y * cosX - z1 * sinX;
    const z2 = pt.y * sinX + z1 * cosX;

    // Perspective projection
    const perspective = 560;
    const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
    const scale = (perspective / (perspective - z2 * radius)) * (0.76 + depth * 0.34);
    const screenX = x1 * radius;
    const screenY = y2 * radius;

    // Tangent-plane angles so each tile wraps onto the sphere surface
    const yawDeg = Math.atan2(x1, Math.max(0.18, Math.abs(z2) + 0.35)) * (180 / Math.PI) * 0.72;
    const pitchDeg = -Math.asin(Math.max(-1, Math.min(1, y2))) * (180 / Math.PI) * 0.72;

    return {
      item: items[i],
      x: screenX,
      y: screenY,
      z: z2,
      depth,
      scale,
      yawDeg,
      pitchDeg,
    };
  });

  // Painter's algorithm: draw back-to-front
  projected.sort((a, b) => a.z - b.z);

  const activeItem = hovered ? items.find((i) => i.id === hovered) : null;

  return (
    <section className="@container w-full bg-black text-white px-5 @2xl:px-8 py-14 @2xl:py-20">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#070709] p-6 @2xl:p-10">
        <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-8 items-center">
          <div className="@4xl:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#ef8a5b]">
              Interactive 3D Integrations
            </span>
            <h2 className="text-2xl @2xl:text-3xl font-semibold tracking-[-0.03em] leading-tight text-balance">
              {heading}
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {subheading}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef8a5b]" />
                {activeItem ? activeItem.name : `${items.length} integrations`}
              </span>
              <span className="text-neutral-500">
                {dragging ? "Spinning..." : "Drag to rotate"}
              </span>
            </div>
          </div>

          <div className="@4xl:col-span-7 flex items-center justify-center">
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="region"
              aria-label="Interactive rotating 3D logo sphere"
              className={`relative flex h-[340px] @2xl:h-[390px] w-full max-w-[420px] select-none items-center justify-center touch-none ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{ perspective: "900px" }}
            >
              {/* Subtle ambient radial core behind the sphere */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.015) 48%, transparent 72%)",
                }}
              />

              {projected.map(({ item, x, y, depth, scale, yawDeg, pitchDeg }) => {
                const isHovered = hovered === item.id;
                const opacity = Math.max(0.14, 0.16 + depth * 0.84);
                const blurPx = depth < 0.35 ? (0.35 - depth) * 3.5 : 0;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.name}
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                    style={{
                      transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(
                        1
                      )}px, 0) scale(${(isHovered ? scale * 1.15 : scale).toFixed(
                        3
                      )}) rotateY(${yawDeg.toFixed(1)}deg) rotateX(${pitchDeg.toFixed(
                        1
                      )}deg)`,
                      opacity,
                      filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
                      zIndex: Math.round(depth * 100),
                      boxShadow: isHovered
                        ? `0 0 24px -4px ${item.accent}66, inset 0 1px 0 rgba(255,255,255,0.28)`
                        : "inset 0 1px 0 rgba(255,255,255,0.14), 0 8px 18px rgba(0,0,0,0.65)",
                    }}
                    className="absolute flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#121216]/90 transition-[box-shadow,border-color] duration-200 hover:border-white/35 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <span
                      style={{ color: item.accent }}
                      className="text-base font-semibold leading-none"
                    >
                      {item.glyph}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
