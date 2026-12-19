"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

export interface RotatingLogoSphereProps {
  heading?: string;
  subheading?: string;
  autoRotateSpeed?: number;
}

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

/** Converts a unit quaternion to a 3x3 column-major rotation matrix for WebGL uniformMatrix3fv. */
function quatToMat3(q: Quat): Float32Array {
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

  return new Float32Array([
    1 - 2 * (yy + zz),
    2 * (xy + wz),
    2 * (xz - wy),
    2 * (xy - wz),
    1 - 2 * (xx + zz),
    2 * (yz + wx),
    2 * (xz + wy),
    2 * (yz - wx),
    1 - 2 * (xx + yy),
  ]);
}

const ICON_COLORS = [
  "#ffffff",
  "#38bdf8",
  "#4ade80",
  "#f97316",
  "#a78bfa",
  "#f43f5e",
  "#facc15",
  "#2dd4bf",
  "#818cf8",
  "#fb7185",
  "#34d399",
  "#60a5fa",
  "#f59e0b",
  "#e879f9",
  "#22d3ee",
  "#ef8a5b",
];

/**
 * Generates a crisp 4x4 (1024x1024) offscreen Canvas2D sprite atlas of 16 geometric
 * vector brand icons so the WebGL sphere shader can physically bend & curve each logo
 * across the 3D spherical surface with zero pixelation.
 */
function createLogoAtlas(): HTMLCanvasElement {
  const size = 1024;
  const cols = 4;
  const cell = size / cols;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 16; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = col * cell + cell / 2;
    const cy = row * cell + cell / 2;
    const color = ICON_COLORS[i % ICON_COLORS.length];

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    switch (i % 12) {
      case 0: // Triangle (Vercel-style)
        ctx.beginPath();
        ctx.moveTo(0, -56);
        ctx.lineTo(62, 48);
        ctx.lineTo(-62, 48);
        ctx.closePath();
        ctx.fill();
        break;
      case 1: // Diamond
        ctx.beginPath();
        ctx.moveTo(0, -60);
        ctx.lineTo(60, 0);
        ctx.lineTo(0, 60);
        ctx.lineTo(-60, 0);
        ctx.closePath();
        ctx.fill();
        break;
      case 2: // Lightning Bolt
        ctx.beginPath();
        ctx.moveTo(10, -64);
        ctx.lineTo(-46, 8);
        ctx.lineTo(2, 8);
        ctx.lineTo(-10, 64);
        ctx.lineTo(46, -8);
        ctx.lineTo(-2, -8);
        ctx.closePath();
        ctx.fill();
        break;
      case 3: // Concentric Rings
        ctx.beginPath();
        ctx.arc(0, 0, 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 4: // 2x2 Rounded Grid
        for (const [gx, gy, alpha] of [
          [-46, -46, 1],
          [8, -46, 0.65],
          [-46, 8, 0.65],
          [8, 8, 1],
        ] as const) {
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.roundRect(gx, gy, 38, 38, 10);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      case 5: // 8-Ray Spark
        for (let a = 0; a < 4; a++) {
          const rad = (a * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(rad) * -56, Math.sin(rad) * -56);
          ctx.lineTo(Math.cos(rad) * 56, Math.sin(rad) * 56);
          ctx.stroke();
        }
        break;
      case 6: // Stacked Layers
        ctx.beginPath();
        ctx.moveTo(0, -54);
        ctx.lineTo(58, -18);
        ctx.lineTo(0, 18);
        ctx.lineTo(-58, -18);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-54, 18);
        ctx.lineTo(0, 52);
        ctx.lineTo(54, 18);
        ctx.stroke();
        break;
      case 7: // Hexagon
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 - Math.PI / 6;
          const px = Math.cos(a) * 56;
          const py = Math.sin(a) * 56;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        break;
      case 8: // Dual Waves
        for (const offset of [-20, 22]) {
          ctx.beginPath();
          ctx.moveTo(-56, offset);
          ctx.bezierCurveTo(-24, offset - 32, 24, offset + 32, 56, offset);
          ctx.stroke();
        }
        break;
      case 9: // Orbital Ring + Core
        ctx.save();
        ctx.rotate(-0.55);
        ctx.beginPath();
        ctx.ellipse(0, 0, 60, 26, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 10: // Split Prism
        ctx.beginPath();
        ctx.moveTo(0, -58);
        ctx.lineTo(58, 48);
        ctx.lineTo(-58, 48);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -56);
        ctx.lineTo(0, 48);
        ctx.stroke();
        break;
      case 11: // Isometric Cube
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 - Math.PI / 2;
          const px = Math.cos(a) * 56;
          const py = Math.sin(a) * 56;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -56);
        ctx.lineTo(0, 0);
        ctx.lineTo(48, 28);
        ctx.moveTo(0, 0);
        ctx.lineTo(-48, 28);
        ctx.stroke();
        break;
    }

    ctx.restore();
  }

  return canvas;
}

const VERT = `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

/**
 * Ray-sphere intersection + Equiangular Cube-Sphere (6 faces x 3x3 = 54 curved tiles).
 * Every rounded tile and its icon physically bends, curves, and foreshortens around
 * the 3D spherical surface and circumference with zero polar pinching.
 */
const FRAG = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform vec2 uRes;
  uniform mat3 uRot;
  uniform sampler2D uAtlas;

  const float PI = 3.14159265359;
  const float GRID = 3.0; // 3x3 tiles per cube face = 54 curved tiles across the globe

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / (0.5 * min(uRes.x, uRes.y));

    // Perspective camera ray intersecting a unit sphere at the origin
    vec3 ro = vec3(0.0, 0.0, 2.75);
    vec3 rd = normalize(vec3(uv, -2.18));

    float b = dot(ro, rd);
    float c = dot(ro, ro) - 1.0;
    float h = b * b - c;

    if (h < 0.0) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }

    float t = -b - sqrt(h);
    vec3 hitPos = ro + rd * t;
    vec3 N = normalize(hitPos);
    vec3 V = -rd;

    // Anti-aliased outer sphere edge
    float limb = max(dot(N, V), 0.0);
    float sphereAlpha = smoothstep(0.0, 0.075, limb);

    // Rotate surface point into object space using the live trackball rotation matrix
    vec3 P = uRot * N;
    vec3 aP = abs(P);

    // Equiangular Cube-Sphere projection: maps P to (faceUV in [-1, 1]^2, faceId in 0..5)
    vec2 faceUV;
    float faceId;
    if (aP.x >= aP.y && aP.x >= aP.z) {
      float s = P.x > 0.0 ? 1.0 : -1.0;
      faceUV = vec2(-s * P.z, P.y) / aP.x;
      faceId = P.x > 0.0 ? 0.0 : 1.0;
    } else if (aP.y >= aP.x && aP.y >= aP.z) {
      float s = P.y > 0.0 ? 1.0 : -1.0;
      faceUV = vec2(P.x, -s * P.z) / aP.y;
      faceId = P.y > 0.0 ? 2.0 : 3.0;
    } else {
      float s = P.z > 0.0 ? 1.0 : -1.0;
      faceUV = vec2(s * P.x, P.y) / aP.z;
      faceId = P.z > 0.0 ? 4.0 : 5.0;
    }

    // Equiangular warp equalizes tile size across the entire sphere
    faceUV = atan(faceUV) * (4.0 / PI);

    // Subdivide face into GRID x GRID curved tiles
    vec2 g = (faceUV * 0.5 + 0.5) * GRID;
    vec2 cell = floor(clamp(g, 0.0, GRID - 0.0001));
    vec2 local = fract(g) - 0.5; // [-0.5, 0.5]^2 curved tile UV

    // Rounded-square tile SDF in curved spherical UV space
    float dTile = sdRoundBox(local, vec2(0.395), 0.105);
    float tileMask = 1.0 - smoothstep(-0.012, 0.014, dTile);
    float borderMask = (1.0 - smoothstep(0.0, 0.022, abs(dTile))) * 0.42;

    // Pick one of 16 vector icons from the 4x4 atlas deterministically per curved tile
    float tileIndex = mod(faceId * 9.0 + cell.y * 3.0 + cell.x * 5.0, 16.0);
    vec2 atlasCell = vec2(mod(tileIndex, 4.0), floor(tileIndex / 4.0));
    vec2 iconLocal = (local / 0.64) + 0.5;
    float insideIcon =
      step(0.0, iconLocal.x) * step(iconLocal.x, 1.0) *
      step(0.0, iconLocal.y) * step(iconLocal.y, 1.0);

    // Flip Y for Canvas2D top-down atlas coordinates
    vec2 atlasUV = (atlasCell + vec2(iconLocal.x, 1.0 - iconLocal.y)) / 4.0;
    vec4 iconTex = texture2D(uAtlas, atlasUV) * insideIcon * tileMask;

    // 3D Spherical Lighting
    vec3 L = normalize(vec3(-0.45, 0.65, 0.85));
    vec3 H = normalize(L + V);
    float diff = 0.55 + 0.45 * max(dot(N, L), 0.0);
    float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.28;
    float fresnel = pow(1.0 - limb, 2.4);

    // Base obsidian sphere + curved glossy tile surface + bent logo icon
    vec3 baseSphere = vec3(0.022, 0.023, 0.028) * diff + vec3(0.04, 0.045, 0.06) * fresnel;
    vec3 tileSurface = vec3(0.085, 0.088, 0.105) * diff + vec3(spec);
    tileSurface += vec3(0.32, 0.34, 0.40) * borderMask;

    vec3 col = mix(baseSphere, tileSurface, tileMask);
    col = mix(col, iconTex.rgb * (0.78 + 0.32 * diff), iconTex.a);

    // Smooth spherical horizon shading so tiles gently wrap into shadow at the circumference
    float horizonShade = smoothstep(0.02, 0.48, limb);
    col *= 0.28 + 0.72 * horizonShade;

    gl_FragColor = vec4(col * sphereAlpha, sphereAlpha);
  }
`;

export function RotatingLogoSphere({
  heading = "Connects with the tools your team already ships on.",
  subheading = "Drag the 3D sphere in any direction to explore integrations. Every tile and logo physically bends and curves around the spherical surface with real optical perspective.",
  autoRotateSpeed = 0.0055,
}: RotatingLogoSphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dragging, setDragging] = useState(false);

  const quatRef = useRef<Quat>(
    quatNormalize(
      quatMultiply(
        quatFromAxisAngle(1, 0, 0, -0.25),
        quatFromAxisAngle(0, 1, 0, 0.4)
      )
    )
  );
  const velRef = useRef({ vx: autoRotateSpeed * 0.32, vy: autoRotateSpeed });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    function compile(type: number, source: string) {
      const shader = gl!.createShader(type);
      if (!shader) throw new Error("Failed to create shader");
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        const log = gl!.getShaderInfoLog(shader);
        gl!.deleteShader(shader);
        throw new Error(log || "Shader compile error");
      }
      return shader;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Upload high-res 1024x1024 vector logo atlas with mipmaps
    const atlasCanvas = createLogoAtlas();
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      atlasCanvas
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uRot = gl.getUniformLocation(program, "uRot");
    const uAtlas = gl.getUniformLocation(program, "uAtlas");
    gl.uniform1i(uAtlas, 0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const render = () => {
      if (!dragRef.current.active) {
        const targetVy = reducedMotion.matches ? 0 : autoRotateSpeed;
        const targetVx = reducedMotion.matches ? 0 : autoRotateSpeed * 0.32;

        const vx = velRef.current.vx * 0.94 + targetVx * 0.06;
        const vy = velRef.current.vy * 0.94 + targetVy * 0.06;
        velRef.current = { vx, vy };

        const speed = Math.hypot(vx, vy);
        if (speed > 0.00005) {
          const deltaQ = quatFromAxisAngle(vx, vy, 0, speed);
          quatRef.current = quatNormalize(quatMultiply(deltaQ, quatRef.current));
        }
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniformMatrix3fv(uRot, false, quatToMat3(quatRef.current));
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [autoRotateSpeed]);

  function onPointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setDragging(true);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    // Invert drag axis so dragging right rotates the front face right
    const vy = -dx * 0.007;
    const vx = dy * 0.007;
    velRef.current = { vx, vy };

    const angle = Math.hypot(vx, vy);
    if (angle > 0.00001) {
      const deltaQ = quatFromAxisAngle(vx, vy, 0, angle);
      quatRef.current = quatNormalize(quatMultiply(deltaQ, quatRef.current));
    }
  }

  function onPointerUp(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.active = false;
    setDragging(false);
  }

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
                54 curved tiles · WebGL
              </span>
              <span className="text-neutral-500">
                {dragging ? "Spinning..." : "Drag to rotate"}
              </span>
            </div>
          </div>

          <div className="@4xl:col-span-7 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="img"
              aria-label="Interactive rotating 3D sphere wrapped with curved integration logos"
              className={`h-[340px] w-[340px] @2xl:h-[400px] @2xl:w-[400px] select-none touch-none ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
