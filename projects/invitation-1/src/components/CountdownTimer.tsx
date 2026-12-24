import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CountdownTimer: React.FC = () => {
  // Target: 17 March 2027, 10:00 AM (Kuala Lumpur Time, UTC+8)
  const targetDate = new Date('2027-03-17T10:00:00+08:00').getTime();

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

  // Exact positions of the 4 boxes from Botanical Wedding Save The Date Card (941 x 1672)
  const timerPods = [
    { label: 'DAYS', value: timeLeft.days, left: '10.6%', width: '18.4%' },
    { label: 'HOURS', value: timeLeft.hours, left: '30.9%', width: '18.3%' },
    { label: 'MINS', value: timeLeft.minutes, left: '51.1%', width: '18.3%' },
    { label: 'SECS', value: timeLeft.seconds, left: '71.4%', width: '18.3%' },
  ];

  return (
    <section id="countdown-section" className="relative w-full overflow-hidden select-none bg-[#FAF7F2]">
      <div className="relative w-full aspect-[941/1672]">
        {/* 1. Full-bleed Botanical Gold Template Background (WebP) */}
        <img
          src="/invitation-1/assets/botanical_gold_template.webp"
          alt="Botanical Gold Save The Date"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* 2. Dynamic 4 Countdown Timer Pods (Positioned Exactly Inside the 4 Template Boxes) */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {timerPods.map((pod, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.75, delay: 0.15 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: pod.left,
                width: pod.width,
                top: '59.3%',
                height: '15.7%',
              }}
              className="absolute flex flex-col items-center justify-center pt-2 sm:pt-2.5"
            >
              {/* Dynamic Live Number with Regal Serif Numerals */}
              <span className="font-cinzel text-[27px] sm:text-[35px] font-bold text-[#203121] leading-none tabular-nums tracking-normal drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]">
                {String(pod.value).padStart(2, '0')}
              </span>

              {/* Gold Uppercase Label */}
              <span className="font-cinzel text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7E663B] mt-1.5 sm:mt-2 leading-none drop-shadow-xs">
                {pod.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


