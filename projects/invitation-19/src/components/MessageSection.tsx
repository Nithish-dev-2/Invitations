/**
 * MessageSection.tsx — Photo-Oriented Bilingual Invitation Message
 * Couple portrait sits unobstructed in the upper sunlit arch;
 * lower golden mist holds Thirukkural 45 and bilingual invitation prose.
 * GSAP: ScrollTrigger parallax on portrait + staggered card reveal.
 */
import React from 'react';
import { useParallax, useScrollReveal } from '../useGsap';
import { ASSETS, COUPLE, INVITATION_TEXT } from '../weddingDetails';
import { Divider, KolamCorner, Lotus } from './ui';

export const MessageSection: React.FC = () => {
  const sectionRef = useParallax<HTMLElement>('img.parallax-photo', 30);
  const cardRef = useScrollReveal<HTMLDivElement>('[data-msg-item]', {
    stagger: 0.1,
    y: 22,
    start: 'top 92%',
  });

  return (
    <section
      ref={sectionRef}
      id="message"
      className="blend-soft relative isolate flex min-h-[106svh] w-full justify-center overflow-hidden bg-ivory-deep"
    >
      {/* Blurred ambient backdrop for wide screens */}
      <img
        src={ASSETS.message}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-75"
      />

      {/* Centered mobile column */}
      <div className="relative flex min-h-[106svh] w-full max-w-[30rem] shrink-0 flex-col justify-between overflow-hidden bg-ivory-deep">
        {/* Full-bleed portrait photo positioned at top so faces are crystal clear */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[82svh] overflow-hidden">
          <img
            src={ASSETS.message}
            alt="Harikumar and Dr. Muvileswari embracing beneath a carved temple arch adorned with jasmine"
            loading="lazy"
            className="parallax-photo h-[112%] w-full object-cover object-top will-change-transform"
          />
        </div>

        {/* Soft parchment transition gradient from portrait into message card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,244,230,0) 0%, rgba(250,244,230,0.45) 28%, rgba(250,244,230,0.92) 56%, rgba(250,244,230,0.98) 100%)',
          }}
        />

        {/* Top pill label keeping photo unobstructed */}
        <div className="relative z-10 flex justify-center pt-[6svh]">
          <span className="rounded-full border border-gold-light/65 bg-teak-deep/65 px-[2.2svh] py-[0.55svh] shadow-md backdrop-blur-md">
            <p className="kicker text-[min(0.95svh,2.1vw)] font-semibold text-gold-light">
              With Blessings &middot;{' '}
              <span className="tamil tracking-normal normal-case">திருமண அழைப்புதழ்</span>
            </p>
          </span>
        </div>

        {/* Spacer keeping upper couple portrait completely visible */}
        <div className="h-[46svh] shrink-0" aria-hidden="true" />

        {/* Lower translucent parchment message card */}
        <div
          ref={cardRef}
          className="relative z-10 mx-[4.5%] mb-[max(4.5svh,env(safe-area-inset-bottom))] rounded-[1.8svh] border border-gold/65 bg-ivory/92 px-[2.4svh] py-[2.6svh] text-center shadow-[0_14px_40px_rgba(44,24,16,0.2)] backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[0.6svh] rounded-[1.3svh] border border-gold/30"
          />
          <KolamCorner className="pointer-events-none absolute left-[0.8svh] top-[0.8svh] opacity-75" />
          <KolamCorner flip className="pointer-events-none absolute right-[0.8svh] top-[0.8svh] opacity-75" />

          <div data-msg-item className="flex flex-col items-center">
            <Lotus className="h-[2.6svh] w-[5.5svh]" />
            <p className="tamil mt-[0.8svh] whitespace-pre-line text-[min(1.55svh,3.3vw)] font-semibold leading-[1.75] text-maroon">
              {INVITATION_TEXT.kuralTa}
            </p>
            <p className="tamil text-[min(1.2svh,2.6vw)] font-medium text-gold-deep">
              {INVITATION_TEXT.kuralRefTa}
            </p>
            <p className="mt-[0.5svh] max-w-[min(36svh,78vw)] font-serif text-[min(1.45svh,3.1vw)] italic leading-snug text-ink/75">
              &ldquo;{INVITATION_TEXT.kuralEn}&rdquo;
            </p>
          </div>

          <div data-msg-item className="my-[1.4svh]">
            <Divider />
          </div>

          <p
            data-msg-item
            className="mx-auto max-w-[min(37svh,80vw)] font-serif text-[min(1.8svh,3.8vw)] font-semibold italic leading-snug text-emerald"
          >
            {INVITATION_TEXT.requestEn}
          </p>

          <p
            data-msg-item
            className="tamil mt-[1.1svh] text-[min(1.3svh,2.85vw)] leading-[1.85] text-ink/88"
          >
            {INVITATION_TEXT.requestTa}
          </p>

          <div data-msg-item className="mt-[1.4svh] flex flex-col items-center">
            <p className="font-script text-[min(3.1svh,6.5vw)] leading-none text-maroon">
              {COUPLE.groom.shortName} &amp; {COUPLE.bride.shortName}
            </p>
            <p className="tamil mt-[0.35svh] text-[min(1.3svh,2.8vw)] font-medium text-emerald">
              {COUPLE.shortTa}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
