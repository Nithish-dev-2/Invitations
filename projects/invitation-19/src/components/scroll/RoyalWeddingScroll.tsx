/**
 * RoyalWeddingScroll.tsx
 * Multi-layered 3-D royal wedding scroll using shared CSS variables (`--cap-w`,
 * `--roller-h`) so upper roller, lower roller, and unrolling parchment sheet stay
 * geometrically flush at every breakpoint (320px .. 1440px).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../gsap';
import { ScrollRoller } from './ScrollRoller';
import { ScrollEndCap } from './ScrollEndCap';
import { ScrollRibbon } from './ScrollRibbon';
import { ScrollMedallion } from './ScrollMedallion';
import { ScrollTassel } from './ScrollTassel';
import { ScrollParchment } from './ScrollParchment';
import { ScrollContent } from './ScrollContent';
import { useScrollAnimation } from './useScrollAnimation';
import './RoyalWeddingScroll.css';

export type ScrollState = 'closed' | 'opening' | 'opened';

interface RoyalWeddingScrollProps {
  onOpened?: () => void;
}

export const RoyalWeddingScroll: React.FC<RoyalWeddingScrollProps> = ({ onOpened }) => {
  const [scrollState, setScrollState] = useState<ScrollState>('closed');
  const [contentVisible, setContentVisible] = useState(false);

  const scrollGroupRef = useRef<HTMLDivElement>(null);
  const lowerRollerWrapRef = useRef<HTMLDivElement>(null);
  const lowerRollerBodyRef = useRef<HTMLDivElement>(null);
  const lowerHighlightRef = useRef<HTMLDivElement>(null);
  const lowerTexturePatternRef = useRef<SVGPatternElement>(null);
  const ribbonLowerWrapRef = useRef<HTMLDivElement>(null);
  const medallionRef = useRef<HTMLDivElement>(null);
  const tasselLeftRef = useRef<HTMLDivElement>(null);
  const tasselRightRef = useRef<HTMLDivElement>(null);
  const parchmentClipRef = useRef<HTMLDivElement>(null);
  const parchmentBodyRef = useRef<HTMLDivElement>(null);
  const edgeGlintRef = useRef<HTMLDivElement>(null);
  const tapPromptRef = useRef<HTMLDivElement>(null);

  const animRefs = useMemo(
    () => ({
      scrollGroupRef,
      lowerRollerWrapRef,
      lowerRollerBodyRef,
      lowerHighlightRef,
      lowerTexturePatternRef,
      ribbonLowerWrapRef,
      medallionRef,
      tasselLeftRef,
      tasselRightRef,
      parchmentClipRef,
      parchmentBodyRef,
      edgeGlintRef,
      tapPromptRef,
    }),
    []
  );

  const handleRevealContent = useCallback(() => {
    setContentVisible(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setScrollState('opened');
    onOpened?.();
  }, [onOpened]);

  const animCallbacks = useMemo(
    () => ({
      onRevealContent: handleRevealContent,
      onComplete: handleAnimationComplete,
    }),
    [handleRevealContent, handleAnimationComplete]
  );

  const { playOpenAnimation } = useScrollAnimation(animRefs, animCallbacks);

  useEffect(() => {
    const bodyEl = parchmentBodyRef.current;
    const clipEl = parchmentClipRef.current;
    if (!bodyEl || !clipEl || scrollState !== 'opened') return;

    const ro = new ResizeObserver(() => {
      clipEl.style.height = 'auto';
    });
    ro.observe(bodyEl);
    return () => ro.disconnect();
  }, [scrollState]);

  const handleTrigger = () => {
    if (scrollState !== 'closed') return;
    setScrollState('opening');
    playOpenAnimation();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (scrollState !== 'closed') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTrigger();
    }
  };

  const isClosed = scrollState === 'closed';
  const reducedMotion = prefersReducedMotion();

  return (
    <div
      ref={scrollGroupRef}
      className={`relative mx-auto flex w-[91%] max-w-[420px] flex-col items-center select-none ${
        isClosed ? 'scroll-idle' : ''
      }`}
      style={
        {
          '--cap-w': 'clamp(42px, 11.2vw, 50px)',
          '--roller-h': 'clamp(46px, 12.2vw, 54px)',
        } as React.CSSProperties
      }
    >
      {/* ── Accessible Closed-Scroll Trigger Wrapper ───────────────────── */}
      <div
        role={isClosed ? 'button' : undefined}
        tabIndex={isClosed ? 0 : undefined}
        aria-expanded={scrollState !== 'closed'}
        aria-controls="royal-scroll-parchment"
        aria-label={isClosed ? 'Tap to open wedding invitation scroll' : undefined}
        onClick={isClosed ? handleTrigger : undefined}
        onKeyDown={isClosed ? handleKeyDown : undefined}
        className={`relative flex w-full flex-col items-center ${
          isClosed ? 'scroll-trigger cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* ══ LAYER 1: UPPER STATIONARY ROLLER + END CAPS + RIBBON + MEDALLION + TASSELS ══ */}
        <div
          className="relative z-30 flex w-full items-center"
          style={{ height: 'var(--roller-h)' }}
        >
          <ScrollEndCap side="left" />
          <ScrollRoller position="top" />
          <ScrollEndCap side="right" />

          {/* Centered Maroon Ribbon + HM Monogram Medallion + Compact Dual Silk Tassels */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center">
            <div className="relative flex flex-col items-center">
              <ScrollRibbon lowerWrapRef={ribbonLowerWrapRef} />

              <div className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-[53%]">
                <ScrollMedallion ref={medallionRef} />
              </div>
            </div>

            <div
              className="relative z-10 flex items-start justify-center gap-[3px]"
              style={{ marginTop: '-15px' }}
            >
              <ScrollTassel ref={tasselLeftRef} side="left" />
              <ScrollTassel ref={tasselRightRef} side="right" />
            </div>
          </div>
        </div>

        {/* ══ LAYER 2: PROGRESSIVELY UNROLLING IVORY PARCHMENT (INSET FLUSH TO CYLINDER) ══ */}
        <div className="relative z-20 -mt-[4px] w-full">
          <ScrollParchment
            clipRef={parchmentClipRef}
            bodyRef={parchmentBodyRef}
            edgeGlintRef={edgeGlintRef}
          >
            <ScrollContent visible={contentVisible} reducedMotion={reducedMotion} />
          </ScrollParchment>
        </div>

        {/* ══ LAYER 3: LOWER DESCENDING ROLLER ══ */}
        <div
          ref={lowerRollerWrapRef}
          className="relative z-[25] flex w-full items-center will-change-transform"
          style={{
            height: 'var(--roller-h)',
            marginTop: 'clamp(-50px, -11.6vw, -44px)',
          }}
        >
          <ScrollEndCap side="left" />
          <div ref={lowerRollerBodyRef} className="h-full min-w-0 flex-1">
            <ScrollRoller
              position="bottom"
              highlightRef={lowerHighlightRef}
              textureShiftRef={lowerTexturePatternRef}
            />
          </div>
          <ScrollEndCap side="right" />
        </div>

        {/* Soft ground drop shadow directly beneath lower cylinder */}
        <div
          aria-hidden="true"
          className="pointer-events-none -mt-[2px] h-3 rounded-full"
          style={{
            width: 'calc(100% - (2 * var(--cap-w)))',
            background: 'radial-gradient(ellipse at center, rgba(62,24,6,0.34) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* ══ TAP TO OPEN PROMPT (spaced cleanly below hanging silk tassels) ══ */}
      <div
        ref={tapPromptRef}
        onClick={isClosed ? handleTrigger : undefined}
        className={`mt-8 flex flex-col items-center ${isClosed ? 'cursor-pointer' : 'pointer-events-none'}`}
      >
        <div className="tap-idle flex items-center gap-3">
          <span className="tap-line-idle flex items-center">
            <span className="h-[1px] w-11 bg-gradient-to-r from-transparent to-[#B87D28]" />
            <span className="ml-1 h-1.5 w-1.5 rotate-45 bg-[#C88E2E]" />
          </span>

          <span className="font-['Cinzel',serif] text-[clamp(11px,3.1vw,13px)] font-semibold uppercase tracking-[0.30em] text-[#591C16] [text-shadow:0_1px_0_rgba(255,245,215,0.75)]">
            TAP TO OPEN
          </span>

          <span className="tap-line-idle flex items-center">
            <span className="mr-1 h-1.5 w-1.5 rotate-45 bg-[#C88E2E]" />
            <span className="h-[1px] w-11 bg-gradient-to-l from-transparent to-[#B87D28]" />
          </span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 36 18"
          className="mt-2 h-4 w-8 text-[#C88E2E] drop-shadow-[0_1px_1px_rgba(255,244,210,0.65)]"
          fill="currentColor"
        >
          <path d="M18,2 C20.5,6.5 21,11 18,15 C15,11 15.5,6.5 18,2 Z" />
          <path d="M18,15 C13,13.5 9.5,10 8.5,5.5 C12.5,7 16,10.5 18,15 Z" fillOpacity="0.86" />
          <path d="M18,15 C23,13.5 26.5,10 27.5,5.5 C23.5,7 20,10.5 18,15 Z" fillOpacity="0.86" />
          <path d="M18,15 C11,15 6.5,13 4.5,9.5 C8.5,10.5 13,12.5 18,15 Z" fillOpacity="0.65" />
          <path d="M18,15 C25,15 29.5,13 31.5,9.5 C27.5,10.5 23,12.5 18,15 Z" fillOpacity="0.65" />
        </svg>
      </div>
    </div>
  );
};
