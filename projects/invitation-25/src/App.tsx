import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';
import { WEDDING_DETAILS } from './config/details';
import { eventLabels, page, weddingEvents } from './config/content';
import { OpeningVideoHero } from './components/sections/opening/OpeningVideoHero';
import { WeddingInvitation } from './components/sections/invitation/WeddingInvitation';
import { Celebrations } from './components/sections/celebrations/Celebrations';
import { EventChapters } from './components/sections/events/EventCard';
import { RSVP } from './components/sections/rsvp/RSVP';
import { postRepliesTo } from './components/sections/rsvp/submit';
import { Countdown } from './components/sections/countdown/Countdown';
import { ClosingBlessingSection } from './components/sections/closing/ClosingBlessingSection';

const ceremonyEvent = weddingEvents.find((item) => item.id === 'ceremony')!;
const ceremonyTargetISO = `${ceremonyEvent.date}T${ceremonyEvent.start}:00${eventLabels.utcOffset}`;
const saveReply = postRepliesTo(import.meta.env.VITE_RSVP_ENDPOINT);

/**
 * Invitation 25 — Karrthik & Kirbantnie
 * 1. Opening Kankotri Pink Book -> Localized Fixed Temple Reveal Video (<OpeningVideoHero />)
 * 2. Animated Sacred Blessing & Wedding Invitation (<WeddingInvitation />)
 * 3. Animated "Our Celebrations" Cover (<Celebrations />) with couple portrait
 * 4. Chapter 1: Wedding Ceremony (<EventChapters /> — #ceremony)
 * 5. Chapter 2: Reception Dinner (<EventChapters /> — #reception)
 * 6. Interactive "Will you join us?" RSVP (<RSVP /> — #rsvp)
 * 7. Animated "Counting down to Forever" Toran & Plaques (<Countdown /> — #countdown)
 * 8. Interactive Sacred Blessing Wire & Sunset Temple Finale (<ClosingBlessingSection /> — #closing)
 */
export const App: React.FC = () => {
  const skipOpening =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).has('open') ||
      new URLSearchParams(window.location.search).has('hero'));

  const [isHeroReady, setIsHeroReady] = useState(skipOpening);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [blessingTrigger, setBlessingTrigger] = useState(0);
  const wantMusicRef = useRef(true);
  const audioStartedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.title = page.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', page.description);
  }, []);

  useLayoutEffect(() => {
    if (skipOpening && typeof window !== 'undefined' && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({
        block: 'start',
        behavior: 'instant',
      });
    }
  }, [skipOpening]);

  const unlockAndPlayMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantMusicRef.current = true;
    audio.volume = 0.68;
    void audio
      .play()
      .then(() => {
        audioStartedRef.current = true;
        setIsMusicPlaying(true);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      wantMusicRef.current = true;
      audio.volume = 0.68;
      void audio
        .play()
        .then(() => {
          audioStartedRef.current = true;
          setIsMusicPlaying(true);
        })
        .catch(() => setIsMusicPlaying(false));
    } else {
      wantMusicRef.current = false;
      audio.pause();
      setIsMusicPlaying(false);
    }
  }, []);

  // Pause music cleanly when tab switches to background and resume if user wanted music
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        audio.pause();
      } else if (wantMusicRef.current && audioStartedRef.current) {
        void audio.play().catch(() => undefined);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Keep page locked strictly to opening book/video until opening animation settles cleanly
  useEffect(() => {
    if (!isHeroReady) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isHeroReady]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenBlessingFromCountdown = useCallback(() => {
    scrollToSection('closing');
    setBlessingTrigger((c) => c + 1);
  }, [scrollToSection]);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#f4e6cf] isolate">
      {/* Ambient blurred backdrop flanking the portrait column on wide desktop screens */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <img
          src={isHeroReady ? WEDDING_DETAILS.assets.introEnd : WEDDING_DETAILS.assets.introPoster}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-40 blur-2xl"
        />
        <div className="absolute inset-0 bg-[#f6e8d4]/60" />
      </div>

      <audio
        ref={audioRef}
        src={WEDDING_DETAILS.assets.music}
        loop
        preload="none"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />

      {/* Persistent floating circular music control once the invitation opens */}
      {isHeroReady && (
        <motion.button
          type="button"
          onClick={toggleMusic}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.92 }}
          aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isMusicPlaying}
          className="fixed bottom-[max(1.1rem,env(safe-area-inset-bottom)+0.6rem)] z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d4a243] bg-[#fff5e4]/90 text-[#8d1230] shadow-[0_6px_18px_rgba(90,15,30,0.22)] backdrop-blur-md transition hover:bg-[#fffaf0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c869]"
          style={{
            right: 'max(0.85rem, calc(50vw - min(50vw, 28.125dvh) + 0.85rem))',
          }}
        >
          <Music2 className="h-[18px] w-[18px] stroke-[#8d1230] stroke-[1.9]" />
          <span
            aria-hidden="true"
            className="absolute bottom-[2px] right-[2px] flex h-4 w-4 items-center justify-center rounded-full border border-[#d4a243] bg-[#6e0b1e] text-[#fff3d6]"
          >
            {isMusicPlaying ? (
              <Pause className="h-2 w-2 fill-current" />
            ) : (
              <Play className="ml-px h-2 w-2 fill-current" />
            )}
          </span>
        </motion.button>
      )}

      {/* Centered Mobile-First Portrait Invitation Column */}
      <main className="relative z-10 mx-auto min-h-[100dvh] w-[min(100%,56.25dvh)] max-sm:w-full portrait-tall:w-full overflow-x-clip bg-[#fbf1e4] shadow-[0_24px_70px_rgba(74,12,24,0.28)]">
        {/* Stage 1: Opening Pink Kankotri Book + Video Scene */}
        <OpeningVideoHero
          skipToEnd={skipOpening}
          onUnlockAudio={unlockAndPlayMusic}
          onHeroReady={() => setIsHeroReady(true)}
          onScrollNext={() => scrollToSection('announcement')}
        />

        {/* Remaining Stages unlock once Tap-to-Open & Banner Sequence Complete */}
        {isHeroReady && (
          <>
            {/* Stage 2: Sacred Blessing & Formal Announcement */}
            <WeddingInvitation id="announcement" />

            {/* Stage 3: Animated "Our Celebrations" Cover */}
            <Celebrations nextId="ceremony" audioSrc={false} />

            {/* Stages 4 & 5: Wedding Ceremony & Reception Dinner Chapters */}
            <EventChapters showMusic={false} />

            {/* Stage 6: Interactive "Will you join us?" RSVP */}
            <RSVP onReply={saveReply} musicControl={null} />

            {/* Stage 7: Animated "Counting down to Forever" Toran & Hanging Plaques */}
            <Countdown
              ceremony={ceremonyTargetISO}
              musicControl={null}
              onBlessing={handleOpenBlessingFromCountdown}
            />

            {/* Stage 8: Interactive Blessing Wire & Sunset Finale */}
            <ClosingBlessingSection openComposerSignal={blessingTrigger} />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
