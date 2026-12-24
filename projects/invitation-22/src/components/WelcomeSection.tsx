import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WELCOME_ASSETS = {
  bg: '/invitation-22/assets/welcome/Soft%20warm%20beige%20background%20plate.webp',
  ribbon: '/invitation-22/assets/welcome/Maroon%20Silk%20Ribbon%20with%20Gold%20Floral%20Embroidery.webp',
  finalHold: '/invitation-22/assets/welcome/divine-mehndi-handshake.webp',
};

export const WelcomeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const ribbonRef = useRef<HTMLImageElement | null>(null);
  const finalHoldRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const namesRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = WELCOME_ASSETS.finalHold;

    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const copyLines = copyRef.current ? Array.from(copyRef.current.children) : [];

      if (prefersReduced) {
        gsap.set(
          [titleRef.current, ribbonRef.current, finalHoldRef.current, ...copyLines, namesRef.current],
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
          }
        );
        return;
      }

      gsap.set(titleRef.current, { opacity: 0, y: 24 });
      gsap.set(ribbonRef.current, { clipPath: 'inset(0% 0% 0% 100%)', opacity: 1 });
      gsap.set(finalHoldRef.current, { opacity: 0, scale: 0.97 });
      gsap.set(copyLines, { opacity: 0, y: 22 });
      gsap.set(namesRef.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      });

      // 1. Cloth mask reveal unfurling across the screen
      tl.to(
        ribbonRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'power2.inOut',
        },
        0
      )
        // 2. Welcome heading gentle upward fade-in
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
          },
          0.15
        )
        // 3. Hands gentle fade-in
        .to(
          finalHoldRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: 'power2.out',
          },
          0.38
        )
        // 4. Staggered fade-up for each welcome paragraph & couple names
        .to(
          copyLines,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.16,
            ease: 'power2.out',
          },
          0.8
        )
        .to(
          namesRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
          },
          1.25
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome"
      className="relative z-20 -mt-14 flex aspect-[9/16] min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#f4e7da] text-[#5c2c35]"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 56px, black 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 56px, black 100%)',
      }}
    >
      {/* Warm beige cloud-wash background */}
      <img
        src={WELCOME_ASSETS.bg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      {/* Diagonal maroon silk ribbon with mask reveal */}
      <img
        ref={ribbonRef}
        src={WELCOME_ASSETS.ribbon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      {/* Top Welcome Heading */}
      <header className="relative z-10 px-6 pt-[25%] text-center">
        <div ref={titleRef}>
          <h2 className="font-['Denora',_Georgia,_serif] text-[clamp(3.6rem,15vw,5.4rem)] font-normal leading-none tracking-[-0.02em] text-[#5c2c35]">
            Welcome
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#b8894c]/80 to-transparent"
          />
        </div>
      </header>

      {/* Center Hand-Holding Stage with center-to-sides mask reveal */}
      <div className="relative z-20 flex flex-1 items-center justify-center overflow-hidden">
        <img
          ref={finalHoldRef}
          src={WELCOME_ASSETS.finalHold}
          alt="Shiva and Parvathy holding hands"
          className="pointer-events-none h-full w-full select-none object-contain"
        />
      </div>

      {/* Bottom Welcome Message & Couple Names */}
      <footer className="relative z-10 px-7 pb-[18%] text-center">
        <div
          ref={copyRef}
          className="mx-auto max-w-[335px] font-serif text-[clamp(1rem,3.95vw,1.16rem)] leading-[1.56] text-[#5c2c35]/95"
        >
          <p>
            You’ve shared our stories, cheered us on, and loved us along the way. As we begin this
            new chapter together, we can’t wait to look around on our wedding day and see you
            there—your presence, warmth, and blessings will make this sacred union truly
            unforgettable.
          </p>
        </div>

        <p
          ref={namesRef}
          className="mt-4 font-['Million_Harmony',_'Best_Valentina',_Candlescript,_Georgia,_serif] text-[clamp(2rem,8.4vw,3.1rem)] leading-tight text-[#5c2c35]"
        >
          Arjun &amp; Meera
        </p>
      </footer>
    </section>
  );
};

export default WelcomeSection;
