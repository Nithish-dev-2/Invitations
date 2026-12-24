import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface SilkCurtainMeshProps {
  /** Path to the transparent burgundy gold damask silk curtain PNG. */
  curtainUrl: string;
  /** Mutable GSAP-driven curtain lift progress: 0 = fully closed, 1 = gathered at top. */
  progressRef: React.MutableRefObject<number>;
  /** Decaying settling impulse (0..1) applied when curtain finishes opening or snapping back. */
  settleImpulseRef: React.MutableRefObject<number>;
  /** Whether subtle idle cloth movement is enabled (disabled when reduced-motion is set). */
  idleEnabled: boolean;
  /** Optional className for sizing container. */
  className?: string;
  /** Called if WebGL initialization fails so parent can swap seamlessly to lightweight fallback. */
  onWebGLError?: () => void;
}

/**
 * Probes WebGL & hardware capability so capable devices get the full 60 FPS Three.js cloth
 * simulation while low-core / software-rasterizer / save-data clients fall back gracefully.
 */
export function canUseHighPerfWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (nav.connection?.saveData) return false;
    if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return false;

    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return false;

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const rendererName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/llvmpipe|softpipe|Microsoft Basic Render/i.test(rendererName)) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Three.js subdivided WebGL cloth mesh mapped with the transparent silk damask PNG.
 * Top vertices remain anchored while dragging/animating lifts lower vertices toward top,
 * increasing vertical fold density, horizontal gather, and 3D pleat curvature with
 * uneven width lag for organic weight and silk elasticity.
 */
export const SilkCurtainMesh: React.FC<SilkCurtainMeshProps> = ({
  curtainUrl,
  progressRef,
  settleImpulseRef,
  idleEnabled,
  className = '',
  onWebGLError,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const idleRef = useRef(idleEnabled);
  idleRef.current = idleEnabled;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);

    const domEl = renderer.domElement;
    domEl.style.width = '100%';
    domEl.style.height = '100%';
    domEl.style.display = 'block';
    domEl.style.pointerEvents = 'none';
    container.appendChild(domEl);

    const scene = new THREE.Scene();

    // Normalized plane dimensions tuned to burgundy-silk-curtain.webp (~1205x1305 -> 1:1.083)
    const meshW = 10;
    const meshH = 10.83;
    const fovDeg = 28;
    const camZ = meshH / 2 / Math.tan((fovDeg * Math.PI) / 360);

    const camera = new THREE.PerspectiveCamera(fovDeg, 1, 0.5, camZ * 4);
    camera.position.set(0, 0, camZ);

    // Calibrated 1:1 sunset lighting preserving the light dusty-rose silk & gold floral luminance
    const ambient = new THREE.AmbientLight(0xffffff, 2.38);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 0.72);
    keyLight.position.set(-2.4, 3.6, 8.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffe0e6, 0.28);
    fillLight.position.set(3.2, -1.2, 5.5);
    scene.add(fillLight);

    // 48x56 grid gives smooth silk wave crests & crisp top gather at 60 FPS
    const segX = 48;
    const segY = 56;
    const geometry = new THREE.PlaneGeometry(meshW, meshH, segX, segY);
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const origPos = Float32Array.from(posAttr.array as Float32Array);

    const loader = new THREE.TextureLoader();
    const texture = loader.load(curtainUrl);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    const material = new THREE.MeshStandardMaterial({
      map: texture,
      color: new THREE.Color(0xffffff),
      transparent: true,
      alphaTest: 0.015,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);

      // Update camera distance & pin mesh top edge flush to canvas top (0px) at any aspect ratio
      const aspect = w / h;
      camera.aspect = aspect;
      const halfFovTan = Math.tan((fovDeg * Math.PI) / 360);
      const distForHeight = meshH / (2 * halfFovTan);
      const distForWidth = meshW / (2 * halfFovTan * aspect);
      const camZNext = Math.max(distForHeight, distForWidth);
      camera.position.z = camZNext;
      camera.updateProjectionMatrix();

      const visH = 2 * camZNext * halfFovTan;
      mesh.position.y = Math.max(0, (visH - meshH) * 0.5);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    let inViewport = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    let rafId = 0;
    let disposed = false;
    let time = 0;
    let prevTs = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!inViewport) {
        prevTs = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTs) / 1000));
      prevTs = now;
      time += dt;

      const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
      const impulse = settleImpulseRef.current;
      if (impulse > 0.001) {
        settleImpulseRef.current = Math.max(0, impulse - dt * 0.85);
      } else {
        settleImpulseRef.current = 0;
      }

      const topY = meshH * 0.5;
      const anchorRowT = 0.062;
      const anchorY = topY - meshH * anchorRowT;
      const activeSpan = meshH * (1 - anchorRowT);
      const idleOn = idleRef.current;

      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const ox = origPos[ix];
        const oy = origPos[ix + 1];

        // Normalized coordinates: u = 0 (left) -> 1 (right), rowT = 0 (top edge) -> 1 (bottom hem)
        const u = ox / meshW + 0.5;
        const rowT = 0.5 - oy / meshH;
        const distCenter = u - 0.5;

        // Top hem & brass eyelet attachment zone stay locked directly onto the golden rod rings
        if (rowT <= anchorRowT) {
          posAttr.setXYZ(i, ox, oy, 0);
          continue;
        }

        const effectiveRowT = (rowT - anchorRowT) / (1 - anchorRowT);

        // Asymmetric fabric tension & weight: left rope side leads slightly; heavy center belly lags softly
        const centerWeightLag = Math.cos(distCenter * Math.PI) * 0.08 * Math.sin(p * Math.PI);
        const leftPullLead = (0.5 - u) * 0.05 * Math.sin(p * Math.PI);
        const localP = THREE.MathUtils.clamp(p - centerWeightLag + leftPullLead, 0, 1);

        // Remain naturally gathered right beneath the brass rings once opened (p = 1)
        const spanRatio = 1 - localP * 0.88;
        // Bottom fabric compresses earlier than top rows as folds stack upward
        const bunchCurve = Math.pow(effectiveRowT, 1.0 - 0.22 * localP);
        const targetY = anchorY - activeSpan * spanRatio * bunchCurve;

        // Elastic fold lift wave across curtain height
        const waveAmp = 0.011 * meshH * effectiveRowT * (0.25 + 0.75 * Math.sin(p * Math.PI));
        const liftRipple =
          Math.sin(effectiveRowT * Math.PI * (3.2 + p * 4.5) - time * 1.55) * waveAmp;

        // Subtle idle ambient movement + settling bounce when open/released
        const idleWaveY = idleOn
          ? Math.sin(u * Math.PI * 2.8 + time * 1.25) * 0.0055 * meshH * effectiveRowT
          : 0;
        const settleY =
          impulse * Math.sin(time * 9.0 - u * 3.8) * 0.024 * meshH * effectiveRowT;

        const newY = Math.min(anchorY, targetY + liftRipple + idleWaveY + settleY);

        // Increasing vertical pleat frequency & slight inward gather as cloth compresses
        const pleatFreq = 6.2 + localP * 5.8;
        const pleatPhase = Math.sin(u * Math.PI * pleatFreq + Math.sin(effectiveRowT * 3.8) * 0.45);
        const inwardGather = (0.5 - u) * meshW * 0.048 * effectiveRowT * localP;
        const horizontalPleat = pleatPhase * 0.007 * meshW * effectiveRowT * (0.2 + 0.8 * localP);

        // 3D depth curvature for real silk highlights & shadows
        const zDepthAmp = (0.022 + 0.046 * localP) * meshW * Math.sin(effectiveRowT * Math.PI * 0.88);
        const zIdle = idleOn
          ? Math.sin(u * 6.5 + time * 1.4 + effectiveRowT * 2.2) * 0.016 * meshW * effectiveRowT
          : 0;
        const zSettle =
          impulse * Math.cos(time * 8.2 + u * 4.6) * 0.036 * meshW * effectiveRowT;

        posAttr.setXYZ(
          i,
          ox + inwardGather + horizontalPleat,
          newY,
          pleatPhase * zDepthAmp + zIdle + zSettle,
        );
      }

      posAttr.needsUpdate = true;
      geometry.computeVertexNormals();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [curtainUrl, onWebGLError, progressRef, settleImpulseRef]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform ${className}`}
    />
  );
};
