import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CountdownTimer: React.FC = () => {
  // Target: Saturday, 20 March 2027, 6:30 PM (Kuala Lumpur Time, UTC+8)
  const targetDate = new Date('2027-03-20T18:30:00+08:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Exact positions of the 4 boxes from Midnight Blue Save-the-Date Template (972 x 1619)
  const timerPods = [
    { label: 'DAYS', value: timeLeft.days, left: '11.6%', width: '17.4%' },
    { label: 'HOURS', value: timeLeft.hours, left: '31.0%', width: '17.4%' },
    { label: 'MINS', value: timeLeft.minutes, left: '49.9%', width: '17.4%' },
    { label: 'SECS', value: timeLeft.seconds, left: '69.4%', width: '17.4%' },
  ];

  return (
    <section
      id="countdown-section"
      className="relative w-full h-[100dvh] max-h-screen overflow-hidden select-none bg-[#030D1B] flex items-center justify-center"
    >
      {/* Wrapper strictly constrained to image aspect ratio and screen boundaries */}
      <div
        className="relative w-full flex items-center justify-center"
        style={{ maxWidth: 'min(440px, calc(100dvh * 0.6003))' }}
      >
        {/* Single Midnight Blue Save the Date Template Image (natural flow defines container size) */}
        <img
          src="/invitation-2/assets/midnight_blue_save_the_date.webp"
          alt="Save The Date - 20 March 2027"
          className="w-full h-auto block pointer-events-none"
        />

        {/* Dynamic 4 Countdown Timer Pods positioned inside the card's illustrated boxes */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {timerPods.map((pod, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: pod.left,
                width: pod.width,
                top: '66.0%',
                height: '12.0%',
              }}
              className="absolute flex flex-col items-center justify-center text-center"
            >
              {/* Dynamic Live Number with Warm Luminous Champagne Numerals */}
              <span className="font-cinzel text-[22px] min-[390px]:text-[26px] sm:text-[32px] font-bold text-[#F7EEDB] leading-none tabular-nums tracking-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                {String(pod.value).padStart(2, '0')}
              </span>

              {/* Shimmering Gold Uppercase Label */}
              <span className="font-cinzel text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#DFBE82] mt-1 sm:mt-1.5 leading-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
                {pod.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Seamless bottom fade into next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-b from-transparent to-[#030D1B] pointer-events-none z-[5]"
      />
    </section>
  );
};
