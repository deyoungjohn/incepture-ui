"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface BtcCoin3DProps {
  size?: number;
  className?: string;
}

function createCoinFaceTexture() {
  const dim = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = dim;
  colorCanvas.height = dim;
  const ctx = colorCanvas.getContext("2d")!;

  // Rich brushed gold radial face
  const grad = ctx.createRadialGradient(dim * 0.36, dim * 0.32, 18, dim * 0.5, dim * 0.5, dim * 0.52);
  grad.addColorStop(0, "#fff29c");
  grad.addColorStop(0.32, "#ffd028");
  grad.addColorStop(0.72, "#f59e0b");
  grad.addColorStop(1, "#b45309");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, dim, dim);

  // Subtle concentric lathe grooves
  ctx.strokeStyle = "rgba(255, 248, 200, 0.14)";
  ctx.lineWidth = 2;
  for (let r = 70; r < 236; r += 10) {
    ctx.beginPath();
    ctx.arc(dim / 2, dim / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Inner embossed ring
  ctx.strokeStyle = "rgba(146, 64, 14, 0.55)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(dim / 2, dim / 2, 212, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 250, 210, 0.65)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(dim / 2, dim / 2, 204, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp raised white-gold Bitcoin symbol tilted 12deg
  ctx.save();
  ctx.translate(dim / 2, dim / 2);
  ctx.rotate(-Math.PI / 2 + 0.22);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 250px Inter, system-ui, -apple-system, sans-serif";
  ctx.shadowColor = "rgba(120, 53, 15, 0.55)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#fffdf5";
  ctx.fillText("₿", 0, 10);
  ctx.restore();

  // Matching bump map for sculpted relief
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = dim;
  bumpCanvas.height = dim;
  const bctx = bumpCanvas.getContext("2d")!;
  bctx.fillStyle = "#707070";
  bctx.fillRect(0, 0, dim, dim);

  bctx.strokeStyle = "#ffffff";
  bctx.lineWidth = 14;
  bctx.beginPath();
  bctx.arc(dim / 2, dim / 2, 212, 0, Math.PI * 2);
  bctx.stroke();

  bctx.save();
  bctx.translate(dim / 2, dim / 2);
  bctx.rotate(-Math.PI / 2 + 0.22);
  bctx.textAlign = "center";
  bctx.textBaseline = "middle";
  bctx.font = "800 250px Inter, system-ui, -apple-system, sans-serif";
  bctx.fillStyle = "#ffffff";
  bctx.fillText("₿", 0, 10);
  bctx.restore();

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  return { map, bumpMap };
}

export function BtcCoin3D({ size = 164, className = "" }: BtcCoin3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let renderer: any;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 4.6);

    // Studio metallic lighting rig
    const ambient = new THREE.AmbientLight(0xfff1cc, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5d6, 2.8);
    keyLight.position.set(3.2, 3.8, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff7a1a, 2.4);
    rimLight.position.set(-3.5, -2.2, 2.6);
    scene.add(rimLight);

    const topHighlight = new THREE.PointLight(0xffffff, 2.2, 12);
    topHighlight.position.set(1.2, 2.4, 3.2);
    scene.add(topHighlight);

    // Coin assembly
    const coinGroup = new THREE.Group();
    const { map, bumpMap } = createCoinFaceTexture();

    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.92,
      roughness: 0.22,
    });

    const faceMaterial = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.045,
      metalness: 0.58,
      roughness: 0.24,
    });

    // Cylinder oriented so faces point along +Z / -Z
    const coinGeo = new THREE.CylinderGeometry(1.12, 1.12, 0.24, 72);
    coinGeo.rotateX(Math.PI / 2);
    const coinMesh = new THREE.Mesh(coinGeo, [edgeMaterial, faceMaterial, faceMaterial]);
    coinGroup.add(coinMesh);

    // Sculpted beveled outer gold rim rings
    const rimGeo = new THREE.TorusGeometry(1.12, 0.065, 24, 72);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.95,
      roughness: 0.18,
    });
    const frontRim = new THREE.Mesh(rimGeo, rimMat);
    frontRim.position.z = 0.095;
    coinGroup.add(frontRim);

    const backRim = new THREE.Mesh(rimGeo, rimMat);
    backRim.position.z = -0.095;
    coinGroup.add(backRim);

    // Signature tilted pose matching the reference
    coinGroup.rotation.set(0.14, -0.34, -0.08);
    scene.add(coinGroup);

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - start) / 1000;
      if (!reduceMotion) {
        coinGroup.rotation.y = -0.34 + Math.sin(t * 1.15) * 0.32;
        coinGroup.rotation.x = 0.14 + Math.cos(t * 0.9) * 0.1;
        coinGroup.position.y = Math.sin(t * 1.4) * 0.05;
      }
      renderer.render(scene, camera);
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(start);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      coinGeo.dispose();
      rimGeo.dispose();
      edgeMaterial.dispose();
      faceMaterial.dispose();
      rimMat.dispose();
      map.dispose();
      bumpMap.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <div
      ref={hostRef}
      style={{ width: size, height: size }}
      aria-label="3D metallic gold Bitcoin coin"
      className={`inline-flex items-center justify-center ${className}`}
    />
  );
}
