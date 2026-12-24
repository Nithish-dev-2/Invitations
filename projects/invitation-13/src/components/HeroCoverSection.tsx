import React, { useEffect, useState } from 'react';

interface HeroCoverSectionProps { isVisible?: boolean; }

const getTimeLeft = () => {
  const remaining = Math.max(0, new Date('2026-12-13T10:00:00+05:30').getTime() - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining % 86_400_000) / 3_600_000),
    minutes: Math.floor((remaining % 3_600_000) / 60_000),
    seconds: Math.floor((remaining % 60_000) / 1_000),
  };
};

const HeroCountdown: React.FC<{ isVisible: boolean }> = ({ isVisible }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <div
      className={`hero-v2__countdown-wrap hero-v2__reveal hero-v2__reveal--countdown w-full max-w-[340px] mx-auto mt-9 sm:mt-11 px-2 py-3.5 grid grid-cols-4 items-center divide-x divide-[#A97A47]/30 relative z-10${
        isVisible ? ' is-visible' : ''
      }`}
      style={{ '--hero-reveal-delay': '1080ms' } as React.CSSProperties}
    >
      {timeUnits.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center justify-center px-1 text-center">
          <span className="font-['Bodoni_Moda',serif] text-[32px] sm:text-[38px] font-medium leading-none tracking-tight text-[#381E12] tabular-nums">
            {String(value).padStart(2, '0')}
          </span>
          <span className="mt-2 font-['Cinzel',serif] text-[8px] sm:text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#8C6239] leading-tight">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export const HeroCoverSection: React.FC<HeroCoverSectionProps> = ({ isVisible = true }) => {
  return (
    <section className="invitation-hero hero-v2" aria-label="Wedding invitation for Aathi Rakesh R and K Lalitha Sruthi">
      <picture>
        <source media="(min-width: 900px)" srcSet="/invitation-13/hero-open-temple-desktop-v2.webp" />
        <img
          src="/invitation-13/hero-open-temple-mobile-v5.webp"
          alt=""
          aria-hidden="true"
          className="invitation-hero__photo"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </picture>

      <div className="hero-v2__shade" aria-hidden="true" />
      <div className="hero-v2__petals" aria-hidden="true">
        {['8%','19%','31%','47%','63%','78%','91%'].map((left, index) => (
          <i key={left} style={{ left, animationDelay: `${-index * 1.7}s`, animationDuration: `${9 + index}s` }} />
        ))}
      </div>

      <div className="hero-v2__content">
        <p
          className={`hero-v2__eyebrow hero-v2__reveal hero-v2__reveal--quote${isVisible ? ' is-visible' : ''}`}
          style={{ '--hero-reveal-delay': '100ms' } as React.CSSProperties}
        >
          <span>“Two hearts found their way</span><br />
          <span>to each other, and from this moment on,</span><br />
          <span>every road leads home.”</span>
        </p>

        <div
          className={`hero-v2__flourish hero-v2__reveal hero-v2__reveal--flourish${isVisible ? ' is-visible' : ''}`}
          aria-hidden="true"
          style={{ '--hero-reveal-delay': '280ms' } as React.CSSProperties}
        >
          <span />✦<span />
        </div>

        <div className="hero-v2__names">
          <h1
            className={`hero-v2__reveal hero-v2__reveal--name${isVisible ? ' is-visible' : ''}`}
            style={{ '--hero-reveal-delay': '460ms' } as React.CSSProperties}
          >
            Aathi Rakesh
          </h1>
          <div
            className={`hero-v2__weds hero-v2__reveal hero-v2__reveal--weds${isVisible ? ' is-visible' : ''}`}
            style={{ '--hero-reveal-delay': '680ms' } as React.CSSProperties}
          >
            Weds
          </div>
          <h2
            className={`hero-v2__reveal hero-v2__reveal--name${isVisible ? ' is-visible' : ''}`}
            style={{ '--hero-reveal-delay': '880ms' } as React.CSSProperties}
          >
            Lalitha Sruthi
          </h2>
        </div>

        <HeroCountdown isVisible={isVisible} />

      </div>

      <div
        className={`hero-v2__scroll hero-v2__reveal hero-v2__reveal--scroll${isVisible ? ' is-visible' : ''}`}
        style={{ '--hero-reveal-delay': '1320ms' } as React.CSSProperties}
      >
        <span>Discover our celebration</span><i aria-hidden="true" />
      </div>

      {/* Seamless bottom blend into Grateful Hearts (WeddingScheduleSection) */}
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-b from-transparent via-[#1a0307]/50 to-[#1a0307] pointer-events-none z-1" aria-hidden="true" />
    </section>
  );
};
