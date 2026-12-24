import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Gift, Copy, Check, Percent } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

export const ScratchPrivilegeCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isScratched, setIsScratched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Draw rich metallic gold foil texture
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E5C158');
    grad.addColorStop(0.3, '#F9EBAE');
    grad.addColorStop(0.5, '#C5A059');
    grad.addColorStop(0.7, '#D4AF37');
    grad.addColorStop(1, '#9B7423');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Add noise / shimmer specks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let i = 0; i < 600; i++) {
      const rx = Math.random() * width;
      const ry = Math.random() * height;
      ctx.fillRect(rx, ry, Math.random() * 2 + 1, Math.random() * 2 + 1);
    }

    // Border inner line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Golden scratch prompt text
    ctx.fillStyle = '#102C23';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH WITH FINGER OR MOUSE ✨', width / 2, height / 2 - 12);

    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = '#2C4A3E';
    ctx.fillText('TO REVEAL OPENING VIP PRIVILEGE', width / 2, height / 2 + 10);

    ctx.font = '9px system-ui, sans-serif';
    ctx.fillStyle = '#4E6A5E';
    ctx.fillText('Exclusively for Registered Guests', width / 2, height / 2 + 28);
  }, []);

  const handleScratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (isScratched) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    // Check scratched pixel ratio periodically
    checkScratchedPercent();
  };

  const checkScratchedPercent = () => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imgData.data;
      let transparentCount = 0;

      // Sample every 16th pixel (stride 64) for performance
      for (let i = 3; i < pixels.length; i += 64) {
        if (pixels[i] === 0) {
          transparentCount++;
        }
      }

      const totalSampled = pixels.length / 64;
      const percent = (transparentCount / totalSampled) * 100;
      setScratchPercent(Math.round(percent));

      if (percent > 38 && !isScratched) {
        setIsScratched(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#102C23', '#F3E5AB'],
        });
      }
    } catch {
      // Ignore security or canvas read errors
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(EVENT_DATA.vipCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative w-full px-4 sm:px-6 py-10 bg-[#0E1F18] text-[#FAF6EF] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-md mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16382C] border border-[#D4AF37]/40 mb-3">
          <Gift className="w-3.5 h-3.5 text-[#F3E5AB]" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3E5AB] font-semibold">
            Inaugural Mystery Perk
          </span>
        </div>

        <h2 className="font-cinzel text-2xl sm:text-3xl text-gold-gradient font-light">
          Scratch to Reveal
        </h2>
        <p className="text-xs text-[#A8BEB2] mt-1 font-light">
          Your complimentary Grand Opening gift voucher &amp; VIP privilege
        </p>

        {/* Scratch Card Outer Wrapper */}
        <div className="relative mt-6 w-full aspect-[16/9] sm:aspect-[16/8.5] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-[0_12px_40px_rgba(0,0,0,0.7)] bg-[#122A21] select-none">
          {/* UNDERNEATH: The Secret VIP Voucher Card */}
          <div className="absolute inset-0 p-5 flex flex-col justify-between items-center text-center bg-gradient-to-br from-[#122E23] via-[#0E241C] to-[#0A1A14]">
            {/* Top Badge */}
            <div className="flex items-center justify-between w-full border-b border-[#D4AF37]/30 pb-2">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                ★ VIP PRIVILEGE PASS
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#A8BEB2]">
                VALID: LAUNCH WEEKEND
              </span>
            </div>

            {/* Revealed Offer */}
            <div className="my-auto">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#F3E5AB] font-medium mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>25% OFF STOREWIDE + BESPOKE GIFT BOX</span>
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <p className="text-[10.5px] text-[#CBDAD2] max-w-[280px] mx-auto leading-tight">
                Applicable on all debut fashion pieces, artisan candles &amp; custom perfumery.
              </p>

              {/* VIP Code Pill */}
              <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#07130E] border border-[#D4AF37] shadow-inner">
                <span className="font-cinzel text-xs font-bold tracking-widest text-[#F3E5AB]">
                  {EVENT_DATA.vipCode}
                </span>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-1 text-[9.5px] uppercase tracking-wider text-[#D4AF37] hover:text-[#FFF] ml-1 transition-colors cursor-pointer"
                  title="Copy VIP Code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="text-[8.5px] text-[#7B9487] w-full border-t border-[#D4AF37]/20 pt-1.5">
              Present this pass or code at checkout on Nov 14–15, 2026.
            </div>
          </div>

          {/* OVERLAY: Interactive HTML5 Scratch Canvas */}
          <canvas
            ref={canvasRef}
            width={400}
            height={210}
            onMouseMove={(e) => {
              if (e.buttons === 1) handleScratch(e);
            }}
            onTouchMove={handleScratch}
            className={`scratch-canvas absolute inset-0 w-full h-full transition-opacity duration-700 ${
              isScratched ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        {/* Progress or Quick Reveal Button */}
        {!isScratched && (
          <div className="mt-3 flex items-center justify-between text-xs text-[#8EA699]">
            <span className="text-[10px]">Scratched: {scratchPercent}%</span>
            <button
              onClick={() => {
                setIsScratched(true);
                confetti({
                  particleCount: 80,
                  spread: 60,
                  colors: ['#D4AF37', '#FAF6EF'],
                });
              }}
              className="text-[10px] text-[#D4AF37] hover:underline cursor-pointer"
            >
              Skip scratch &amp; reveal now →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
