import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { JourneyChapter, JourneySectionCopy } from '../../weddingDetails';

interface StoryContentProps {
  copy: JourneySectionCopy;
  onCardHighlight?: (index: number) => void;
}

interface ChapterCardContentProps {
  chapter: JourneyChapter;
  index: number;
  onTap: () => void;
}

/**
 * Shared chapter overlay aligned strictly to:
 * - Upper dark velvet burgundy ribbon pill tab ("• CHAPTER 01 •")
 * - Clean parchment pill capsule interior to the right of each bronze coin medallion
 */
const ChapterCardContent: React.FC<ChapterCardContentProps> = ({
  chapter,
  index,
  onTap,
}) => {
  const [pulseCount, setPulseCount] = useState(0);

  const handleClick = () => {
    setPulseCount((c) => c + 1);
    onTap();
  };

  return (
    <>
      {/* Upper Burgundy Ribbon Tab Label */}
      <div
        data-story-badge={index}
        className="pointer-events-none absolute z-20 flex items-center justify-center"
        style={{
          left: chapter.badgeBox.left,
          width: chapter.badgeBox.width,
          top: chapter.badgeBox.top,
          height: chapter.badgeBox.height,
        }}
      >
        <span className="flex items-center justify-center gap-[1.1cqw] whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.05cqw] font-bold uppercase leading-none tracking-[0.22em] text-[#f6e2bb] drop-shadow-[0_1px_2px_rgba(24,4,8,0.45)]">
          <span aria-hidden="true" className="h-[0.55cqw] w-[0.55cqw] rounded-full bg-[#e6c380]" />
          <span>{chapter.chapterLabel}</span>
          <span aria-hidden="true" className="h-[0.55cqw] w-[0.55cqw] rounded-full bg-[#e6c380]" />
        </span>
      </div>

      {/* Main Pill Capsule Parchment Interior */}
      <div
        className="pointer-events-auto absolute z-20 flex items-center justify-center"
        style={{
          left: chapter.box.left,
          width: chapter.box.width,
          top: chapter.box.top,
          height: chapter.box.height,
        }}
      >
        <motion.button
          type="button"
          onClick={handleClick}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          aria-label={`${chapter.chapterLabel}: ${chapter.title}`}
          className="relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border-0 bg-transparent px-[1.6cqw] text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8883c]/70"
        >
          <div
            data-story-card={index}
            data-side={chapter.alignSide}
            className="flex w-full flex-col items-center"
          >
            {/* Chapter Title */}
            <h3 className="whitespace-nowrap font-['Playfair_Display',Georgia,serif] text-[5.25cqw] font-bold leading-[1.12] tracking-[-0.01em] text-[#580f24]">
              {chapter.title}
            </h3>

            {/* Chapter Poetic Description */}
            <p className="mt-[max(0.85cqw,0.45cqh)] font-['Playfair_Display',Georgia,serif] text-[3.15cqw] font-medium italic leading-[1.32] text-[#2e191f]">
              {chapter.descriptionLines.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Interactive Sunlight Shimmer Pass inside pill on reveal/tap */}
          <span
            data-story-card-sheen={index}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
            }}
          />

          {pulseCount > 0 && (
            <motion.span
              key={pulseCount}
              aria-hidden="true"
              initial={{ opacity: 0.45, scale: 0.85 }}
              animate={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute inset-[2%] rounded-full border border-[#d4aa62]/55"
            />
          )}
        </motion.button>
      </div>
    </>
  );
};

/**
 * Our Journey section typography & chapter pill card overlays:
 * - Upper header centered cleanly inside y = 8.4% .. 27.0% sunlit parchment dome
 * - Three pill cards aligned precisely to journey-ribbon-bg.webp
 */
export const StoryContent: React.FC<StoryContentProps> = ({ copy, onCardHighlight }) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Top Ceremonial Header Zone (cleanly below Families bottom transition & above Card 01 tab at 29.67%) */}
      <header
        className="absolute inset-x-0 flex flex-col items-center px-[16cqw] text-center"
        style={{ top: '9.8%' }}
      >
        <p
          data-story-eyebrow
          className="whitespace-nowrap font-['Cinzel',Georgia,serif] text-[2.65cqw] font-bold uppercase leading-none tracking-[0.26em] text-[#281217]"
        >
          {copy.eyebrow}
        </p>

        {/* Gold Diamond Divider */}
        <div aria-hidden="true" className="mt-[max(1.0cqw,0.5cqh)] flex w-[30cqw] items-center justify-center gap-[1.2cqw]">
          <span
            data-story-rule-line
            className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#b87e28]/90 to-transparent"
          />
          <span
            data-story-rule-gem
            className="h-[1cqw] w-[1cqw] rotate-45 bg-[#b87e28]"
          />
          <span
            data-story-rule-line
            className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#b87e28]/90 to-transparent"
          />
        </div>

        {/* Main Display Title: "A Story of Us" */}
        <h2
          data-story-heading
          className="relative mt-[max(1.1cqw,0.6cqh)] inline-block overflow-hidden whitespace-nowrap px-[1.2cqw] font-['Ethereal','Cormorant_Garamond',Georgia,serif] text-[7.15cqw] font-medium leading-[1.08] tracking-[-0.015em] text-[#560e23]"
        >
          <span>{copy.heading}</span>
          <span
            data-story-heading-sheen
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-0 mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 224, 0.72) 50%, transparent 100%)',
            }}
          />
        </h2>

        {/* Poetic Intro Lead + 2-Line Subtext */}
        <div className="mt-[max(1.0cqw,0.5cqh)] font-['Playfair_Display',Georgia,serif] text-[2.85cqw] leading-[1.36] text-[#2e191f]">
          <p data-story-subtitle className="font-medium italic">
            {copy.leadLine}
          </p>
          <p className="mt-[max(0.45cqw,0.25cqh)] font-medium">
            {copy.subLines.map((line) => (
              <span key={line} data-story-subtitle className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </p>
        </div>
      </header>

      {/* Three Stacked Silk-Ribbon Pill Chapter Cards */}
      {copy.chapters.map((chapter, index) => (
        <ChapterCardContent
          key={chapter.chapterLabel}
          chapter={chapter}
          index={index}
          onTap={() => onCardHighlight?.(index)}
        />
      ))}
    </div>
  );
};
