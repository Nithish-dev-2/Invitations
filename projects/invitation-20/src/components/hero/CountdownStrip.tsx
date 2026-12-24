import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CountdownStripProps {
  targetDateISO: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetMs: number): TimeRemaining {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Live 4-unit wedding countdown positioned inside the bottom forest-green band (88.1%..100%).
 * Styled with bold Playfair Display cream numerals, tracked unit labels, and warm gold vertical rules.
 */
export const CountdownStrip: React.FC<CountdownStripProps> = ({ targetDateISO }) => {
  const targetMs = new Date(targetDateISO).getTime();
  const [remaining, setRemaining] = useState<TimeRemaining>(() => getTimeRemaining(targetMs));

  useEffect(() => {
    setRemaining(getTimeRemaining(targetMs));
    const timer = window.setInterval(() => {
      setRemaining(getTimeRemaining(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    { label: 'DAYS', value: pad2(remaining.days) },
    { label: 'HOURS', value: pad2(remaining.hours) },
    { label: 'MINUTES', value: pad2(remaining.minutes) },
    { label: 'SECONDS', value: pad2(remaining.seconds) },
  ];

  return (
    <div
      data-hero-countdown
      aria-label={`Wedding countdown: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`}
      className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center px-[4.2cqw] pb-[0.8cqw] select-none"
      style={{ top: '88.1%' }}
    >
      <div className="grid w-full grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center">
        {units.map((unit, index) => (
          <React.Fragment key={unit.label}>
            <div data-countdown-unit className="flex flex-col items-center justify-center text-center">
              <div className="relative flex h-[7.8cqw] items-center justify-center overflow-hidden">
                <motion.span
                  key={unit.value}
                  initial={{ y: 3, opacity: 0.65 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="font-['Playfair_Display',Georgia,serif] text-[7.3cqw] font-bold leading-none lining-nums tabular-nums text-[#f5eac2]"
                >
                  {unit.value}
                </motion.span>
              </div>
              <span className="mt-[1.25cqw] font-['Playfair_Display',Georgia,serif] text-[2.4cqw] font-bold uppercase leading-none tracking-[0.18em] text-[#efe2b5]">
                {unit.label}
              </span>
            </div>

            {index < units.length - 1 && (
              <span
                data-countdown-divider
                aria-hidden="true"
                className="mx-auto h-[10.8cqw] w-[1.5px]"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(201, 162, 74, 0.25) 0%, rgba(201, 162, 74, 0.85) 20%, rgba(201, 162, 74, 0.85) 80%, rgba(201, 162, 74, 0.25) 100%)',
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
