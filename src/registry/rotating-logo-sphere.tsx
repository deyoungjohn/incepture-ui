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
  icon:
    | "triangle"
    | "diamond"
    | "bolt"
    | "rings"
    | "grid"
    | "spark"
    | "layers"
    | "hex"
    | "wave"
    | "orbit"
    | "prism"
    | "cube";
}

export interface RotatingLogoSphereProps {
  heading?: string;
  subheading?: string;
  radius?: number;
  autoRotateSpeed?: number;
  items?: SphereLogoItem[];
}

const DEFAULT_LOGOS: SphereLogoItem[] = [
  { id: "vercel", name: "Vercel", accent: "#ffffff", icon: "triangle" },
  { id: "stripe", name: "Stripe", accent: "#635bff", icon: "layers" },
  { id: "linear", name: "Linear", accent: "#5e6ad2", icon: "orbit" },
  { id: "supabase", name: "Supabase", accent: "#3ecf8e", icon: "bolt" },
  { id: "figma", name: "Figma", accent: "#f24e1e", icon: "grid" },
  { id: "openai", name: "OpenAI", accent: "#10a37f", icon: "spark" },
  { id: "cloudflare", name: "Cloudflare", accent: "#f38020", icon: "wave" },
  { id: "tailwind", name: "Tailwind", accent: "#38bdf8", icon: "wave" },
  { id: "prisma", name: "Prisma", accent: "#818cf8", icon: "prism" },
  { id: "slack", name: "Slack", accent: "#e01e5a", icon: "grid" },
  { id: "docker", name: "Docker", accent: "#2496ed", icon: "cube" },
  { id: "redis", name: "Redis", accent: "#ef4444", icon: "diamond" },
  { id: "raycast", name: "Raycast", accent: "#ff6363", icon: "spark" },
  { id: "clerk", name: "Clerk", accent: "#8b5cf6", icon: "rings" },
  { id: "sentry", name: "Sentry", accent: "#fb4226", icon: "triangle" },
  { id: "turso", name: "Turso", accent: "#4ff8d2", icon: "hex" },
  { id: "posthog", name: "PostHog", accent: "#f9bd2b", icon: "layers" },
  { id: "anthropic", name: "Anthropic", accent: "#ef8a5b", icon: "prism" },
  { id: "github", name: "GitHub", accent: "#e5e7eb", icon: "orbit" },
  { id: "notion", name: "Notion", accent: "#f5f5f4", icon: "cube" },
  { id: "resend", name: "Resend", accent: "#ffffff", icon: "diamond" },
  { id: "postgres", name: "Postgres", accent: "#60a5fa", icon: "hex" },
  { id: "planetscale", name: "PlanetScale", accent: "#e4e4e7", icon: "rings" },
  { id: "neon", name: "Neon", accent: "#34d399", icon: "bolt" },
  { id: "upstash", name: "Upstash", accent: "#10b981", icon: "layers" },
  { id: "datadog", name: "Datadog", accent: "#a855f7", icon: "diamond" },
  { id: "algolia", name: "Algolia", accent: "#3b82f6", icon: "orbit" },
  { id: "twilio", name: "Twilio", accent: "#f43f5e", icon: "rings" },
  { id: "shopify", name: "Shopify", accent: "#84cc16", icon: "hex" },
  { id: "sanity", name: "Sanity", accent: "#f87171", icon: "cube" },
  { id: "framer", name: "Framer", accent: "#38bdf8", icon: "prism" },
  { id: "loom", name: "Loom", accent: "#818cf8", icon: "spark" },
];

type Quat = [number, number, number, number]; // [x, y, z, w]

function quatFromAxisAngle(ax: number, ay: number, az: number, rad: number): Quat {
  const half = rad * 0.5;
  const s = Math.sin(half);
  const len = Math.hypot(ax, ay, az) || 1;
  return [(ax / len) * s, (ay / len) * s, (az / len) * s, Math.cos(half)];
}

function quatMultiply(a: Quat, b: Quat): Quat {
  const [ax, ay, az, aw] = a;
  const [bx, by, bz, bw] = b;
  return [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}

function quatNormalize(q: Quat): Quat {
  const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

/** Converts a unit quaternion to a 3x3 rotation matrix (column-major for CSS matrix3d). */
function quatToMatrix3(q: Quat): number[] {
  const [x, y, z, w] = q;
  const xx = x * x;
  const yy = y * y;
  const zz = z * z;
  const xy = x * y;
  const xz = x * z;
  const yz = y * z;
  const wx = w * x;
  const wy = w * y;
  const wz = w * z;

  return [
    1 - 2 * (yy + zz),
    2 * (xy + wz),
    2 * (xz - wy),
    2 * (xy - wz),
    1 - 2 * (xx + zz),
    2 * (yz + wx),
    2 * (xz + wy),
    2 * (yz - wx),
    1 - 2 * (xx + yy),
  ];
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  lonDeg: number;
  latDeg: number;
}

/**
 * Midpoint Fibonacci lattice: distributes N points evenly on a unit sphere
 * WITHOUT placing any item on a dead pole (y = ±1).
 */
function fibonacciSphere(count: number): SpherePoint[] {
  const pts: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.sin(theta) * r;
    const z = Math.cos(theta) * r;

    // Exact spherical Euler angles for CSS `rotateY(lon) rotateX(lat) translateZ(R)`
    const lonDeg = Math.atan2(x, z) * (180 / Math.PI);
    const latDeg = -Math.asin(Math.max(-1, Math.min(1, y))) * (180 / Math.PI);

    pts.push({ x, y, z, lonDeg, latDeg });
  }
  return pts;
}

function LogoGlyph({ type, color }: { type: SphereLogoItem["icon"]; color: string }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      style={{ color }}
      aria-hidden="true"
    >
      {type === "triangle" && (
        <path d="M12 4.5 20 18.5H4L12 4.5Z" fill="currentColor" />
      )}
      {type === "diamond" && (
        <path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z" fill="currentColor" />
      )}
      {type === "bolt" && (
        <path d="M13 2.5 5.5 13h6l-1 8.5L18.5 11h-6l.5-8.5Z" fill="currentColor" />
      )}
      {type === "rings" && (
        <>
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </>
      )}
      {type === "grid" && (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="2" fill="currentColor" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="2" fill="currentColor" opacity="0.7" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="2" fill="currentColor" opacity="0.7" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" fill="currentColor" />
        </>
      )}
      {type === "spark" && (
        <path
          d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}
      {type === "layers" && (
        <>
          <path d="M12 4 20 8.5 12 13 4 8.5 12 4Z" fill="currentColor" />
          <path
            d="M4 13.5 12 18l8-4.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {type === "hex" && (
        <path
          d="M12 3.5 19.5 7.75v8.5L12 20.5l-7.5-4.25v-8.5L12 3.5Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {type === "wave" && (
        <path
          d="M3.5 10.5c2-3 4.5-3 6.5 0s4.5 3 6.5 0 2.5-2 4-1.5M3.5 15.5c2-3 4.5-3 6.5 0s4.5 3 6.5 0 2.5-2 4-1.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {type === "orbit" && (
        <>
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="4"
            transform="rotate(-32 12 12)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </>
      )}
      {type === "prism" && (
        <path
          d="M12 3.5 20 18.5H4L12 3.5Zm0 0v15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {type === "cube" && (
        <path
          d="M12 3.5 19.5 7.5v9L12 20.5l-7.5-4v-9L12 3.5Zm0 0V12m0 0 7.5-4.5M12 12 4.5 7.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function RotatingLogoSphere({
  heading = "Connects with the tools your team already ships on.",
  subheading = "Drag the 3D sphere in any direction to explore integrations. Logos wrap smoothly onto the spherical surface with true 3D perspective and trackball momentum.",
  radius = 156,
  autoRotateSpeed = 0.0048,
  items = DEFAULT_LOGOS,
}: RotatingLogoSphereProps) {
  const basePoints = useMemo(() => fibonacciSphere(items.length), [items.length]);

  const [quat, setQuat] = useState<Quat>(() =>
    quatNormalize(
      quatMultiply(
        quatFromAxisAngle(1, 0, 0, -0.22),
        quatFromAxisAngle(0, 1, 0, 0.35)
      )
    )
  );
  const [hovered, setHovered] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  // Trackball angular velocity (radians/frame around screen X and Y axes)
  const velRef = useRef({ vx: autoRotateSpeed * 0.28, vy: autoRotateSpeed });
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
        const targetVy = reduced ? 0 : autoRotateSpeed;
        const targetVx = reduced ? 0 : autoRotateSpeed * 0.28;

        const vx = velRef.current.vx * 0.94 + targetVx * 0.06;
        const vy = velRef.current.vy * 0.94 + targetVy * 0.06;
        velRef.current = { vx, vy };

        const speed = Math.hypot(vx, vy);
        if (speed > 0.00005) {
          const deltaQ = quatFromAxisAngle(vx, vy, 0, speed);
          setQuat((prev) => quatNormalize(quatMultiply(deltaQ, prev)));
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

    const vy = dx * 0.007;
    const vx = -dy * 0.007;
    velRef.current = { vx, vy };

    const angle = Math.hypot(vx, vy);
    if (angle > 0.00001) {
      const deltaQ = quatFromAxisAngle(vx, vy, 0, angle);
      setQuat((prev) => quatNormalize(quatMultiply(deltaQ, prev)));
    }
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.active = false;
    setDragging(false);
  }

  const m = quatToMatrix3(quat);
  const sphereMatrix = `matrix3d(${m[0]},${m[1]},${m[2]},0,${m[3]},${m[4]},${m[5]},0,${m[6]},${m[7]},${m[8]},0,0,0,0,1)`;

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
              className={`relative flex h-[350px] @2xl:h-[400px] w-full max-w-[420px] select-none items-center justify-center touch-none ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{ perspective: "920px" }}
            >
              {/* Subtle spherical core shadow so the globe reads as a solid 3D form */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: `${radius * 2.02}px`,
                  height: `${radius * 2.02}px`,
                  background:
                    "radial-gradient(circle at 38% 32%, rgba(255,255,255,0.06) 0%, rgba(16,16,22,0.55) 55%, rgba(0,0,0,0.92) 86%, transparent 100%)",
                  boxShadow: "inset 0 0 40px rgba(0,0,0,0.85)",
                }}
              />

              {/* True CSS 3D Sphere Stage */}
              <div
                className="relative h-0 w-0"
                style={{
                  transformStyle: "preserve-3d",
                  transform: sphereMatrix,
                }}
              >
                {basePoints.map((pt, i) => {
                  const item = items[i];
                  // Compute world-space Z depth after quaternion rotation
                  const z = m[2] * pt.x + m[5] * pt.y + m[8] * pt.z;
                  // Smoothly fade out tiles past the horizon so the front hemisphere stays crisp
                  const opacity = Math.max(0, Math.min(1, (z + 0.22) / 0.85));
                  const isHovered = hovered === item.id;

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
                        transform: `translate(-50%, -50%) rotateY(${pt.lonDeg.toFixed(
                          2
                        )}deg) rotateX(${pt.latDeg.toFixed(
                          2
                        )}deg) translateZ(${radius}px)${isHovered ? " scale(1.14)" : ""}`,
                        opacity,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: z > -0.05 ? "auto" : "none",
                        boxShadow: isHovered
                          ? `0 0 22px -2px ${item.accent}80, inset 0 1px 0 rgba(255,255,255,0.35)`
                          : "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.65)",
                      }}
                      className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#121218]/95 transition-[box-shadow,border-color] duration-200 hover:border-white/40 outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                      <LogoGlyph type={item.icon} color={item.accent} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
