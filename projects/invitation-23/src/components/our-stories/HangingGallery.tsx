import React, { useMemo, useRef } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  COLLAGE_SLOTS,
  type CollageSlotSpec,
  type StoryPhoto,
} from './galleryData';
import { HangingPhoto } from './HangingPhoto';

export interface HangingGalleryProps {
  photos: readonly StoryPhoto[];
  virtualOffset: number;
  hasEnteredView: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  collageScale: number;
  onShift: (delta: number) => void;
  onSelectPhoto: (
    photoIndex: number,
    originRect: DOMRect | null,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

const SLOTS_COUNT = COLLAGE_SLOTS.length;

function wrapMod(value: number, length: number): number {
  return ((value % length) + length) % length;
}

/** Staging positions slightly offscreen so entering/exiting taped cards glide organically. */
function getSlotForRelativeIndex(relIndex: number): CollageSlotSpec {
  if (relIndex >= 0 && relIndex < SLOTS_COUNT) {
    return COLLAGE_SLOTS[relIndex];
  }
  if (relIndex < 0) {
    return {
      ...COLLAGE_SLOTS[0],
      slotIndex: relIndex,
      leftCqw: -52,
      topCqw: -6,
      baseRotation: -9,
      zIndex: 11,
    };
  }
  return {
    ...COLLAGE_SLOTS[SLOTS_COUNT - 1],
    slotIndex: relIndex,
    leftCqw: 98,
    topCqw: 44,
    baseRotation: 7,
    zIndex: 11,
  };
}

/**
 * 3-card overlapping taped Polaroid collage stage (`media_1796721322437_f83ce3db.jpg` composition)
 * cycling smoothly through all story chapters via buttons, dots, or horizontal swipe gestures.
 */
export const HangingGallery: React.FC<HangingGalleryProps> = ({
  photos,
  virtualOffset,
  hasEnteredView,
  isPaused,
  reducedMotion,
  collageScale,
  onShift,
  onSelectPhoto,
}) => {
  const swipingRef = useRef(false);

  const visibleEntries = useMemo(() => {
    const items: Array<{
      virtualKey: number;
      relSlot: number;
      photoIndex: number;
      photo: StoryPhoto;
      slot: CollageSlotSpec;
    }> = [];

    // Continuous virtual keys preserve card identity as photos glide circularly between collage slots
    for (let rel = -1; rel <= SLOTS_COUNT; rel += 1) {
      const vKey = virtualOffset + rel;
      const photoIndex = wrapMod(vKey, photos.length);
      items.push({
        virtualKey: vKey,
        relSlot: rel,
        photoIndex,
        photo: photos[photoIndex],
        slot: getSlotForRelativeIndex(rel),
      });
    }
    return items;
  }, [photos, virtualOffset]);

  const handlePanEnd = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (swipingRef.current) return;
    if (Math.abs(info.offset.x) > 36 && Math.abs(info.offset.x) > Math.abs(info.offset.y) * 1.15) {
      swipingRef.current = true;
      onShift(info.offset.x < 0 ? 1 : -1);
      window.setTimeout(() => {
        swipingRef.current = false;
      }, 260);
    }
  };

  return (
    <motion.div
      onPanEnd={handlePanEnd}
      style={{
        touchAction: 'pan-y',
        height: `${(112 * collageScale).toFixed(2)}cqw`,
      }}
      className="relative z-10 w-full shrink-0 [container-type:inline-size] select-none"
    >
      <AnimatePresence initial={false}>
        {visibleEntries.map((entry) => (
          <HangingPhoto
            key={entry.virtualKey}
            photo={entry.photo}
            photoIndex={entry.photoIndex}
            slot={entry.slot}
            collageScale={collageScale}
            virtualSlotPos={entry.relSlot}
            isSpotlight={entry.relSlot === 0}
            prioritizeLoad={entry.relSlot >= 0 && entry.relSlot < SLOTS_COUNT}
            hasEnteredView={hasEnteredView}
            isPaused={isPaused}
            reducedMotion={reducedMotion}
            onSelect={onSelectPhoto}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default HangingGallery;
