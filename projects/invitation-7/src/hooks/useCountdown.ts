import { useState, useEffect } from 'react';

export interface CountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMs: number;
  isComplete: boolean;
}

/**
 * Preview wedding date: 24th April 2027 at 00:00:00 IST (+05:30)
 * Note: Ceremony time and timezone to be confirmed by the couple.
 */
export const DEFAULT_WEDDING_DATETIME = '2027-04-24T00:00:00+05:30';

function calculateTimeLeft(targetIsoDate: string): CountdownTime {
  const target = new Date(targetIsoDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    totalMs: diff,
    isComplete: diff <= 0,
  };
}

export function useCountdown(targetIsoDate: string = DEFAULT_WEDDING_DATETIME): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(() => calculateTimeLeft(targetIsoDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetIsoDate));

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIsoDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetIsoDate]);

  return timeLeft;
}
