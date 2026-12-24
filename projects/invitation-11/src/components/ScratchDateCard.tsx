import React, { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

export interface ScratchDateCardProps {
  id: 'day' | 'month' | 'year';
  label: string; // 'DAY' | 'MONTH' | 'YEAR'
  value: string; // '07' | 'June' | '2027'
  isRevealed: boolean;
  onReveal: () => void;
  className?: string;
}

interface StrokeAction {
  type: 'dab' | 'line';
  x: number;
  y: number;
  prevX?: number;
  prevY?: number;
  radiusRatio: number;
}

export const ScratchDateCard: React.FC<ScratchDateCardProps> = ({
  id,
  label,
  value,
  isRevealed,
  onReveal,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardBoxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const foilImageRef = useRef<HTMLImageElement | null>(null);

  // Scratch interaction state
  const isDrawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const strokeHistory = useRef<StrokeAction[]>([]);
  const hasTriggeredReveal = useRef(false);
  const checkThrottleTimer = useRef<number | null>(null);
  const isInitialized = useRef(false);

  // 1. Draw Gold Metallic Foil + Burgundy 'Reveal' onto Canvas
  const drawFoilLayer = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number) => {
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';

    // 1. Always paint an antique gold metallic gradient first as a solid foundation
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#B68B49');
    grad.addColorStop(0.28, '#E6CA92');
    grad.addColorStop(0.5, '#F7E8C6');
    grad.addColorStop(0.72, '#D2A85F');
    grad.addColorStop(1, '#9B7435');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw textured foil image over the gradient if available
    const foilImg = foilImageRef.current;
    if (foilImg && foilImg.complete && foilImg.naturalWidth > 0) {
      try {
        ctx.drawImage(foilImg, 0, 0, width, height);
      } catch {
        // Fallback to gradient if drawImage encounters any issue
      }
    }

    // 3. Draw centered burgundy 'Reveal' calligraphy
    ctx.fillStyle = '#640D17';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = Math.max(14, Math.round(width * 0.27));
    ctx.font = `${fontSize}px "MonteCarlo", "Heather", "The Heart of Everything", "Pinyon Script", cursive`;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
    ctx.shadowBlur = 3 * dpr;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1 * dpr;
    ctx.fillText('Reveal', width / 2, height / 2 + 1 * dpr);

    // 4. Replay recorded strokes (preserves partial scratch progress across resize)
    if (strokeHistory.current.length > 0) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 0;

      for (const stroke of strokeHistory.current) {
        const r = stroke.radiusRatio * width;
        if (stroke.type === 'dab') {
          ctx.beginPath();
          ctx.arc(stroke.x * width, stroke.y * height, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (stroke.type === 'line' && stroke.prevX !== undefined && stroke.prevY !== undefined) {
          ctx.lineWidth = r * 2;
          ctx.beginPath();
          ctx.moveTo(stroke.prevX * width, stroke.prevY * height);
          ctx.lineTo(stroke.x * width, stroke.y * height);
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }, []);

  // 2. Initialize or Update Canvas Dimensions and Painting
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (hasTriggeredReveal.current || isRevealed) {
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';
      return;
    }

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    // Only update if changed to avoid unnecessary clears
    if (canvas.width !== targetW || canvas.height !== targetH || !isInitialized.current) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    drawFoilLayer(ctx, canvas.width, canvas.height, dpr);
    isInitialized.current = true;
  }, [isRevealed, drawFoilLayer]);

  // 3. Preload Foil Image and observe element resize
  useEffect(() => {
    let isMounted = true;

    // Load local texture without crossOrigin (same-origin, prevents tainted canvas)
    const img = new Image();
    img.src = '/invitation-11/assets/date-reveal/gold-scratch-foil.png';
    img.onload = () => {
      if (!isMounted) return;
      foilImageRef.current = img;
      initCanvas();
    };

    // Initial paint attempt on mount
    const rafId = requestAnimationFrame(() => {
      if (isMounted) initCanvas();
    });

    // Font ready check
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) initCanvas();
      });
    }

    // ResizeObserver watches the card wrapper for non-zero layout
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && cardBoxRef.current) {
      ro = new ResizeObserver(() => {
        if (isMounted) initCanvas();
      });
      ro.observe(cardBoxRef.current);
    }

    window.addEventListener('resize', initCanvas);

    return () => {
      isMounted = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initCanvas);
      if (ro) ro.disconnect();
      if (checkThrottleTimer.current) {
        clearTimeout(checkThrottleTimer.current);
      }
    };
  }, [initCanvas]);

  // 4. Reveal Action with GSAP Fade
  const triggerReveal = useCallback(() => {
    if (hasTriggeredReveal.current) return;
    hasTriggeredReveal.current = true;

    const canvas = canvasRef.current;
    if (!canvas) {
      onReveal();
      return;
    }

    canvas.style.pointerEvents = 'none';

    gsap.to(canvas, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      onComplete: () => {
        onReveal();
      },
    });
  }, [onReveal]);

  // Watch external isRevealed prop (e.g. from "Tap to reveal all")
  useEffect(() => {
    if (isRevealed && !hasTriggeredReveal.current) {
      triggerReveal();
    }
  }, [isRevealed, triggerReveal]);

  // 5. Measure Erased Progress (45% threshold)
  const checkScratchProgress = useCallback(() => {
    if (hasTriggeredReveal.current) return;
    const canvas = canvasRef.current;
    if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    try {
      const sampleStride = 8;
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      let erasedCount = 0;
      let totalSampled = 0;

      for (let i = 3; i < data.length; i += 4 * sampleStride) {
        totalSampled++;
        if (data[i] < 35) {
          erasedCount++;
        }
      }

      if (totalSampled > 0 && erasedCount / totalSampled >= 0.45) {
        triggerReveal();
      }
    } catch {
      // Ignore read error
    }
  }, [triggerReveal]);

  const scheduleProgressCheck = useCallback(() => {
    if (checkThrottleTimer.current) return;
    checkThrottleTimer.current = window.setTimeout(() => {
      checkScratchProgress();
      checkThrottleTimer.current = null;
    }, 120);
  }, [checkScratchProgress]);

  // 6. Pointer Event Handlers for Scratching
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (hasTriggeredReveal.current || e.button !== 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on unsupported pointers
    }

    isDrawing.current = true;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const x = (e.clientX - rect.left) * dpr;
    const y = (e.clientY - rect.top) * dpr;
    const brushRadius = canvas.width * 0.18;

    lastPoint.current = { x, y };

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      strokeHistory.current.push({
        type: 'dab',
        x: x / canvas.width,
        y: y / canvas.height,
        radiusRatio: 0.18,
      });

      scheduleProgressCheck();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current || hasTriggeredReveal.current || !lastPoint.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const x = (e.clientX - rect.left) * dpr;
    const y = (e.clientY - rect.top) * dpr;
    const brushRadius = canvas.width * 0.18;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = brushRadius * 2;

      ctx.beginPath();
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();

      strokeHistory.current.push({
        type: 'line',
        prevX: lastPoint.current.x / canvas.width,
        prevY: lastPoint.current.y / canvas.height,
        x: x / canvas.width,
        y: y / canvas.height,
        radiusRatio: 0.18,
      });

      lastPoint.current = { x, y };
      scheduleProgressCheck();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDrawing.current) {
      isDrawing.current = false;
      lastPoint.current = null;
      try {
        if (canvasRef.current && canvasRef.current.hasPointerCapture(e.pointerId)) {
          canvasRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore pointer release error
      }
      checkScratchProgress();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerReveal();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col items-center select-none ${className}`}
    >
      {/* 1. Header Label in Spaced Gold Capitals */}
      <span className="font-cormorant font-semibold uppercase tracking-[0.26em] text-[10.5px] xs:text-[11px] sm:text-[12.5px] text-[#B68B49]">
        {label}
      </span>

      {/* 2. Short Gold Underline */}
      <span className="w-5 sm:w-6 h-[1px] bg-[#B68B49] mt-1 mb-2 sm:mb-2.5 opacity-85" />

      {/* 3. The Square Scratch Card Wrapper */}
      <div
        ref={cardBoxRef}
        className="scratch-card relative w-full aspect-square select-none focus-within:ring-2 focus-within:ring-[#B68B49]/50 rounded-sm"
        tabIndex={isRevealed ? -1 : 0}
        role="button"
        aria-label={isRevealed ? `${label}: ${value}, revealed` : `Reveal ${label.toLowerCase()}`}
        onKeyDown={handleKeyDown}
      >
        {/* LAYER 1: Revealed Surface containing independent live date value */}
        <div
          className="absolute inset-[6.6%_6.2%] bg-[#FAF3E7] flex items-center justify-center overflow-hidden z-10"
          style={{
            backgroundImage: "url('/invitation-11/assets/date-reveal/ivory-paper.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <span
            className="font-montecarlo text-[#640D17] text-center leading-none select-none drop-shadow-xs"
            style={{
              fontSize:
                id === 'year'
                  ? 'clamp(1.5rem, 4.4vw, 2.3rem)'
                  : id === 'month'
                  ? 'clamp(1.65rem, 5.0vw, 2.5rem)'
                  : 'clamp(1.85rem, 5.4vw, 2.75rem)',
            }}
          >
            {value}
          </span>
        </div>

        {/* LAYER 2: Canvas Scratch Foil with Burgundy 'Reveal' (Touch-action none) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-[6.6%_6.2%] z-20 touch-none cursor-grab active:cursor-grabbing w-[87.6%] h-[86.8%]"
          style={{ touchAction: 'none' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />

        {/* LAYER 3: Gold Card Frame Image (Normalized with prompt coordinates) */}
        <img
          src="/invitation-11/assets/date-reveal/gold-card-frame.png"
          alt=""
          aria-hidden="true"
          className="absolute pointer-events-none select-none z-30"
          style={{
            width: '122.70%',
            height: '125.27%',
            left: '-11.35%',
            top: '-12.69%',
            objectFit: 'fill',
            maxWidth: 'none',
          }}
        />
      </div>
    </div>
  );
};

export default ScratchDateCard;
