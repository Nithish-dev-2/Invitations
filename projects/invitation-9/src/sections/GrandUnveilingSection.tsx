import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface GrandUnveilingProps {
  onUnveilComplete?: () => void;
}

export const GrandUnveilingSection: React.FC<GrandUnveilingProps> = ({
  onUnveilComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cushionRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const fabricContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const storeLayerRef = useRef<HTMLDivElement>(null);
  const beadRef = useRef<HTMLDivElement>(null);

  // Scissor Rig DOM refs
  const scissorsRef = useRef<HTMLDivElement>(null);
  const armARef = useRef<HTMLDivElement>(null);
  const armBRef = useRef<HTMLDivElement>(null);

  const [isComplete, setIsComplete] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const hasStartedRef = useRef(false);
  const isCompleteRef = useRef(false);
  const cutTweenRef = useRef<gsap.core.Tween | null>(null);
  const updateUnveilProgressRef = useRef<((p: number) => void) | null>(null);
  const startCutTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Check user preference for reduced motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      if (storeLayerRef.current) {
        storeLayerRef.current.style.clipPath = 'polygon(5% 60px, 95% 60px, 85% 445px, 15% 445px)';
        storeLayerRef.current.style.opacity = '1';
      }
      return;
    }

    const canvas = canvasRef.current;
    const pinSection = pinSectionRef.current;
    const cushion = cushionRef.current;
    const fabricContainer = fabricContainerRef.current;
    const storeLayer = storeLayerRef.current;
    const scissors = scissorsRef.current;
    const armA = armARef.current;
    const armB = armBRef.current;
    const scrollPrompt = scrollPromptRef.current;
    const bead = beadRef.current;

    if (!canvas || !pinSection || !storeLayer || !scissors || !armA || !armB) {
      return;
    }

    // -------------------------------------------------------------
    // THREE.JS SCENE SETUP FOR FABRIC DEFORMATION
    // -------------------------------------------------------------
    const fabricWidth = Math.min(pinSection.clientWidth, 480);
    const fabricHeight = 450;

    // In Isolated emerald satin screen texture:
    // Top center pinch cord is at 15.3% of height (69px)
    // Bottom edge of screen is at 98.1% of height (441px)
    const topPinchPx = 69;
    const bottomCutPx = 441;
    const seamHeightPx = bottomCutPx - topPinchPx; // 372px

    const topPinchThreeY = fabricHeight / 2 - topPinchPx; // +156
    const bottomCutThreeY = fabricHeight / 2 - bottomCutPx; // -216
    const seamHeightThreeY = topPinchThreeY - bottomCutThreeY; // 372

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -fabricWidth / 2,
      fabricWidth / 2,
      fabricHeight / 2,
      -fabricHeight / 2,
      0.1,
      1000
    );
    camera.position.z = 120;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(fabricWidth, fabricHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Texture Loader with local asset
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(
      '/invitation-9/assets/unveil/emerald-satin-screen.webp',
      () => {
        renderer.render(scene, camera);
      }
    );
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;

    // Dual Subdivided Fabric Meshes: Left and Right halves meeting at x = 0
    const segmentsX = 42;
    const segmentsY = 60;

    const geomLeft = new THREE.PlaneGeometry(
      fabricWidth / 2,
      fabricHeight,
      segmentsX,
      segmentsY
    );
    geomLeft.translate(-fabricWidth / 4, 0, 0);

    const geomRight = new THREE.PlaneGeometry(
      fabricWidth / 2,
      fabricHeight,
      segmentsX,
      segmentsY
    );
    geomRight.translate(fabricWidth / 4, 0, 0);

    // Continuous UV Coordinates across the vertical seam
    const uvLeft = geomLeft.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uvLeft.count; i++) {
      uvLeft.setX(i, uvLeft.getX(i) * 0.5);
    }
    uvLeft.needsUpdate = true;

    const uvRight = geomRight.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uvRight.count; i++) {
      uvRight.setX(i, 0.5 + uvRight.getX(i) * 0.5);
    }
    uvRight.needsUpdate = true;

    // Store pristine rest coordinates
    geomLeft.userData = { origPos: geomLeft.attributes.position.clone() };
    geomRight.userData = { origPos: geomRight.attributes.position.clone() };

    // Custom Satin Fabric Material with distinct dark emerald underside
    const fabricMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 texColor = texture2D(uTexture, vUv);
          if (texColor.a < 0.05) discard;

          if (!gl_FrontFacing) {
            // Deep dark emerald velvet/satin underside with edge shadow
            vec3 underColor = vec3(0.015, 0.075, 0.045) * (0.85 + 0.35 * abs(vNormal.z));
            gl_FragColor = vec4(underColor, texColor.a);
          } else {
            // Front satin sheen with subtle lighting highlights
            vec3 lightDir = normalize(vec3(0.35, 0.65, 1.0));
            float diff = max(dot(vNormal, lightDir), 0.0);
            vec3 col = texColor.rgb * (0.90 + 0.20 * diff);
            gl_FragColor = vec4(col, texColor.a);
          }
        }
      `,
      side: THREE.DoubleSide,
      transparent: true,
    });

    const meshLeft = new THREE.Mesh(geomLeft, fabricMat);
    const meshRight = new THREE.Mesh(geomRight, fabricMat);
    scene.add(meshLeft);
    scene.add(meshRight);

    renderer.render(scene, camera);

    // -------------------------------------------------------------
    // -------------------------------------------------------------
    // DYNAMIC MEASUREMENT OF STAGE GEOMETRY
    // -------------------------------------------------------------
    const scissorHeight = 225; // Rendered height of scissors (150x225px)
    const scissorPivotOffsetY = scissorHeight * 0.5234; // 117.8px from top of scissors
    const bladeContactOffsetY = 142; // Cutting contact junction on scissors

    const getStageMetrics = () => {
      const cushionEl = cushionRef.current;
      const fabricEl = fabricContainerRef.current;

      const cushionTop = cushionEl ? cushionEl.offsetTop : 0;
      const cushionH = cushionEl ? cushionEl.offsetHeight : 235;
      // Position scissors comfortably centered on the red velvet cushion pad, comfortably clear of the headline
      const restingY = cushionTop + cushionH * 0.43 - scissorPivotOffsetY;

      const fabricTop = fabricEl ? fabricEl.offsetTop : 260;
      // Scissors position when cutting contact reaches the top pinch of the fabric:
      const fabricEntryY = fabricTop + topPinchPx - bladeContactOffsetY;

      return { restingY, fabricTop, fabricEntryY };
    };

    // -------------------------------------------------------------
    // CUT & DEFORMATION FUNCTION (DRIVEN BY AUTOMATIC GSAP TWEEN)
    // -------------------------------------------------------------
    const updateUnveilProgress = (progress: number) => {
      const { restingY, fabricTop, fabricEntryY } = getStageMetrics();

      let scisY = restingY;
      let bladeAngle = 0;
      let cutNorm = 0;

      // 1. Phase 1: Resting on Cushion & Gentle Lift (0.00 to 0.10)
      if (progress < 0.10) {
        const liftP = progress / 0.10;
        const easeLift = Math.sin((liftP * Math.PI) / 2);

        // Move downward from cushion center to top pinch of fabric
        scisY = restingY + easeLift * (fabricEntryY - restingY);

        const scale = 1.0 + easeLift * 0.06;
        const shadowY = 3 + easeLift * 12;
        const shadowBlur = 6 + easeLift * 14;
        const shadowAlpha = 0.65 - easeLift * 0.22;

        scissors.style.display = 'block';
        scissors.style.filter = `drop-shadow(0 ${shadowY}px ${shadowBlur}px rgba(25,6,10,${shadowAlpha}))`;
        scissors.style.transform = `translate3d(-50%, ${scisY}px, 0) scale(${scale})`;
        scissors.style.opacity = '1';

        // Gentle blade parting in anticipation
        bladeAngle = easeLift * 13.5;
        armA.style.transform = `rotate(${-bladeAngle}deg)`;
        armB.style.transform = `translate(0.39%, 1.82%) rotate(${bladeAngle}deg)`;

        // "Scroll or tap to unveil" hint fades out quickly
        if (scrollPrompt) {
          scrollPrompt.style.opacity = Math.max(1.0 - liftP * 2.2, 0).toString();
        }

        if (bead) {
          bead.style.opacity = '1';
        }

        cutNorm = 0;
      }
      // 2. Phase 2: Active Cutting Sequence with 10 measured snips (0.10 to 0.88)
      else if (progress <= 0.88) {
        if (scrollPrompt) scrollPrompt.style.opacity = '0';
        if (bead) {
          const beadFade = Math.max(1.0 - (progress - 0.10) * 12.0, 0);
          bead.style.opacity = beadFade.toString();
        }

        const cutP = (progress - 0.10) / 0.78;
        const totalSnips = 10;
        const cycle = cutP * totalSnips;
        const snipIndex = Math.floor(cycle);
        const frac = cycle - snipIndex;

        // Snip cycle: opening stroke (0.0 to 0.38) vs closing stroke (0.38 to 1.0)
        let currentSnipCutAdvance = 0;
        if (frac < 0.38) {
          bladeAngle = (frac / 0.38) * 14.5;
          currentSnipCutAdvance = 0;
        } else {
          const closingProgress = (frac - 0.38) / 0.62;
          bladeAngle = 14.5 * (1.0 - closingProgress);
          currentSnipCutAdvance = closingProgress * (1 / totalSnips);
        }

        // Cut depth grows during the closing stroke
        cutNorm = Math.min((snipIndex / totalSnips) + currentSnipCutAdvance, 1.0);

        // Position scissors so blade contact precisely tracks the cut seam
        const currentCutPixelY = topPinchPx + cutNorm * seamHeightPx;
        scisY = fabricTop + currentCutPixelY - bladeContactOffsetY;

        scissors.style.display = 'block';
        scissors.style.filter = `drop-shadow(0 6px 14px rgba(4,20,12,0.48))`;
        scissors.style.transform = `translate3d(-50%, ${scisY}px, 0) scale(1.05)`;
        scissors.style.opacity = '1';

        armA.style.transform = `rotate(${-bladeAngle}deg)`;
        armB.style.transform = `translate(0.39%, 1.82%) rotate(${bladeAngle}deg)`;
      }
      // 3. Phase 3: Final snip completes, fabric settles outward, store fully revealed (0.88 to 1.00)
      else {
        if (scrollPrompt) scrollPrompt.style.opacity = '0';
        if (bead) bead.style.opacity = '0';

        const settleP = (progress - 0.88) / 0.12;
        cutNorm = 1.0;

        // Scissors move gently downward and fade away
        const currentCutPixelY = topPinchPx + seamHeightPx;
        scisY = fabricTop + currentCutPixelY - bladeContactOffsetY + settleP * 30;
        bladeAngle = 0;

        const scisAlpha = Math.max(1.0 - settleP * 1.8, 0);
        scissors.style.opacity = scisAlpha.toString();
        scissors.style.transform = `translate3d(-50%, ${scisY}px, 0) scale(1.02)`;

        armA.style.transform = `rotate(0deg)`;
        armB.style.transform = `translate(0.39%, 1.82%) rotate(0deg)`;

        if (settleP >= 0.92) {
          scissors.style.display = 'none';
        }

        if (settleP >= 0.95 && !isCompleteRef.current) {
          isCompleteRef.current = true;
          setIsComplete(true);
          onUnveilComplete?.();
        }
      }

      // 4. Update Three.js Fabric Mesh Geometry Vertices
      if (geomLeft && geomRight && meshLeft && meshRight) {
        const origL = geomLeft.userData.origPos as THREE.BufferAttribute;
        const origR = geomRight.userData.origPos as THREE.BufferAttribute;
        const posL = geomLeft.attributes.position as THREE.BufferAttribute;
        const posR = geomRight.attributes.position as THREE.BufferAttribute;

        // Cut coordinate in Three.js space along the actual fabric seam
        const currentCutThreeY = topPinchThreeY - cutNorm * seamHeightThreeY;
        const maxSpread = fabricWidth * 0.44;
        const settleOutward = progress > 0.80 ? Math.min((progress - 0.80) / 0.20, 1.0) * (fabricWidth * 0.22) : 0;
        // Bottom sweep: fully opens the bottom of the cut curtain so nothing is hidden
        const bottomSweep = progress > 0.85 ? Math.min((progress - 0.85) / 0.15, 1.0) * (fabricWidth * 0.38) : 0;

        for (let i = 0; i < posL.count; i++) {
          const y = origL.getY(i);
          const xL = origL.getX(i);
          const xR = origR.getX(i);

          if (y >= currentCutThreeY && cutNorm > 0.001) {
            const distBehind = (y - currentCutThreeY) / seamHeightThreeY;
            const spreadFactor = Math.pow(Math.min(distBehind * 2.6, 1.0), 1.25);

            // Normalized distance from center seam (0 at center, 1 at outer edge)
            const edgeDistL = (xL - (-fabricWidth / 2)) / (fabricWidth / 2);
            const edgeDistR = (fabricWidth / 2 - xR) / (fabricWidth / 2);

            // Normalized vertical position: 0 at top pinch, 1 at bottom edge
            const normY = Math.max(0, Math.min(1.0, (topPinchThreeY - y) / seamHeightThreeY));
            const sweepFactor = Math.pow(normY, 0.85);

            const dispL = maxSpread * spreadFactor * Math.pow(Math.max(edgeDistL, 0), 1.35)
                        + settleOutward * edgeDistL
                        + bottomSweep * sweepFactor * edgeDistL;
            const dispR = maxSpread * spreadFactor * Math.pow(Math.max(edgeDistR, 0), 1.35)
                        + settleOutward * edgeDistR
                        + bottomSweep * sweepFactor * edgeDistR;

            // Outward curling at freshly cut edges (Z displacement toward viewer)
            const curlZ = Math.sin(Math.min(edgeDistL * 2.2, 1.0) * Math.PI * 0.5) * 24 * spreadFactor;
            // Restrained tension ripple fading away from the seam
            const ripple = Math.sin(distBehind * 22.0) * Math.exp(-distBehind * 4.2) * 3.5;

            posL.setX(i, xL - dispL);
            posL.setZ(i, curlZ + ripple);

            posR.setX(i, xR + dispR);
            posR.setZ(i, curlZ + ripple);
          } else {
            // Vertices below the cut remain joined, opaque, and stationary
            posL.setX(i, xL);
            posL.setZ(i, 0);

            posR.setX(i, xR);
            posR.setZ(i, 0);
          }
        }

        posL.needsUpdate = true;
        posR.needsUpdate = true;
        geomLeft.computeVertexNormals();
        geomRight.computeVertexNormals();
      }

      // 5. Storefront Masking: strictly masked to the actual opening behind the blades
      // At the end, expands completely so nothing at the bottom is hidden
      if (cutNorm <= 0.002) {
        storeLayer.style.clipPath = `polygon(50% ${topPinchPx}px, 50% ${topPinchPx}px, 50% ${topPinchPx}px, 50% ${topPinchPx}px)`;
        storeLayer.style.opacity = '0';
      } else {
        storeLayer.style.opacity = '1';

        const topSpreadPx = fabricWidth * 0.44 * Math.pow(Math.min(cutNorm * 2.6, 1.0), 1.25);
        const cutYPx = topPinchPx + cutNorm * seamHeightPx;

        if (progress > 0.88) {
          const settleP = (progress - 0.88) / 0.12;
          // Smoothly fade out the parted fabric canvas so storefront is 100% crystal clear
          if (canvas) {
            canvas.style.opacity = Math.max(0, 1.0 - settleP * 1.1).toString();
          }

          if (settleP >= 0.80) {
            // Fully open view: entire storefront is unveiled from top to bottom
            storeLayer.style.clipPath = 'none';
          } else {
            const finalTopSpread = fabricWidth * (0.44 + settleP * 0.12);
            const finalBottomSpread = fabricWidth * (0.16 + settleP * 0.45);
            const startY = topPinchPx - settleP * 18;
            const endY = bottomCutPx + 8 + settleP * 24;

            storeLayer.style.clipPath = `polygon(
              calc(50% - ${finalTopSpread}px) ${startY}px,
              calc(50% + ${finalTopSpread}px) ${startY}px,
              calc(50% + ${finalBottomSpread}px) ${endY}px,
              calc(50% - ${finalBottomSpread}px) ${endY}px
            )`;
          }
        } else {
          if (canvas) canvas.style.opacity = '1';
          storeLayer.style.clipPath = `polygon(
            calc(50% - ${topSpreadPx}px) ${topPinchPx}px,
            calc(50% + ${topSpreadPx}px) ${topPinchPx}px,
            calc(50% + ${topSpreadPx * 0.32}px) ${topPinchPx + (cutYPx - topPinchPx) * 0.68}px,
            50% ${cutYPx}px,
            calc(50% - ${topSpreadPx * 0.32}px) ${topPinchPx + (cutYPx - topPinchPx) * 0.68}px
          )`;
        }
      }

      renderer.render(scene, camera);
    };

    updateUnveilProgressRef.current = updateUnveilProgress;

    // -------------------------------------------------------------
    // AUTOMATIC ONE-TIME SCISSOR CUT WITH SYNCHRONIZED SCREEN SCROLL
    // -------------------------------------------------------------
    const startAutomaticCut = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;

      const progObj = { p: 0 };
      cutTweenRef.current = gsap.to(progObj, {
        p: 1.0,
        duration: 4.4,
        ease: 'power1.inOut',
        onUpdate: () => {
          const p = progObj.p;
          updateUnveilProgress(p);

          // Synchronous viewport scroll tracking:
          // Moves the screen down with the scissors so nothing at the bottom is hidden
          if (p > 0.05 && p < 0.92 && scissorsRef.current) {
            const rect = scissorsRef.current.getBoundingClientRect();
            const scissorBladeY = rect.top + bladeContactOffsetY;
            const targetScreenY = window.innerHeight * 0.44;
            const delta = scissorBladeY - targetScreenY;

            if (Math.abs(delta) > 1.5) {
              const maxStep = 12;
              const step = Math.sign(delta) * Math.min(Math.abs(delta * 0.14), maxStep);
              window.scrollBy({ top: step, behavior: 'auto' });
            }
          }
        },
        onComplete: () => {
          updateUnveilProgress(1.0);
          isCompleteRef.current = true;
          setIsComplete(true);
          if (storeLayerRef.current) {
            storeLayerRef.current.style.clipPath = 'none';
          }
          if (canvasRef.current) {
            canvasRef.current.style.opacity = '0';
            canvasRef.current.style.display = 'none';
          }
          if (scissorsRef.current) {
            scissorsRef.current.style.opacity = '0';
            scissorsRef.current.style.display = 'none';
          }
          onUnveilComplete?.();
        },
      });
    };

    // Store trigger for manual click / tap as well
    startCutTriggerRef.current = startAutomaticCut;

    // 1. Precise Scroll Trigger:
    // ONLY activates once the scissors have reached the vertical center of the screen
    const checkScrollTrigger = () => {
      if (hasStartedRef.current || !scissorsRef.current) return;
      const scissorRect = scissorsRef.current.getBoundingClientRect();
      const scissorCenterY = scissorRect.top + scissorRect.height * 0.5;
      const screenCenterY = window.innerHeight * 0.5;

      // Until the scissors reach the center of the screen, DO NOT give animation!
      if (scissorCenterY <= screenCenterY && scissorRect.bottom >= 0) {
        startAutomaticCut();
      }
    };
    window.addEventListener('scroll', checkScrollTrigger, { passive: true });

    // 2. GSAP ScrollTrigger anchored directly to the scissors at 'center center'
    let st: ScrollTrigger | null = null;
    const ctx = gsap.context(() => {
      if (scissorsRef.current) {
        st = ScrollTrigger.create({
          trigger: scissorsRef.current,
          start: 'center center', // Activates ONLY when scissor center reaches viewport center
          once: true,
          onEnter: () => {
            startAutomaticCut();
          },
        });
      }
    }, containerRef);

    // Initial state: guarantee fabric is closed (progress 0) and scissors resting peacefully on the cushion
    updateUnveilProgress(0);

    // Initial check: only fire if already scrolled so scissors are at center
    if (scissorsRef.current) {
      const scissorRect = scissorsRef.current.getBoundingClientRect();
      const scissorCenterY = scissorRect.top + scissorRect.height * 0.5;
      const screenCenterY = window.innerHeight * 0.5;
      if (scissorCenterY <= screenCenterY && scissorRect.bottom >= 0 && window.scrollY > 150) {
        startAutomaticCut();
      }
    }

    // Refresh triggers after page settles
    const t1 = setTimeout(() => {
      ScrollTrigger.refresh();
      checkScrollTrigger();
    }, 400);
    const t2 = setTimeout(() => {
      ScrollTrigger.refresh();
      checkScrollTrigger();
    }, 1200);

    const handleResize = () => {
      if (!canvas || !pinSection) return;
      const newWidth = Math.min(pinSection.clientWidth, 480);
      renderer.setSize(newWidth, fabricHeight);
      camera.left = -newWidth / 2;
      camera.right = newWidth / 2;
      camera.updateProjectionMatrix();
      if (isCompleteRef.current) {
        updateUnveilProgress(1.0);
        if (scissorsRef.current) {
          scissorsRef.current.style.display = 'none';
        }
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', checkScrollTrigger);
      clearTimeout(t1);
      clearTimeout(t2);
      ctx.revert();
      if (st) st.kill();
      if (cutTweenRef.current) cutTweenRef.current.kill();
      if (geomLeft) geomLeft.dispose();
      if (geomRight) geomRight.dispose();
      if (fabricMat) fabricMat.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [isReducedMotion]);

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      ref={containerRef}
      id="grand-unveiling"
      onClick={() => !isComplete && startCutTriggerRef.current?.()}
      className="relative w-full bg-[#FAF6EE] text-[#0A261C] overflow-hidden select-none cursor-pointer"
    >
      {/* Background Palm Shadows & Warm Ivory Paper Texture */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none opacity-90 bg-top bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/invitation-9/assets/unveil/warm-ivory-palm-bg.webp')",
        }}
      />

      {/* Stage Viewport */}
      <div
        ref={pinSectionRef}
        className="relative z-10 w-full flex flex-col items-center justify-start pt-8 pb-16 max-w-[480px] sm:max-w-[500px] mx-auto"
      >
        {/* ================= 1. HEADER: THE MOMENT BEGINS & A GRAND UNVEILING ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={titleVariants}
          className="text-center flex flex-col items-center px-6 mb-4 xs:mb-5 z-20 pointer-events-none"
        >
          {/* "THE MOMENT BEGINS" with delicate gold underline */}
          <div className="flex flex-col items-center mb-1.5">
            <span className="font-montserrat text-[11px] sm:text-[12px] font-semibold tracking-[0.36em] text-[#B38E46] uppercase">
              THE MOMENT BEGINS
            </span>
            <div className="w-10 h-[1.5px] bg-[#D4AF37] mt-1.5 opacity-75" />
          </div>

          {/* "A Grand Unveiling" in luxury Rosemartin typography (matching hero headline) */}
          <h2 className="font-rosemartin text-[44px] xs:text-[50px] sm:text-[56px] leading-[0.86] font-normal text-[#082F24] tracking-tight mt-1 text-center">
            A Grand<br />
            <span>Unveiling</span>
          </h2>
        </motion.div>

        {/* ================= 2. ACTIVE UNVEILING STAGE ================= */}
        <div
          ref={stageRef}
          className="relative w-full flex-1 flex flex-col items-center justify-start max-w-[440px] mt-1"
        >
          {/* A. Red Velvet Cushion with Gold Tassels */}
          <div
            ref={cushionRef}
            onClick={() => !isComplete && startCutTriggerRef.current?.()}
            className={`relative z-10 w-[215px] xs:w-[235px] sm:w-[245px] aspect-square flex items-center justify-center -mb-5 ${
              !isComplete ? 'cursor-pointer' : ''
            }`}
          >
            <img decoding="async"
              src="/invitation-9/assets/unveil/red-velvet-cushion.webp"
              alt="Red velvet cushion with gold tassels"
              className="w-full h-full object-contain filter drop-shadow-[0_16px_30px_rgba(40,10,12,0.32)] transition-transform duration-300 hover:scale-[1.02]"
              loading="lazy"
            />
          </div>

          {/* "Scroll or tap to unveil" hint */}
          <div
            ref={scrollPromptRef}
            onClick={() => !isComplete && startCutTriggerRef.current?.()}
            className={`relative z-20 flex flex-col items-center gap-1 -mt-2 mb-3 transition-opacity duration-300 ${
              !isComplete ? 'cursor-pointer hover:opacity-80' : 'pointer-events-none'
            }`}
          >
            <span className="font-['Cormorant_Garamond',serif] italic text-[15px] sm:text-[16px] text-[#082F24]/85 font-medium tracking-wide">
              Scroll or tap to unveil
            </span>
            <svg
              width="14"
              height="8"
              viewBox="0 0 14 8"
              fill="none"
              className="animate-bounce"
            >
              <path
                d="M1 1L7 7L13 1"
                stroke="#B38E46"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* ================= 3. FABRIC & STOREFRONT STAGE CONTAINER ================= */}
          <div
            ref={fabricContainerRef}
            className="relative w-full h-[450px] overflow-hidden -mt-2"
          >
            {/* Layer I: Storefront Behind the Cut (Strictly masked to the cut opening) */}
            <div
              ref={storeLayerRef}
              className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none transition-opacity duration-200"
              style={{
                clipPath: isReducedMotion ? 'none' : 'polygon(50% 69px, 50% 69px, 50% 69px, 50% 69px)',
                opacity: isReducedMotion ? 1 : 0,
              }}
            >
              <img decoding="async"
                src="/invitation-9/assets/unveil/storefront-reveal.webp"
                alt="ZIVA Fine Jewellery flagship storefront"
                className="w-full h-full object-cover object-[center_32%] filter contrast-[1.03] brightness-[1.02]"
                loading="lazy"
              />
            </div>

            {/* Layer II: Three.js Deformable Emerald Satin Fabric Canvas */}
            {!isReducedMotion && (
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full z-10 pointer-events-none"
              />
            )}

            {/* Decorative Gold Bead at Center Pinch (aligned with cord dip at 68px) */}
            <div
              ref={beadRef}
              className="absolute top-[67px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-[#FFE79A] via-[#D4AF37] to-[#8C6D23] shadow-[0_2px_4px_rgba(0,0,0,0.5)] z-20 pointer-events-none transition-opacity duration-200"
            />

            {/* Static closed fallback for reduced motion */}
            {isReducedMotion && (
              <div className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                <img decoding="async"
                  src="/invitation-9/assets/unveil/emerald-satin-screen.webp"
                  alt="Emerald satin screen"
                  className="w-full h-full object-cover object-top opacity-0"
                />
              </div>
            )}
          </div>

          {/* ================= 4. PRECISION-RIGGED GOLDEN SCISSORS ================= */}
          {/* Positioned in the parent stage container to span from cushion to fabric without clipping */}
          {!isReducedMotion && (
            <div
              ref={scissorsRef}
              className="absolute top-0 left-1/2 w-[150px] h-[225px] z-30 pointer-events-none"
              style={{
                transformOrigin: '50.29% 52.34%',
                transform: 'translate3d(-50%, 0px, 0) scale(1.0)',
                filter: 'drop-shadow(0 3px 6px rgba(35,8,12,0.65))',
              }}
            >
              {/* Arm B (Steel Arm with hole - placed underneath Arm A) */}
              <div
                ref={armBRef}
                className="absolute inset-0 w-full h-full"
                style={{
                  transformOrigin: '50.29% 52.34%',
                  transform: 'translate(0.39%, 1.82%) rotate(0deg)',
                }}
              >
                <img decoding="async"
                  src="/invitation-9/assets/unveil/scissor-arm-steel.webp"
                  alt="Steel scissor arm"
                  className="w-full h-full object-contain block"
                />
              </div>

              {/* Arm A (Gold handle arm with screw cap - placed above Arm B) */}
              <div
                ref={armARef}
                className="absolute inset-0 w-full h-full"
                style={{
                  transformOrigin: '50.29% 52.34%',
                  transform: 'rotate(0deg)',
                }}
              >
                <img decoding="async"
                  src="/invitation-9/assets/unveil/scissor-arm-gold.webp"
                  alt="Gold scissor arm"
                  className="w-full h-full object-contain block"
                />
              </div>

              {/* Stationary Gold Screw Cap at the Pivot Point */}
              <div
                className="absolute rounded-full overflow-hidden z-20 pointer-events-none shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
                style={{
                  width: '18px',
                  height: '18px',
                  left: 'calc(50.29% - 9px)',
                  top: 'calc(52.34% - 9px)',
                }}
              >
                <img decoding="async"
                  src="/invitation-9/assets/unveil/scissor-arm-gold.webp"
                  alt="Scissors gold rivet screw cap"
                  className="max-w-none pointer-events-none"
                  style={{
                    width: '150px',
                    height: '225px',
                    position: 'absolute',
                    left: '-66.4px',
                    top: '-108.8px',
                  }}
                />
              </div>
            </div>
          )}

          {/* ================= 5. REVEALED STOREFRONT LUXURY INSCRIPTION ================= */}
          <div
            className={`flex flex-col items-center mt-5 text-center px-4 transition-all duration-700 ${
              isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-2 whitespace-nowrap">
              <div className="w-6 xs:w-8 sm:w-10 h-[1.5px] bg-[#D4AF37]/80 shrink-0" />
              <span className="font-montserrat text-[11px] xs:text-[12px] sm:text-[13px] tracking-[0.24em] text-[#B38E46] uppercase font-semibold whitespace-nowrap shrink-0">
                Flagship Boutique Unveiled
              </span>
              <div className="w-6 xs:w-8 sm:w-10 h-[1.5px] bg-[#D4AF37]/80 shrink-0" />
            </div>
            <p className="font-['Cormorant_Garamond',serif] italic text-[18px] xs:text-[20px] sm:text-[22px] leading-snug text-[#0A261C]/90 mt-0.5">
              Step into a world of bespoke haute joaillerie
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
