import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpeningPageProps {
  isOpen: boolean;
  onOpen: () => void;
  onStartAudio?: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({ isOpen, onOpen, onStartAudio }) => {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'flash' | 'done'>('idle');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasTriggeredRef = useRef(false);

  // Starts the opening video and background music on user click
  const handleStart = () => {
    if (phase !== 'idle') return;

    onStartAudio?.();
    setPhase('playing');

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = true;
      video.defaultMuted = true;
      video.play().catch((err) => {
        console.warn('Playback notice:', err);
      });
    }
  };

  const triggerFlash = () => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    setPhase('flash');
    // Start Hero section reveal right as the golden flash begins to dissolve
    onOpen();
  };

  // When video hits peak sunlight (~9.55s - 9.65s), trigger the flash transition
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (phase === 'playing' && video.currentTime >= 9.55) {
      triggerFlash();
    }
  };

  const handleEnded = () => {
    if (phase === 'playing') {
      triggerFlash();
    }
  };

  const handleFlashComplete = () => {
    setPhase('done');
  };

  if (isOpen && phase === 'done') return null;

  return (
    <>
      {/* Video & Idle Phase */}
      {(phase === 'idle' || phase === 'playing') && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#150307] select-none overflow-hidden cursor-pointer"
          onClick={handleStart}
        >
          {/* Ambient blurred backdrop for desktop side fill */}
          <div aria-hidden="true" className="hidden sm:block absolute inset-0 -z-10 overflow-hidden">
            <video
              src="/invitation-18/Assests/opening-video.mp4"
              poster="/invitation-18/Assests/opening-poster.webp"
              playsInline
              muted
              className="h-full w-full object-cover blur-2xl scale-110 opacity-40 brightness-75"
            />
          </div>

          {/* Main 9:16 mobile container (matches invitation width) */}
          <div className="relative w-full max-w-[30rem] h-[100svh] overflow-hidden flex items-center justify-center shadow-[0_0_80px_rgba(0,0,0,0.7)]">
            {/* The Video Element - initially paused at frame 0 / poster */}
            <video
              ref={videoRef}
              src="/invitation-18/Assests/opening-video.mp4"
              poster="/invitation-18/Assests/opening-poster.webp"
              playsInline
              muted
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
              className="h-full w-full object-cover"
            />

            {/* "CLICK TO OPEN" Button Overlay (Only visible in idle state, exactly as requested) */}
            <AnimatePresence>
              {phase === 'idle' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.35 } }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
                >
                  <div className="relative flex flex-col items-center translate-y-[155px] sm:translate-y-[175px]">
                    {/* Soft pulsing aura */}
                    <span className="absolute -inset-2 rounded-full border border-[#d9b46e]/40 animate-ping opacity-35" />

                    {/* Pill Button Container matching user screenshot */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-7 py-2.5 rounded-full bg-[#42111d]/90 backdrop-blur-md border border-[#c9a25e]/60 shadow-[0_12px_32px_rgba(0,0,0,0.65)] flex items-center justify-center text-center"
                    >
                      <span className="font-serif text-[12.5px] sm:text-[13.5px] text-[#fff7ee] uppercase font-bold tracking-[0.28em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] whitespace-nowrap">
                        CLICK TO OPEN
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* "CLICK TO OPEN" Button Overlay (Only visible in idle state, exactly as requested) */}
            <AnimatePresence>
              {phase === 'idle' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.35 } }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
                >
                  <div className="relative flex flex-col items-center translate-y-[155px] sm:translate-y-[175px]">
                    {/* Soft pulsing aura */}
                    <span className="absolute -inset-2 rounded-full border border-[#d9b46e]/40 animate-ping opacity-35" />

                    {/* Pill Button Container matching user screenshot */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-7 py-2.5 rounded-full bg-[#42111d]/90 backdrop-blur-md border border-[#c9a25e]/60 shadow-[0_12px_32px_rgba(0,0,0,0.65)] flex items-center justify-center text-center"
                    >
                      <span className="font-serif text-[12.5px] sm:text-[13.5px] text-[#fff7ee] uppercase font-bold tracking-[0.28em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] whitespace-nowrap">
                        CLICK TO OPEN
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Luminous Golden-White Flash Overlay that slowly dissolves to reveal the Hero section */}
      <AnimatePresence>
        {phase === 'flash' && (
          <motion.div
            key="flash-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={handleFlashComplete}
            className="fixed inset-0 pointer-events-none z-50 bg-gradient-to-b from-[#fffef8] via-white to-[#fff8ea]"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default OpeningPage;
