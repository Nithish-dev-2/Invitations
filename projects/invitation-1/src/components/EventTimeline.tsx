import React from 'react';
import { motion } from 'framer-motion';

export const EventTimeline: React.FC = () => {
  return (
    <section id="programme-section" className="relative w-full overflow-hidden select-none bg-[#FAF7F2]">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full aspect-[941/1672]"
      >
        {/* 1. Full-bleed Botanical Wedding Ceremony Timeline Background */}
        <img
          src="/invitation-1/assets/botanical_timeline_template.png"
          alt="Wedding Ceremony Events Programme"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* 2. ORDER OF EVENTS (Placed cleanly ABOVE the gold star line at Y ≈ 10.2%) */}
        <div className="absolute top-[10.2%] left-0 right-0 -translate-y-1/2 text-center px-6 pointer-events-none">
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#7A5E28] font-bold block"
          >
            ORDER OF EVENTS
          </motion.span>
        </div>

        {/* 3. Wedding Programme (Placed between gold star line and floral branch at Y ≈ 20.2%) */}
        <div className="absolute top-[20.2%] left-0 right-0 -translate-y-1/2 text-center px-6 pointer-events-none">
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-cormorant text-[26px] sm:text-[30px] font-normal text-[#243626] leading-none"
          >
            Wedding Programme
          </motion.h2>
        </div>

        {/* 4. Event 1: 10.00am - Guests arrive (Circle 1: Y ≈ 38.0%) */}
        <div className="absolute top-[38.0%] left-[37.5%] right-[6%] -translate-y-1/2 flex flex-col justify-center text-left pointer-events-none">
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="font-cinzel text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#8C6D34]"
          >
            10.00 am
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="font-cormorant text-[17.5px] sm:text-[19px] font-bold text-[#243626] leading-snug whitespace-nowrap pt-0.5"
          >
            Guests arrive
          </motion.h3>
        </div>

        {/* 5. Event 2: 10.30am - Wedding ceremony begins (Circle 2: Y ≈ 56.2%) */}
        <div className="absolute top-[56.2%] left-[37.5%] right-[6%] -translate-y-1/2 flex flex-col justify-center text-left pointer-events-none">
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="font-cinzel text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#8C6D34]"
          >
            10.30 am
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="font-cormorant text-[17.5px] sm:text-[19px] font-bold text-[#243626] leading-snug whitespace-nowrap pt-0.5"
          >
            Wedding ceremony begins
          </motion.h3>
        </div>

        {/* 6. Event 3: 12.00pm - Lunch (Circle 3: Y ≈ 75.9%) */}
        <div className="absolute top-[75.9%] left-[37.5%] right-[6%] -translate-y-1/2 flex flex-col justify-center text-left pointer-events-none">
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="font-cinzel text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-[#8C6D34]"
          >
            12.00 pm
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="font-cormorant text-[17.5px] sm:text-[19px] font-bold text-[#243626] leading-snug whitespace-nowrap pt-0.5"
          >
            Lunch
          </motion.h3>
        </div>

        {/* 6. Semantic Accessibility */}
        <div className="sr-only">
          <h2>Programme - Wedding Events</h2>
          <ul>
            <li>
              <h3>10.00am</h3>
              <p>Guests arrive</p>
            </li>
            <li>
              <h3>10.30am</h3>
              <p>Wedding ceremony begins</p>
            </li>
            <li>
              <h3>12.00pm</h3>
              <p>Lunch</p>
            </li>
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

