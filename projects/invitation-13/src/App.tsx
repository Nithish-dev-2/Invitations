import { useEffect, useState } from 'react';

import { SplashEnvelopeModal } from './components/SplashEnvelopeModal';
import { HeroCoverSection } from './components/HeroCoverSection';
import { ParentsBlessingSection } from './components/ParentsBlessingSection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';
import { EngagementReceptionSection } from './components/EngagementReceptionSection';
import { WeddingScheduleSection } from './components/WeddingScheduleSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { GuestGuideSection } from './components/GuestGuideSection';
import { FooterSection } from './components/FooterSection';
import { BackgroundMusicController } from './components/BackgroundMusicController';

function InvitationApp() {
  const isSkipSplash = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('skipSplash');
  const [showSplash, setShowSplash] = useState(() => !isSkipSplash);
  const [invitationStarted, setInvitationStarted] = useState(() => isSkipSplash);
  const [heroRevealed, setHeroRevealed] = useState(() => isSkipSplash);
  const [introInteractionReady, setIntroInteractionReady] = useState(() => isSkipSplash);

  // Scroll lock when splash modal is open
  useEffect(() => {
    if (isSkipSplash) {
      const targetHash = window.location.hash;
      if (targetHash) {
        window.setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
        }, 100);
      }
    }
  }, [isSkipSplash]);

  useEffect(() => {
    if (showSplash && !introInteractionReady) {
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
  }, [showSplash, introInteractionReady]);

  // Keep continuous decorative animations running only while their section is on screen.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      '.invitation-hero',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-performance-visible', entry.isIntersecting);
        });
      },
      { rootMargin: '160px 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Multi-Style Scroll Reveal System for All Sections
  useEffect(() => {
    if (!invitationStarted) return;

    const revealSelector = [
      '[class*="reveal-fade-"]',
      '[class*="reveal-card-"]',
      '[class*="reveal-heritage-"]',
      '[class*="reveal-spin-"]',
      '[class*="reveal-counter-"]',
      '[class*="reveal-photo-"]',
      '[class*="reveal-train-"]',
      '[class*="reveal-stagger-"]',
      '[class*="reveal-ticket-"]',
      '[class*="reveal-temple-"]',
      '[class*="reveal-heartbeat"]',
      '[class*="reveal-calligraphy"]',
      '[class*="reveal-cta-"]',
      '[data-reveal]',
      '.content-intro',
    ].join(',');

    const revealElements = document.querySelectorAll<HTMLElement>(revealSelector);

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((el) => {
        el.classList.add('is-revealed');
        el.classList.add('is-content-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            entry.target.classList.add('is-content-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '40px 0px -20px 0px', threshold: 0.05 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [invitationStarted]);

  // Ensure hero texts reveal if modal is already dismissed or dismissed directly
  useEffect(() => {
    if (!showSplash && !heroRevealed) {
      setHeroRevealed(true);
    }
  }, [showSplash, heroRevealed]);

  const handleOpenInvitation = () => {
    setShowSplash(false);
    // Start the cinematic hero content reveal strictly AFTER the opening doors finish and vanish
    window.setTimeout(() => {
      setHeroRevealed(true);
    }, 120);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1A100B] flex justify-center items-center overflow-x-clip relative font-sans">
      {/* Floating Background Music Controller */}
      <BackgroundMusicController audioUrl="/invitation-13/music.mp3" isOpened={invitationStarted} />

      {/* Main Container - Fixed image1.webp Background Texture */}
      <main
        className="invitation-shell relative w-full max-w-md mx-auto min-h-screen bg-[#FAF6F0] border-x border-[#C9A46A]/30 shadow-[0_0_80px_rgba(74,57,47,0.15)] z-10 bg-fixed bg-cover bg-center"
      >

        {/* Section Flow */}
        <HeroCoverSection
          isVisible={heroRevealed}
        />
        <WeddingScheduleSection />
        <div className="shared-family-background">
          <div className="shared-family-background__fixed" aria-hidden="true" />
          <ParentsBlessingSection />
          <WeddingDetailsSection />
        </div>
        <EngagementReceptionSection />
        <PhotoGallerySection />
        <GuestGuideSection />
        <FooterSection />

      </main>

      {/* Splash Envelope Reveal Modal */}
      <SplashEnvelopeModal
        showSplash={showSplash}
        onOpening={() => setInvitationStarted(true)}
        onInteractionReady={() => setIntroInteractionReady(true)}
        onOpen={handleOpenInvitation}
      />
    </div>
  );
}

function App() {
  return <InvitationApp />;
}

export default App;
