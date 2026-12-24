import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { ColorSwatch } from '../components/ColorSwatch';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const DressCodeSection: React.FC = () => {
  const { dressCode, assets } = weddingData;

  return (
    <section
      id="dress-code"
      className="relative z-30 w-full -mt-12 sm:-mt-16 pt-0 pb-0 overflow-visible select-none"
      aria-label="Dress Code"
    >
      {/* Cream base background matching DetailsSection, fading to transparent before bottom
          so the following candlelit photo can cleanly tuck under the burgundy paint splash */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 bg-[#F4E7DF]"
        style={{
          maskImage: 'linear-gradient(to bottom, black 50%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 80%)',
        }}
      />
      
      {/* Exact same subtle organic paper texture overlay as DetailsSection */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-multiply -z-10"
        style={{
          backgroundImage: `url(${assets.paperTexture})`,
          backgroundSize: '400px 400px',
          backgroundRepeat: 'repeat',
          maskImage: 'linear-gradient(to bottom, black 50%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 80%)',
        }}
      />

      {/* =========================================================================
          Main Burgundy Watercolor Paint Splash Container
          Spans full width responsively with NO side gaps
          ========================================================================= */}
      <div className="relative w-full min-h-[480px] sm:min-h-[540px] flex flex-col items-center justify-center pt-16 sm:pt-20 pb-14 sm:pb-18 px-4 sm:px-6">
        
        {/* Full-bleed isolated burgundy watercolor panel background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden -z-0">
          <img decoding="async"
            src="/invitation-8/assets/isolated-burgundy-watercolor-panel.webp"
            alt="Isolated Burgundy Watercolor Panel"
            className="w-full h-full object-cover object-center scale-x-[1.03] pointer-events-none select-none filter contrast-[1.03] brightness-[0.98] drop-shadow-[0_8px_20px_rgba(20,5,8,0.25)]"
            draggable={false}
          />
        </div>

        {/* =========================================================================
            Left Side Corner Bouquet Image (Watercolor Rose Corner Bouquet)
            - Tilted slightly towards the bottom-left (-rotate-6 to -rotate-8)
            - Shifted slightly further left (-left-3 sm:-left-5)
            - Overlaps on top of the section above (-top-16 sm:-top-20) instead of hiding under it
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.92 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-16 sm:-top-20 -left-3 sm:-left-5 w-[44%] sm:w-[38%] max-w-[225px] pointer-events-none z-30"
        >
          <img decoding="async"
            src="/invitation-8/assets/watercolor-rose-corner-bouquet.webp"
            alt="Watercolor Rose Corner Bouquet"
            className="w-full h-auto object-contain object-top-left drop-shadow-[0_6px_22px_rgba(0,0,0,0.38)] -rotate-6 sm:-rotate-8 origin-bottom-left"
            draggable={false}
          />
        </motion.div>

        {/* =========================================================================
            Centered Content matching the reference design exactly
            ========================================================================= */}
        <div className="relative z-20 max-w-lg mx-auto w-full text-center flex flex-col items-center pt-2 sm:pt-4">
          
          {/* Heading */}
          <RevealOnScroll className="flex flex-col items-center text-center">
            <h2 className="font-editorial text-[38px] sm:text-[46px] text-white font-normal leading-tight tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
              {dressCode.heading}
            </h2>
            <p className="mt-1 text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.28em] font-sans font-light text-white/85">
              {dressCode.subtitle}
            </p>
          </RevealOnScroll>

          {/* 4 Color Swatches in single elegant row */}
          <div className="w-full max-w-sm flex items-center justify-between sm:justify-center sm:gap-7 my-6 sm:my-8 px-2">
            {dressCode.colors.map((color, index) => (
              <ColorSwatch key={color.name} color={color} index={index} />
            ))}
          </div>

          {/* Dress Code Note matching reference text */}
          <RevealOnScroll delay={0.3} className="max-w-xs sm:max-w-sm px-2">
            <p className="text-[12px] sm:text-[13.5px] text-white/90 font-sans font-light leading-relaxed tracking-wide text-center drop-shadow-xs">
              We'd love to see you in formal attire that complements our special day.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default DressCodeSection;
