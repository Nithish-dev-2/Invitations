import { useCallback, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { TILT_DISPLACEMENTS } from './heroConfig';
import { clampUnit, useParallaxSensors } from '../../utils/sensorParallax';

interface QuickTiltBank {
  skyX: gsap.QuickToFunc;
  skyY: gsap.QuickToFunc;
  cloudsX: gsap.QuickToFunc;
  cloudsY: gsap.QuickToFunc;
  templeX: gsap.QuickToFunc;
  templeY: gsap.QuickToFunc;
  branchesX: gsap.QuickToFunc;
  branchesY: gsap.QuickToFunc;
  uiX: gsap.QuickToFunc;
  uiY: gsap.QuickToFunc;
}

export interface DeviceTiltRefs {
  skyTiltRef: RefObject<HTMLDivElement | null>;
  cloudsTiltRef: RefObject<HTMLDivElement | null>;
  templeTiltRef: RefObject<HTMLDivElement | null>;
  branchesTiltRef: RefObject<HTMLDivElement | null>;
  uiTiltRef: RefObject<HTMLDivElement | null>;
}

/**
 * Secondary gyroscope + desktop cursor parallax using isolated inner `tiltRef` wrappers
 * so scroll camera transforms and tilt offsets never conflict.
 */
export function useDeviceParallax(
  containerRef: RefObject<HTMLDivElement | null>,
  tiltRefs: DeviceTiltRefs,
  prefersReducedMotion: boolean,
): void {
  const quickBankRef = useRef<QuickTiltBank | null>(null);

  // Bind gsap.quickTo interpolators to dedicated inner tilt containers
  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const skyTilt = tiltRefs.skyTiltRef.current;
    const cloudsTilt = tiltRefs.cloudsTiltRef.current;
    const templeTilt = tiltRefs.templeTiltRef.current;
    const branchesTilt = tiltRefs.branchesTiltRef.current;
    const uiTilt = tiltRefs.uiTiltRef.current;

    if (!skyTilt || !cloudsTilt || !templeTilt || !branchesTilt || !uiTilt) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([skyTilt, cloudsTilt, templeTilt, branchesTilt, uiTilt], {
        force3D: true,
      });
      const opts: gsap.TweenVars = { duration: 0.34, ease: 'power2.out' };
      quickBankRef.current = {
        skyX: gsap.quickTo(skyTilt, 'x', opts),
        skyY: gsap.quickTo(skyTilt, 'y', opts),
        cloudsX: gsap.quickTo(cloudsTilt, 'x', opts),
        cloudsY: gsap.quickTo(cloudsTilt, 'y', opts),
        templeX: gsap.quickTo(templeTilt, 'x', opts),
        templeY: gsap.quickTo(templeTilt, 'y', opts),
        branchesX: gsap.quickTo(branchesTilt, 'x', opts),
        branchesY: gsap.quickTo(branchesTilt, 'y', opts),
        uiX: gsap.quickTo(uiTilt, 'x', opts),
        uiY: gsap.quickTo(uiTilt, 'y', opts),
      };
    });

    return () => {
      quickBankRef.current = null;
      ctx.revert();
    };
  }, [prefersReducedMotion, tiltRefs]);

  const applyTilt = useCallback((normX: number, normY: number) => {
    const bank = quickBankRef.current;
    if (!bank) return;

    const x = clampUnit(normX);
    const y = clampUnit(normY);

    // Distant sky & clouds shift smoothly with orientation while nearer foreground planes counter-shift with depth
    bank.skyX(x * TILT_DISPLACEMENTS.sky.x);
    bank.skyY(y * TILT_DISPLACEMENTS.sky.y);
    bank.cloudsX(x * TILT_DISPLACEMENTS.clouds.x);
    bank.cloudsY(y * TILT_DISPLACEMENTS.clouds.y);
    bank.templeX(-x * TILT_DISPLACEMENTS.temple.x);
    bank.templeY(-y * TILT_DISPLACEMENTS.temple.y);
    bank.branchesX(-x * TILT_DISPLACEMENTS.branches.x);
    bank.branchesY(-y * TILT_DISPLACEMENTS.branches.y);
    bank.uiX(-x * TILT_DISPLACEMENTS.typography.x);
    bank.uiY(-y * TILT_DISPLACEMENTS.typography.y);
  }, []);

  useParallaxSensors({
    disabled: prefersReducedMotion,
    enableTouchDrag: false,
    getBounds: () => containerRef.current?.getBoundingClientRect(),
    onTilt: applyTilt,
  });
}
