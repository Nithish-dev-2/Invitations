import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageSide: 'left' | 'right';
}

const receptionEvents: TimelineEvent[] = [
  {
    time: '6:30 PM',
    title: 'Grand Entrance',
    description: 'Welcome the newlywed couple with love, joy, and cheers.',
    image: '/invitation-10/assets/timeline/1.png',
    alt: 'Grand Entrance',
    imageSide: 'left',
  },
  {
    time: '7:00 PM',
    title: 'Cake Cutting',
    description: 'Raising a celebratory toast to eternal love, followed by cake cutting and first dance.',
    image: '/invitation-10/assets/timeline/2.png',
    alt: 'Cake Cutting',
    imageSide: 'right',
  },
  {
    time: '7:30 PM',
    title: 'Toast',
    description: 'Heartfelt words and blessings for a beautiful journey ahead.',
    image: '/invitation-10/assets/timeline/3.png',
    alt: 'Toast',
    imageSide: 'left',
  },
  {
    time: '8:00 PM',
    title: 'Dinner & Celebrations',
    description: 'Join us for a lavish festive dinner, lively music, joyful dancing, and unforgettable memories.',
    image: '/invitation-10/assets/timeline/4.png',
    alt: 'Dinner & Celebrations',
    imageSide: 'right',
  },
];

export const TimelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Track scroll progress along the timeline to move the single camellia flower down the line
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  // Calculate dynamic position and rotation of the moving camellia flower
  const flowerTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const flowerRotate = useTransform(scrollYProgress, [0, 1], [-25, 275]);
  const flowerScale = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.85, 1.15, 1.15, 0.85]);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      className="relative w-full py-16 sm:py-24 px-3 sm:px-5 bg-[#FBEADC] overflow-hidden select-none"
    >
      {/* Smooth continuous color transition: Top meets Venue at #FBEADC; Bottom meets RSVP at #FBEADC */}
      <div
        className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, #FBEADC 0%, rgba(251, 234, 220, 0.65) 50%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 sm:h-32 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(251, 234, 220, 0.65) 50%, #FBEADC 100%)',
        }}
      />

      {/* Delicate background illumination */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,234,220,0.45)_0%,_transparent_75%)] pointer-events-none" />

      {/* Top Header Section with Staggered Entrance */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto mb-10 sm:mb-14">
        {/* Calligraphy Title with Soft Scale & Blur Bloom */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(4px)', y: 22 }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="font-montecarlo text-5xl sm:text-6xl text-[#6E4924] leading-[1.08] tracking-wide drop-shadow-sm"
        >
          The Reception
        </motion.h2>

        {/* Minimal Central Star Divider with Expanding Lines */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex items-center justify-center gap-2.5 my-2"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/60 to-[#C69F54] origin-right"
          />
          <motion.span
            initial={{ rotate: -90, scale: 0 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-[#A5783E] text-[10px] leading-none"
          >
            ✦
          </motion.span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent via-[#C69F54]/60 to-[#C69F54] origin-left"
          />
        </motion.div>

        {/* Date & Location with Glide Up */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.22, ease: 'easeOut' }}
          className="font-cormorant text-base sm:text-lg text-[#5B3E26] font-semibold tracking-wide"
        >
          Monday, 7th June 2027
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10, letterSpacing: '0.16em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
          className="font-cormorant text-xs sm:text-[13px] uppercase text-[#8C6D4A] mt-1 font-medium"
        >
          Immaculate Heart of Mary Parish &bull; Scarborough
        </motion.p>
      </div>

      {/* Main Timeline Flow with Central Golden Spine */}
      <div ref={timelineRef} className="relative z-10 max-w-[480px] mx-auto">
        {/* Central Golden Spine Line with ScaleY Reveal */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ originY: 0 }}
          className="absolute left-1/2 -translate-x-1/2 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#C69F54]/30 via-[#D1A858] to-[#C69F54]/30"
        />

        {/* Top & Bottom Terminal Dots */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2 w-2 h-2 rounded-full bg-[#D1A858] shadow-xs z-10" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-2 h-2 rounded-full bg-[#D1A858] shadow-xs z-10" />

        {/* 🌸 THE SINGLE SCROLL-ANIMATED TRAVELING CAMELLIA FLOWER 🌸 */}
        <motion.div
          style={{
            top: flowerTop,
            rotate: flowerRotate,
            scale: flowerScale,
          }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none w-9 h-9 sm:w-11 sm:h-11"
        >
          {/* Subtle glowing halo aura */}
          <div className="absolute inset-0 rounded-full bg-[#FFDFD4]/50 blur-md pointer-events-none -z-10" />
          <img
            src="/invitation-10/assets/timeline/luminous-peach-and-pink-camellia-bloom.png"
            alt="Traveling Camellia Bloom"
            className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(235,140,110,0.55)]"
          />
        </motion.div>

        {/* 4 Alternating Timeline Event Rows with Directional Slide Entrances */}
        <div className="space-y-12 sm:space-y-16 relative">
          {receptionEvents.map((item, index) => {
            const isImageLeft = item.imageSide === 'left';

            return (
              <div
                key={item.title}
                className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 xs:gap-2.5 sm:gap-4"
              >
                {/* LEFT COLUMN: Animated from Left (x: -35 -> 0) */}
                <motion.div
                  initial={{ opacity: 0, x: -35, filter: 'blur(3px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center text-center px-0.5 sm:px-2"
                >
                  {isImageLeft ? (
                    /* Left Image with Floating Hover */
                    <motion.div
                      whileHover={{ scale: 1.06, y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="w-full flex items-center justify-center cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full max-w-[170px] xs:max-w-[190px] sm:max-w-[225px] h-auto object-contain drop-shadow-[0_8px_20px_rgba(150,110,60,0.14)] pointer-events-none"
                        loading="lazy"
                      />
                    </motion.div>
                  ) : (
                    /* Left Content (Clear, prominent MonteCarlo & Cormorant typography) */
                    <div className="w-full flex flex-col items-center justify-center">
                      <p className="font-cormorant font-semibold uppercase tracking-[0.24em] text-[#9E733B] text-xs sm:text-[13px]">
                        {item.time}
                      </p>
                      <div className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/55 to-transparent my-1 sm:my-1.5" />
                      <h3 className="font-montecarlo text-[28px] xs:text-[32px] sm:text-[36px] text-[#6E4924] leading-[1.12] my-0.5 drop-shadow-2xs">
                        {item.title}
                      </h3>
                      <p className="font-cormorant text-[12.5px] sm:text-[13.5px] text-[#6E4E30] leading-relaxed max-w-[160px] xs:max-w-[175px] sm:max-w-[200px] mt-1 font-normal">
                        {item.description}
                      </p>
                    </div>
                  )}
                </motion.div>

                {/* CENTER COLUMN: Golden Checkpoint Node with Spring Pop Ripple */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    type: 'spring',
                    stiffness: 350,
                    damping: 18,
                    delay: index * 0.08 + 0.1,
                  }}
                  className="relative flex flex-col items-center justify-center w-5 sm:w-7 shrink-0"
                >
                  <div className="relative z-10 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFFDF9] border-[1.5px] border-[#D1A858] flex items-center justify-center shadow-2xs">
                    <span className="w-1 h-1 rounded-full bg-[#9E733B]" />
                  </div>
                </motion.div>

                {/* RIGHT COLUMN: Animated from Right (x: 35 -> 0) */}
                <motion.div
                  initial={{ opacity: 0, x: 35, filter: 'blur(3px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center text-center px-0.5 sm:px-2"
                >
                  {!isImageLeft ? (
                    /* Right Image with Floating Hover */
                    <motion.div
                      whileHover={{ scale: 1.06, y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="w-full flex items-center justify-center cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full max-w-[170px] xs:max-w-[190px] sm:max-w-[225px] h-auto object-contain drop-shadow-[0_8px_20px_rgba(150,110,60,0.14)] pointer-events-none"
                        loading="lazy"
                      />
                    </motion.div>
                  ) : (
                    /* Right Content (Clear, prominent MonteCarlo & Cormorant typography) */
                    <div className="w-full flex flex-col items-center justify-center">
                      <p className="font-cormorant font-semibold uppercase tracking-[0.24em] text-[#9E733B] text-xs sm:text-[13px]">
                        {item.time}
                      </p>
                      <div className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent via-[#C69F54]/55 to-transparent my-1 sm:my-1.5" />
                      <h3 className="font-montecarlo text-[28px] xs:text-[32px] sm:text-[36px] text-[#6E4924] leading-[1.12] my-0.5 drop-shadow-2xs">
                        {item.title}
                      </h3>
                      <p className="font-cormorant text-[12.5px] sm:text-[13.5px] text-[#6E4E30] leading-relaxed max-w-[160px] xs:max-w-[175px] sm:max-w-[200px] mt-1 font-normal">
                        {item.description}
                      </p>
                    </div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
