import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface LetterPostcardContentProps {
  eyebrow: string;
  titlePrimary: string;
  titleJoiner: string;
  titleSecondary: string;
  messageLines: string[];
  groomName: string;
  brideName: string;
  onReplay?: () => void;
}

/**
 * Typography and animated quill/ornament layers aligned inside the 3 zones of the vintage parchment:
 * - Zone 1 (24.9%..31.9%): "TO OUR DEAREST" + "Family & Friends" strictly between red lotus & 1st gold divider
 * - Zone 2 (34.4%..49.2%): 5-line heartfelt invitation message between 1st & 2nd gold lotus dividers
 * - Zone 3 (52.3%..59.2%): Upright crimson "Karthik" & "Meera" joined by antique gold italic "&"
 */
export const LetterPostcardContent: React.FC<LetterPostcardContentProps> = ({
  eyebrow,
  titlePrimary,
  titleJoiner,
  titleSecondary,
  messageLines,
  groomName,
  brideName,
  onReplay,
}) => {
  const [pulseCount, setPulseCount] = useState(0);

  const handleCardTap = () => {
    setPulseCount((prev) => prev + 1);
    onReplay?.();
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Top painted red & green lotus aura (49.90%, 22.36%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '49.90%', top: '22.36%', width: '15%', aspectRatio: '1 / 1' }}
      >
        <div
          data-letter-top-ornament
          className="h-full w-full rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 224, 140, 0.72) 0%, rgba(235, 118, 66, 0.24) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Zone 1: Cleanly below top red lotus (24.73%) and above 1st gold lotus divider (32.08%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center px-[13cqw] text-center"
        style={{ top: '24.6%', bottom: '68.6%' }}
      >
        <p
          data-letter-eyebrow
          className="font-['Playfair_Display',Georgia,serif] text-[2.65cqw] font-bold uppercase leading-none tracking-[0.22em] text-[#37441c]"
        >
          {eyebrow}
        </p>

        <h2 className="couple-name-yeseva mt-[0.8cqw] flex items-baseline justify-center gap-[1.0cqw] whitespace-nowrap text-[5.1cqw] leading-none tracking-[-0.015em] text-[#86170b]">
          <span data-letter-title-part className="inline-block">
            {titlePrimary}
          </span>
          <span data-letter-title-part className="inline-block">
            {titleJoiner}
          </span>
          <span data-letter-title-part className="inline-block">
            {titleSecondary}
          </span>
        </h2>
      </div>

      {/* 1st diamond/lotus divider golden filigree glint (x=49.95%, y=32.89%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '49.95%', top: '32.89%', width: '44%', height: '0.45cqw' }}
      >
        <div
          data-letter-divider-glint="1"
          className="h-full w-full origin-center rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 220, 122, 0.85) 35%, rgba(255, 248, 206, 0.95) 50%, rgba(255, 220, 122, 0.85) 65%, transparent 100%)',
          }}
        />
      </div>

      {/* Zone 2: Cleanly between 1st gold lotus divider (33.69%) and 2nd gold lotus divider (49.88%) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center px-[14cqw] text-center"
        style={{ top: '34.4%', bottom: '50.8%' }}
      >
        <p className="font-['Playfair_Display',Georgia,serif] text-[3.45cqw] font-semibold italic leading-[1.34] tracking-[0.004em] text-[#3b471e]">
          {messageLines.map((line) => (
            <span key={line} data-letter-line className="block">
              <span className="relative inline-block">
                <span data-letter-line-ink className="inline-block">
                  {line}
                </span>
                <span
                  data-letter-line-sheen
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-[-12%] left-0 w-[26%] rounded-full opacity-0 mix-blend-screen"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255, 240, 185, 0.72) 50%, transparent 100%)',
                  }}
                />
                <span
                  data-letter-quill-dot
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-0 h-[1.55cqw] w-[1.55cqw] rounded-full opacity-0"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,253,234,1) 0%, rgba(255,212,102,0.95) 42%, rgba(204,116,24,0) 100%)',
                    boxShadow: '0 0 10px 3px rgba(255, 206, 86, 0.78)',
                  }}
                />
              </span>
            </span>
          ))}
        </p>
      </div>

      {/* 2nd gold lotus divider filigree glint (x=50.04%, y=50.84%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '50.04%', top: '50.84%', width: '44%', height: '0.45cqw' }}
      >
        <div
          data-letter-divider-glint="2"
          className="h-full w-full origin-center rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 220, 122, 0.85) 35%, rgba(255, 248, 206, 0.95) 50%, rgba(255, 220, 122, 0.85) 65%, transparent 100%)',
          }}
        />
      </div>

      {/* Zone 3: Cleanly below 2nd gold lotus divider (51.79%) and above bottom jasmine cluster */}
      <div
        className="absolute inset-x-0 flex items-center justify-center pr-[15cqw] pl-[12cqw] text-center"
        style={{ top: '52.2%', bottom: '40.8%' }}
      >
        <p className="couple-name-yeseva relative inline-block whitespace-nowrap text-[6.35cqw] leading-none tracking-[-0.015em] text-[#86170b]">
          <span data-letter-names className="inline-flex items-baseline justify-center gap-[1.1cqw]">
            <span>{groomName}</span>
            <span className="text-[#b88428]">&amp;</span>
            <span>{brideName}</span>
          </span>
          <span
            data-letter-sign-quill
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 h-[2.1cqw] w-[2.1cqw] rounded-full opacity-0"
            style={{
              background:
                'radial-gradient(circle, rgba(255,254,236,1) 0%, rgba(255,204,92,0.95) 42%, rgba(202,94,28,0) 100%)',
              boxShadow: '0 0 12px 4px rgba(255, 198, 72, 0.82)',
            }}
          />
        </p>
      </div>

      {/* 2nd lotus divider aura (50.04%, 50.84%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '50.04%', top: '50.84%', width: '16%', aspectRatio: '1 / 1' }}
      >
        <div
          data-letter-bot-ornament
          className="h-full w-full rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 228, 150, 0.78) 0%, rgba(226, 120, 56, 0.25) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Bottom-right jasmine bouquet warm gleam (82.0%, 57.5%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '82.0%', top: '57.5%', width: '16%', aspectRatio: '1 / 1' }}
      >
        <div
          data-letter-jasmine-gleam
          className="h-full w-full rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 248, 212, 0.72) 0%, rgba(255, 222, 138, 0.24) 48%, transparent 76%)',
          }}
        />
      </div>

      {/* Framer Motion tap ripple centered over 2nd lotus when replayed */}
      {pulseCount > 0 && (
        <motion.span
          key={pulseCount}
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0.75 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a8551f]/50"
          style={{ left: '50.04%', top: '50.84%', width: '12%', aspectRatio: '1 / 1' }}
        />
      )}

      {/* Tactile transparent tap zone over the parchment to gracefully replay the handwritten shimmer */}
      {onReplay && (
        <button
          type="button"
          onClick={handleCardTap}
          aria-label="Replay handwritten wedding letter reveal"
          className="pointer-events-auto absolute cursor-pointer touch-pan-y rounded-lg border-0 bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a8551f]/60"
          style={{ top: '16%', bottom: '39%', left: '11%', right: '11%' }}
        />
      )}
    </div>
  );
};
