import React from 'react';
import type { RefObject } from 'react';
import { motion } from 'framer-motion';

export interface HeroTypographyProps {
  groomName: string;
  brideName: string;
  assetsReady: boolean;
  uiScrollRef: RefObject<HTMLDivElement | null>;
  uiTiltRef: RefObject<HTMLDivElement | null>;
  prefersReducedMotion: boolean;
}

/**
 * Sky Typography Plane (z-[18]): Dark forest green (#294B27) editorial heading & ChristmasAngely calligraphy.
 * Sits in front of Sky (z-10) & Clouds (z-[15]), and directly behind Temple (z-20) so the rising gopuram
 * naturally overlaps and tucks the couple names behind its golden sandstone spire as you scroll.
 */
export const HeroTypography: React.FC<HeroTypographyProps> = ({
  groomName,
  brideName,
  assetsReady,
  uiScrollRef,
  uiTiltRef,
  prefersReducedMotion,
}) => (
  <div className="pointer-events-none absolute left-1/2 top-[24%] z-[18] w-[90%] max-w-[390px] -translate-x-1/2">
    <div ref={uiScrollRef} className="will-change-[transform,opacity]">
      <div
        ref={uiTiltRef}
        className="relative flex w-full flex-col items-center text-center will-change-transform"
      >
        <div className="temple-names-sky-float relative flex w-full flex-col items-center">
          {/* WEDDING INVITATION crystallizing softly out of morning sky mist */}
          <motion.p
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, letterSpacing: '0.44em', filter: 'blur(5px)' }
            }
            animate={
              assetsReady
                ? { opacity: 1, y: 0, letterSpacing: '0.28em', filter: 'blur(0px)' }
                : undefined
            }
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="temple-hero-title-shadow m-0 font-[family-name:var(--font-serif-editorial)] text-[clamp(12px,3.4cqw,14.5px)] font-semibold uppercase text-[#294B27] will-change-[transform,opacity,filter]"
          >
            Wedding Invitation
          </motion.p>

          {/* Opposing breeze glide & mist reveal on ChristmasAngely calligraphy with generous vertical height */}
          <h1 className="temple-hero-names-shadow m-0 mt-[clamp(18px,4.8cqw,26px)] flex flex-col items-center gap-[clamp(8px,2.2cqw,14px)] px-4 font-[family-name:var(--font-angely)] text-[clamp(48px,14.8cqw,64px)] font-normal leading-[1.28] tracking-normal text-[#294B27]">
            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: -24, y: 14, rotate: -2.4, scale: 0.94, filter: 'blur(6px)' }
              }
              animate={
                assetsReady
                  ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }
                  : undefined
              }
              transition={{ duration: 0.92, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block whitespace-nowrap will-change-[transform,opacity,filter]"
            >
              {groomName}{' '}
              <motion.span
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.65, rotate: -14, filter: 'blur(4px)' }
                }
                animate={
                  assetsReady
                    ? { opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }
                    : undefined
                }
                transition={{ duration: 0.78, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-[0.84em] text-[#294B27]/90 will-change-[transform,opacity,filter]"
              >
                &amp;
              </motion.span>
            </motion.span>

            <motion.span
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: 24, y: 16, rotate: 2.4, scale: 0.94, filter: 'blur(6px)' }
              }
              animate={
                assetsReady
                  ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }
                  : undefined
              }
              transition={{ duration: 0.92, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block whitespace-nowrap will-change-[transform,opacity,filter]"
            >
              {brideName}
            </motion.span>
          </h1>
        </div>
      </div>
    </div>
  </div>
);
