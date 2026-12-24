import React from 'react';
import { motion } from 'framer-motion';

interface EventItem {
  time: string;
  title: string;
  stampSrc: string;
  stampAlt: string;
  stampStyle: {
    left: string;
    top: string;
    width: string;
  };
  textStyle: {
    left: string;
    top: string;
    width: string;
  };
}

export const ScheduleSection: React.FC = () => {
  const events: EventItem[] = [
    {
      time: '6:30 PM',
      title: 'Welcome Drinks',
      stampSrc: '/invitation-2/assets/cocktail-stamp.webp',
      stampAlt: 'Vintage postage stamp with two cocktail glasses at twilight overlooking the sea',
      stampStyle: { left: '8.0%', top: '21.0%', width: '33.5%' },
      textStyle: { left: '45.5%', top: '24.5%', width: '46.5%' },
    },
    {
      time: '7:00 PM',
      title: 'Guests To Be Seated',
      stampSrc: '/invitation-2/assets/dinner-stamp.webp',
      stampAlt: 'Vintage postage stamp with candlelit dinner reception table setting and flowers',
      stampStyle: { left: '58.5%', top: '41.5%', width: '33.5%' },
      textStyle: { left: '11.5%', top: '45.0%', width: '45.0%' },
    },
    {
      time: '7:15 PM',
      title: 'Bride & Groom Entrance',
      stampSrc: '/invitation-2/assets/cake-stamp.webp',
      stampAlt: 'Vintage postage stamp with multi-tier floral wedding cake and champagne toast',
      stampStyle: { left: '8.0%', top: '62.0%', width: '33.5%' },
      textStyle: { left: '56.0%', top: '65.5%', width: '40.5%' },
    },
  ];

  return (
    <section
      id="schedule-section"
      aria-labelledby="schedule-heading"
      className="relative w-full select-none overflow-hidden bg-[#030D1B] flex items-center justify-center"
    >
      {/* Container displaying the full background image at its natural aspect ratio */}
      <div
        className="@container relative w-full max-w-[430px] sm:max-w-[460px] mx-auto flex items-center justify-center"
      >
        {/* Background Decorative Layer: Elegant Navy Gold Floral Itinerary Background */}
        <img
          src="/invitation-2/assets/navy_gold_itinerary_bg.webp"
          alt="Elegant Navy Gold Floral Itinerary Background"
          width={941}
          height={1672}
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* ================= ITINERARY CONTENT LAYER (nudged down slightly) ================= */}
        <div className="absolute inset-0 w-full h-full pointer-events-none translate-y-[1.8%] sm:translate-y-[2%]">
          {/* ================= HEADER SECTION ================= */}
          <header className="absolute inset-0 z-10 pointer-events-none text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="absolute top-[12.2%] sm:top-[12.6%] inset-x-0"
            >
              <h2
                id="schedule-heading"
                className="font-cormorant text-[clamp(26px,7.4cqw,34px)] font-bold text-[#F7EEDB] leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
              >
                Evening Itinerary
              </h2>
            </motion.div>
          </header>

          {/* ================= SEMANTIC CHRONOLOGICAL ITINERARY ================= */}
          <ol className="absolute inset-0 w-full h-full list-none p-0 m-0 z-10 pointer-events-none">
            {events.map((event, index) => (
              <li key={event.time}>
                {/* Postage Stamp Illustration with Reveal & Gentle Float */}
                <motion.div
                  className="absolute z-10 pointer-events-auto"
                  style={{
                    left: event.stampStyle.left,
                    top: event.stampStyle.top,
                    width: event.stampStyle.width,
                  }}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.04 }}
                >
                  <motion.div
                    animate={{
                      y: [0, -2.5, 0],
                    }}
                    transition={{
                      duration: 4.5 + index * 0.5,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: index * 0.4,
                    }}
                  >
                    <img
                      src={event.stampSrc}
                      alt={event.stampAlt}
                      width={1254}
                      height={1254}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      className="w-full h-auto aspect-square object-contain drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)] select-none"
                    />
                  </motion.div>
                </motion.div>

                {/* Event Content Text */}
                <motion.div
                  className="absolute z-10 flex flex-col items-start text-left pointer-events-auto"
                  style={{
                    left: event.textStyle.left,
                    top: event.textStyle.top,
                    width: event.textStyle.width,
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Time Capsule Badge */}
                  <time
                    dateTime={event.time}
                    className="min-w-[82px] sm:min-w-[90px] px-[clamp(12px,3.1cqw,17px)] py-[clamp(3px,0.8cqw,5px)] rounded-full bg-[#DFBE82]/20 text-[#F7EEDB] border border-[#DFBE82]/50 font-montserrat font-semibold text-[clamp(10.5px,2.9cqw,13px)] tracking-wide shadow-xs inline-flex items-center justify-center leading-normal backdrop-blur-xs text-center"
                  >
                    {event.time}
                  </time>

                  {/* Event Title */}
                  <h3 className="font-cormorant font-bold text-[#F8F4EE] text-[clamp(17px,4.8cqw,23px)] leading-[1.15] tracking-tight mt-[clamp(5px,1.2cqw,7px)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                    {event.title}
                  </h3>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
