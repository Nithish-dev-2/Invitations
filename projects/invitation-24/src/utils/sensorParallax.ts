import { useEffect, useRef, useState } from 'react';

type SensorWithPermission = {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

export interface SensorTiltOptions {
  disabled?: boolean;
  /** Enables passive single-finger touch-slide parallax when no IMU sensor is active (ideal for full-bleed non-scrolling covers). */
  enableTouchDrag?: boolean;
  /** Container whose bounding rect scales desktop cursor normalization. */
  getBounds?: () => DOMRect | undefined;
  /** Optional element receiving touch drag events (defaults to window). */
  getTouchTarget?: () => HTMLElement | null | undefined;
  /** Optional scale gain passed to onTilt (defaults to 1 on IMU/touch, cursorGain on mouse). */
  sensorGain?: number;
  cursorGain?: number;
  onTilt: (normX: number, normY: number, gain: number) => void;
}

const DEG_TO_RAD = Math.PI / 180;

export function clampUnit(value: number): number {
  return Math.max(-1, Math.min(1, value));
}

function getPermissionApis(): {
  orientCtor?: SensorWithPermission;
  motionCtor?: SensorWithPermission;
  needsPermission: boolean;
} {
  if (typeof window === 'undefined') {
    return { needsPermission: false };
  }
  const orientCtor = window.DeviceOrientationEvent as unknown as SensorWithPermission | undefined;
  const motionCtor = window.DeviceMotionEvent as unknown as SensorWithPermission | undefined;
  const needsPermission =
    typeof orientCtor?.requestPermission === 'function' ||
    typeof motionCtor?.requestPermission === 'function';
  return { orientCtor, motionCtor, needsPermission };
}

/**
 * Manages iOS Safari silent mount-time probe + first-gesture orientation/motion permission handshake
 * so browsers that permit auto-start activate immediately without waiting for a touch.
 */
export function useIosSensorPermission(disabled: boolean): {
  permitTick: number;
} {
  const [permitTick, setPermitTick] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || disabled) return;
    const { orientCtor, motionCtor, needsPermission } = getPermissionApis();
    if (!needsPermission) return;

    let disposed = false;
    let inFlight = false;
    let settled = false;

    const cleanup = () => {
      window.removeEventListener('touchend', requestPermissionBatch, { capture: true });
      window.removeEventListener('click', requestPermissionBatch, { capture: true });
    };

    const requestPermissionBatch = () => {
      if (settled || inFlight) return;
      inFlight = true;

      const tasks: Promise<'granted' | 'denied'>[] = [];
      for (const ctor of [orientCtor, motionCtor]) {
        if (typeof ctor?.requestPermission !== 'function') continue;
        try {
          const req = ctor.requestPermission();
          if (req && typeof req.then === 'function') {
            tasks.push(req);
          }
        } catch {
          // Browsers that enforce a user gesture throw or reject outside click/touchend
        }
      }

      if (tasks.length === 0) {
        inFlight = false;
        return;
      }

      Promise.allSettled(tasks).then((results) => {
        if (disposed) return;
        inFlight = false;
        const anyGranted = results.some((r) => r.status === 'fulfilled' && r.value === 'granted');
        const allExplicitDenied =
          results.length > 0 && results.every((r) => r.status === 'fulfilled' && r.value === 'denied');

        if (anyGranted) {
          settled = true;
          setPermitTick((tick) => tick + 1);
          cleanup();
        } else if (allExplicitDenied) {
          settled = true;
          cleanup();
        }
      });
    };

    // Attempt silent auto-activation on mount (works immediately where gesture isn't enforced/already granted);
    // if Safari requires a user gesture (NotAllowedError), keep gesture listener active as fallback.
    requestPermissionBatch();
    window.addEventListener('touchend', requestPermissionBatch, { capture: true, passive: true });
    window.addEventListener('click', requestPermissionBatch, { capture: true, passive: true });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [disabled]);

  return { permitTick };
}

/**
 * Attaches gimbal-free 3D DeviceOrientation (+ orientationabsolute / DeviceMotion gravity fallbacks)
 * + desktop pointer parallax (and optional single-touch drag fallback) immediately on mount with zero React state updates per frame.
 */
export function useParallaxSensors({
  disabled = false,
  enableTouchDrag = false,
  getBounds,
  getTouchTarget,
  sensorGain = 1,
  cursorGain = 1,
  onTilt,
}: SensorTiltOptions): void {
  const { permitTick } = useIosSensorPermission(disabled);
  const onTiltRef = useRef(onTilt);
  const getBoundsRef = useRef(getBounds);
  const getTouchTargetRef = useRef(getTouchTarget);
  onTiltRef.current = onTilt;
  getBoundsRef.current = getBounds;
  getTouchTargetRef.current = getTouchTarget;

  useEffect(() => {
    if (typeof window === 'undefined' || disabled) return;

    let neutralOrient: { ux: number; pitch: number; gamma: number } | null = null;
    let lastRawOrient: { beta: number; gamma: number } | null = null;
    let neutralAccel: { x: number; y: number } | null = null;
    const smoothAccel = { x: 0, y: 0 };
    let lastOrientEventAt = -9999;
    let lastOrientMoveAt = -9999;
    let hasRealGyro = false;
    let lastGyroAt = -9999;
    let lastTouchAt = -9999;
    let lastMouseAt = -9999;
    let lastMousePos: { x: number; y: number } | null = null;
    let touchOrigin: { x: number; y: number } | null = null;
    let touchDragActive = false;

    const processOrientationEvent = (event: DeviceOrientationEvent, isAbsoluteFallback: boolean) => {
      if (event.beta === null || event.gamma === null) return;
      if (event.beta === 0 && event.gamma === 0 && (event.alpha === 0 || event.alpha === null)) return;
      if (isAbsoluteFallback && performance.now() - lastOrientEventAt < 1200) return;
      if (!isAbsoluteFallback) {
        lastOrientEventAt = performance.now();
      }
      if (performance.now() - lastMouseAt < 400) return;

      const b = event.beta * DEG_TO_RAD;
      const gRad = event.gamma * DEG_TO_RAD;
      const cosB = Math.cos(b);
      const ux = -cosB * Math.sin(gRad);
      const uy = Math.sin(b);
      const uz = cosB * Math.cos(gRad);
      const pitch = Math.atan2(uy, uz);

      if (!neutralOrient) {
        neutralOrient = { ux, pitch, gamma: event.gamma };
        lastRawOrient = { beta: event.beta, gamma: event.gamma };
        return;
      }

      const rawChanged =
        !lastRawOrient ||
        Math.abs(event.beta - lastRawOrient.beta) > 0.015 ||
        Math.abs(event.gamma - lastRawOrient.gamma) > 0.015;
      if (rawChanged) {
        lastRawOrient = { beta: event.beta, gamma: event.gamma };
        lastOrientMoveAt = performance.now();
      }

      const gravityX = -(ux - neutralOrient.ux) / 0.22;
      const rawDGamma = event.gamma - neutralOrient.gamma;
      const dGamma = ((((rawDGamma + 180) % 360) + 360) % 360) - 180;
      const verticalFallbackX =
        Math.abs(cosB) < 0.2 && Math.abs(dGamma) < 38 ? dGamma / 14 : 0;

      const dPitch = Math.atan2(
        Math.sin(pitch - neutralOrient.pitch),
        Math.cos(pitch - neutralOrient.pitch),
      );
      const bestX = Math.abs(gravityX) >= Math.abs(verticalFallbackX) ? gravityX : verticalFallbackX;
      const normX = clampUnit(bestX);
      const normY = clampUnit(dPitch / 0.23);

      if (Math.abs(normX) > 0.025 || Math.abs(normY) > 0.025) {
        hasRealGyro = true;
        lastOrientMoveAt = performance.now();
      } else if (hasRealGyro && performance.now() - lastOrientMoveAt > 1200) {
        return;
      }

      lastGyroAt = performance.now();
      onTiltRef.current(normX, normY, sensorGain);
    };

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      processOrientationEvent(event, false);
    };

    const handleDeviceOrientationAbsolute = (event: DeviceOrientationEvent) => {
      processOrientationEvent(event, true);
    };

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      if (performance.now() - lastOrientMoveAt < 1500) return;
      if (performance.now() - lastMouseAt < 400) return;

      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null) return;
      if (acc.x === 0 && acc.y === 0 && (acc.z === 0 || acc.z === null)) return;

      if (!neutralAccel) {
        smoothAccel.x = acc.x;
        smoothAccel.y = acc.y;
        neutralAccel = { x: acc.x, y: acc.y };
        return;
      }

      smoothAccel.x += (acc.x - smoothAccel.x) * 0.24;
      smoothAccel.y += (acc.y - smoothAccel.y) * 0.24;

      const dx = smoothAccel.x - neutralAccel.x;
      const dy = smoothAccel.y - neutralAccel.y;
      if (Math.abs(dx) >= 0.22 || Math.abs(dy) >= 0.22) {
        hasRealGyro = true;
      }

      lastGyroAt = performance.now();
      onTiltRef.current(clampUnit(-dx / 2.6), clampUnit(dy / 2.6), sensorGain);
    };

    const updateFromCursor = (clientX: number, clientY: number) => {
      if (lastMousePos && Math.hypot(clientX - lastMousePos.x, clientY - lastMousePos.y) < 2) {
        return;
      }
      lastMousePos = { x: clientX, y: clientY };
      lastMouseAt = performance.now();

      const rect = getBoundsRef.current?.();
      const cx = rect ? rect.left + rect.width * 0.5 : window.innerWidth * 0.5;
      const cy = rect ? rect.top + rect.height * 0.5 : window.innerHeight * 0.5;
      const halfW = rect ? Math.max(rect.width * 0.42, 150) : Math.max(window.innerWidth * 0.38, 190);
      const halfH = rect ? Math.max(rect.height * 0.4, 190) : Math.max(window.innerHeight * 0.36, 210);

      onTiltRef.current(clampUnit((clientX - cx) / halfW), clampUnit((clientY - cy) / halfH), cursorGain);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateFromCursor(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (performance.now() - lastTouchAt < 500) return;
      updateFromCursor(e.clientX, e.clientY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchAt = performance.now();
      if (hasRealGyro || e.touches.length !== 1) return;
      const t = e.touches[0];
      touchOrigin = { x: t.clientX, y: t.clientY };
      touchDragActive = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      lastTouchAt = performance.now();
      if (hasRealGyro || !touchOrigin || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touchOrigin.x;
      const dy = t.clientY - touchOrigin.y;
      if (!touchDragActive && Math.hypot(dx, dy) < 6) return;
      touchDragActive = true;
      onTiltRef.current(clampUnit(dx / 90), clampUnit(dy / 110), sensorGain);
    };

    const handleTouchEnd = () => {
      lastTouchAt = performance.now();
      const wasDragging = touchDragActive;
      touchOrigin = null;
      touchDragActive = false;
      if (wasDragging && !hasRealGyro) {
        onTiltRef.current(0, 0, 1);
      }
    };

    const handlePointerLeave = () => {
      lastMousePos = null;
      if (!hasRealGyro || performance.now() - lastGyroAt > 900) {
        onTiltRef.current(0, 0, 1);
      }
    };

    const hasPointerEvent = 'PointerEvent' in window;
    // Always attach sensor listeners on mount so devices without gesture gates start tilting immediately
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    window.addEventListener(
      'deviceorientationabsolute',
      handleDeviceOrientationAbsolute as EventListener,
      { passive: true },
    );
    window.addEventListener('devicemotion', handleDeviceMotion, { passive: true });

    if (hasPointerEvent) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const touchTarget = enableTouchDrag ? (getTouchTargetRef.current?.() ?? window) : null;
    if (touchTarget) {
      touchTarget.addEventListener('touchstart', handleTouchStart as EventListener, { passive: true });
      touchTarget.addEventListener('touchmove', handleTouchMove as EventListener, { passive: true });
      touchTarget.addEventListener('touchend', handleTouchEnd as EventListener, { passive: true });
      touchTarget.addEventListener('touchcancel', handleTouchEnd as EventListener, { passive: true });
    }
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      window.removeEventListener(
        'deviceorientationabsolute',
        handleDeviceOrientationAbsolute as EventListener,
      );
      window.removeEventListener('devicemotion', handleDeviceMotion);
      if (hasPointerEvent) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      if (touchTarget) {
        touchTarget.removeEventListener('touchstart', handleTouchStart as EventListener);
        touchTarget.removeEventListener('touchmove', handleTouchMove as EventListener);
        touchTarget.removeEventListener('touchend', handleTouchEnd as EventListener);
        touchTarget.removeEventListener('touchcancel', handleTouchEnd as EventListener);
      }
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [cursorGain, disabled, enableTouchDrag, permitTick, sensorGain]);
}
