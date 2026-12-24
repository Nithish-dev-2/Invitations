import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const LotusDivider: React.FC<{ className?: string }> = ({ className = "w-44 sm:w-52" }) => (
  <div className={`flex items-center justify-center ${className} mx-auto text-[#B39154]`}>
    <div className="h-[0.75px] flex-1 bg-gradient-to-r from-transparent to-[#B39154] opacity-80" />
    <svg className="w-5 h-4 mx-2 fill-none stroke-current stroke-[1.3]" viewBox="0 0 32 24">
      {/* Center upright petal */}
      <path d="M16 2 C14.5 7, 14.5 14, 16 18 C17.5 14, 17.5 7, 16 2 Z" />
      {/* Left middle petal */}
      <path d="M16 18 C12.5 16, 9.5 11, 8.5 7.5 C11.5 8, 14 12, 16 18 Z" />
      {/* Right middle petal */}
      <path d="M16 18 C19.5 16, 22.5 11, 23.5 7.5 C20.5 8, 18 12, 16 18 Z" />
      {/* Left lower petal */}
      <path d="M16 18 C11 18, 6 15.5, 4.5 13.5 C8 13.5, 12.5 15, 16 18 Z" />
      {/* Right lower petal */}
      <path d="M16 18 C21 18, 26 15.5, 27.5 13.5 C24 13.5, 19.5 15, 16 18 Z" />
      {/* Bottom stem dot */}
      <circle cx="16" cy="19.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
    <div className="h-[0.75px] flex-1 bg-gradient-to-l from-transparent to-[#B39154] opacity-80" />
  </div>
);

export const ScratchDateSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawing = useRef(false);

  // Initialize Canvas Gold Foil Layer (Silky smooth metallic gold - ZERO DOTS)
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    if (!canvas || !card) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = card.clientWidth;
    const height = card.clientHeight;

    canvas.width = width;
    canvas.height = height;

    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';

    // Silky brushed metallic gold gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#E2C37E');
    gradient.addColorStop(0.22, '#FBF3D5');
    gradient.addColorStop(0.48, '#CBA052');
    gradient.addColorStop(0.74, '#F7E7B8');
    gradient.addColorStop(1, '#B88D3E');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle inner gold frame border
    ctx.strokeStyle = 'rgba(180, 140, 60, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Clean, refined typography on canvas (no clutter, no dots)
    ctx.fillStyle = '#3E2F1C';
    ctx.font = '600 12.5px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 - 9);

    ctx.fillStyle = '#6E5530';
    ctx.font = '500 11px "Montserrat", sans-serif';
    ctx.fillText('Swipe finger or drag to see the date', width / 2, height / 2 + 13);
  }, []);

  useEffect(() => {
    initCanvas();

    const handleResize = () => {
      if (!isRevealed) {
        initCanvas();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initCanvas, isRevealed]);

  const triggerReveal = useCallback(() => {
    setIsRevealed(true);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#D4AF37', '#8F6B2A', '#E8D4A6', '#2C3E2C', '#FAF7F2'],
    });
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2, false);
    ctx.fill();

    // Check progress periodically
    if (Math.random() > 0.6) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparentPixels = 0;
      const totalPixels = imageData.data.length / 4;

      for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] === 0) transparentPixels++;
      }

      const percent = Math.round((transparentPixels / totalPixels) * 100);

      if (percent > 35 && !isRevealed) {
        triggerReveal();
      }
    }
  };

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDrawing.current = true;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  // Touch Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    isDrawing.current = true;
    const touch = e.touches[0];
    scratchAt(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDrawing.current) return;
    const touch = e.touches[0];
    scratchAt(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    isDrawing.current = false;
  };

  return (
    <section id="scratch-date-section" className="relative w-full py-10 px-4 bg-[#FAF7F2] overflow-hidden select-none text-center flex flex-col items-center">
      {/* Content Container */}
      <div className="relative max-w-[360px] w-full mx-auto z-10 flex flex-col items-center">
        {/* ================= A. SECTION HEADER (Ivory Botanical Theme) ================= */}
        <div className="mb-5 space-y-1 w-full">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-[11px] sm:text-[12px] tracking-[0.36em] uppercase text-[#645136] font-semibold block"
          >
            SAVE THE DATE
          </motion.span>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <LotusDivider className="w-44 sm:w-52 my-1.5" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[38px] sm:text-[44px] font-normal text-[#243626] leading-none pt-0.5"
          >
            Our Special Day
          </motion.h2>
        </div>

        {/* ================= B. SCRATCH CARD ================= */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[16/10] sm:aspect-[5/3] rounded-2xl overflow-hidden border-[1.5px] border-[#D4AF37]/80 shadow-[0_10px_30px_rgba(70,55,30,0.12)] bg-[#FFFDF9] flex flex-col items-center justify-center p-6 touch-none"
        >
          {/* Inner Reveal Content: Very Minimal & Elegant */}
          <div className="flex flex-col items-center justify-center space-y-1 pointer-events-auto">
            <span className="font-cinzel text-[10px] sm:text-[10.5px] tracking-[0.32em] uppercase text-[#8C6D34] font-bold">
              WEDNESDAY
            </span>

            {/* Clean Minimal Date Display */}
            <h3 className="font-cormorant text-[36px] sm:text-[42px] font-normal text-[#243626] leading-none tracking-tight py-0.5">
              17 MARCH 2027
            </h3>

            {/* Auspicious Muhurtham */}
            <p className="font-cormorant text-[13px] sm:text-[14px] text-[#6E593E] italic">
              Auspicious Wedding Ceremony
            </p>

            {/* Minimal Location Info */}
            <p className="font-cinzel text-[9.5px] sm:text-[10px] tracking-[0.2em] text-[#8C6D34] uppercase pt-1">
              Kalamandapam • Kuala Lumpur
            </p>
          </div>

          {/* Golden Scratch Overlay Canvas (Silky brushed gold, zero dots) */}
          <AnimatePresence>
            {!isRevealed && (
              <motion.canvas
                ref={canvasRef}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="absolute inset-0 w-full h-full cursor-pointer z-20"
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

