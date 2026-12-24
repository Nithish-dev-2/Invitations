import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DETAILS } from '../weddingDetails';

const LAKESIDE_ART = '/invitation-22/assets/families/Quiet%20Lakeside%20Temple%20Reflections.webp';
const OM_MANDALA_EMBLEM = '/invitation-22/assets/families/Antique%20Gold%20Lotus%20Om%20Mandala.webp';

/**
 * Our Families section (`#invitation`) featuring the Quiet Lakeside Temple Reflections
 * artwork at its full native 851:1847 dimensions (100% width & height visible with zero cropping),
 * golden crescent Om lotus emblem, Denora script heading, family lineages, and soft top feather.
 */
export const ShoreInvitationSection: React.FC = () => {
  const reduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.78,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="invitation"
      aria-label="Our Families"
      className="relative z-30 -mt-6 w-full overflow-hidden bg-[#f2e2d2] text-[#5c162b]"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 24px, black 100%)',
      }}
    >
      {/* Native 851:1847 canvas ensures full width and height of the lakeside artwork remain visible without cropping */}
      <div className="relative aspect-[851/1847] w-full [container-type:size]">
        <motion.img
          src={LAKESIDE_ART}
          alt="Shiva and Parvathy sitting peacefully by a serene temple lake"
          initial={reduced ? false : { opacity: 0.88 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduced ? 0.01 : 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none block h-full w-full select-none object-fill"
        />

        {/* Subtle sunlit water shimmer over the lake reflection area */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.16, 0.32, 0.16] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 bottom-[16%] h-[18%] bg-gradient-to-b from-transparent via-[#fff4df]/35 to-transparent"
          />
        )}

        {/* Upper Sky Typography Stack anchored cleanly above the ~56% lakeside horizon */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center px-[6cqw] pt-[12.5%] text-center">
          {/* Top Golden Om Lotus Mandala Emblem */}
          <motion.div {...fadeUp(0)} aria-hidden="true" className="mb-[1.2cqw]">
            <img
              src={OM_MANDALA_EMBLEM}
              alt=""
              className="h-[15.5cqw] w-auto select-none object-contain drop-shadow-[0_2px_6px_rgba(148,104,48,0.22)]"
            />
          </motion.div>

          {/* Heading in Denora (same font as Welcome) */}
          <motion.h2
            {...fadeUp(0.08)}
            className="m-0 font-['Denora',_Georgia,_serif] text-[12.4cqw] font-normal leading-none tracking-[-0.02em] text-[#5c162b]"
          >
            Our Families
          </motion.h2>

          {/* Blessings Subheading */}
          <motion.p
            {...fadeUp(0.16)}
            className="m-0 mt-[1.8cqw] max-w-[74cqw] font-serif text-[4cqw] leading-[1.38] text-[#4e1a29]"
          >
            With the blessings of our elders
            <br />
            and the love of our families
          </motion.p>

          {/* Groom's Parents */}
          <motion.div {...fadeUp(0.24)} className="mt-[5.8cqw] flex flex-col items-center">
            <p className="m-0 font-serif text-[3.1cqw] font-medium uppercase tracking-[0.22em] text-[#52212f]">
              {WEDDING_DETAILS.couple.groomName.toUpperCase()}, {WEDDING_DETAILS.parents.groom.role.toUpperCase()}
            </p>
            <p className="m-0 mt-[1.4cqw] font-['Playfair_Display',_Cormorant_Garamond,_Georgia,_serif] text-[6.8cqw] font-semibold leading-tight text-[#5c162b]">
              {WEDDING_DETAILS.parents.groom.names}
            </p>
          </motion.div>

          {/* Gold Ornamental Divider */}
          <motion.div
            {...fadeUp(0.3)}
            aria-hidden="true"
            className="my-[3.8cqw] flex items-center justify-center gap-2.5"
          >
            <span className="h-[1.5px] w-[11cqw] bg-gradient-to-r from-transparent to-[#b8843f]" />
            <svg viewBox="0 0 18 18" className="h-[3.5cqw] w-[3.5cqw] text-[#b8843f]" fill="currentColor">
              <path d="M9 0L11.4 6.6L18 9L11.4 11.4L9 18L6.6 11.4L0 9L6.6 6.6L9 0Z" />
            </svg>
            <span className="h-[1.5px] w-[11cqw] bg-gradient-to-l from-transparent to-[#b8843f]" />
          </motion.div>

          {/* Bride's Parents */}
          <motion.div {...fadeUp(0.36)} className="flex flex-col items-center">
            <p className="m-0 font-serif text-[3.1cqw] font-medium uppercase tracking-[0.22em] text-[#52212f]">
              {WEDDING_DETAILS.couple.brideName.toUpperCase()}, {WEDDING_DETAILS.parents.bride.role.toUpperCase()}
            </p>
            <p className="m-0 mt-[1.4cqw] font-['Playfair_Display',_Cormorant_Garamond,_Georgia,_serif] text-[6.8cqw] font-semibold leading-tight text-[#5c162b]">
              {WEDDING_DETAILS.parents.bride.names}
            </p>
          </motion.div>

          {/* Closing Warm Welcome Line */}
          <motion.p
            {...fadeUp(0.44)}
            className="m-0 mt-[5.5cqw] font-serif text-[4.55cqw] italic leading-[1.36] text-[#5c162b]"
          >
            Together, we welcome you
            <br />
            to our wedding.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
