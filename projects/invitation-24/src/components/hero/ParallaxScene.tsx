import React from 'react';
import type { MutableRefObject, RefObject } from 'react';
import { DOORWAY_PIVOT, HERO_ASSETS, HERO_STAGE_STYLE } from './heroConfig';

export interface ParallaxSceneProps {
  assetsReady: boolean;
  prefersReducedMotion: boolean;
  skyScrollRef: RefObject<HTMLDivElement | null>;
  skyTiltRef: RefObject<HTMLDivElement | null>;
  skyDriftRef: RefObject<HTMLDivElement | null>;
  cloudsScrollRef: RefObject<HTMLDivElement | null>;
  cloudsTiltRef: RefObject<HTMLDivElement | null>;
  cloudsDriftRef: RefObject<HTMLDivElement | null>;
  templeScrollRef: RefObject<HTMLDivElement | null>;
  templeTiltRef: RefObject<HTMLDivElement | null>;
  entranceOverlayRef: RefObject<HTMLDivElement | null>;
  corridorGlowRef: RefObject<HTMLDivElement | null>;
  branchesScrollRef: RefObject<HTMLDivElement | null>;
  branchesTiltRef: RefObject<HTMLDivElement | null>;
  branchesSwayRef: RefObject<HTMLDivElement | null>;
  birdRefs: MutableRefObject<(HTMLDivElement | null)[]>;
}

const ENTRANCE_INVERSE_SCALE = 1 / DOORWAY_PIVOT.matchScale;

/**
 * Shared 903 × 2025 mobile-portrait parallax diorama separating sky, clouds, temple + aligned doorway corridor,
 * and top flowering branches onto strictly isolated nested transform containers (no falling petals).
 */
export const ParallaxScene: React.FC<ParallaxSceneProps> = ({
  assetsReady,
  prefersReducedMotion,
  skyScrollRef,
  skyTiltRef,
  skyDriftRef,
  cloudsScrollRef,
  cloudsTiltRef,
  cloudsDriftRef,
  templeScrollRef,
  templeTiltRef,
  entranceOverlayRef,
  corridorGlowRef,
  branchesScrollRef,
  branchesTiltRef,
  branchesSwayRef,
  birdRefs,
}) => (
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
    {/* Shared 903×2025 stage wrapper leaves z-index auto/no-transform so z-[18] typography interleaves directly behind z-20 temple */}
    <div className="relative shrink-0" style={HERO_STAGE_STYLE}>
      {/* LAYER 1: Distant Cerulean Sky Plate + High Horizon Mountains + Soaring Birds */}
      <div ref={skyScrollRef} className="absolute inset-0 z-10 will-change-transform">
        <div
          ref={skyTiltRef}
          className={`relative h-full w-full transition-opacity duration-500 will-change-transform ${
            assetsReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div ref={skyDriftRef} className="h-full w-full scale-[1.07] will-change-transform">
            <img
              src={HERO_ASSETS.sky}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="h-full w-full object-fill"
            />
          </div>

        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { left: '24%', top: '20%', size: 14, delay: '0s' },
              { left: '68%', top: '18%', size: 12, delay: '-0.45s' },
              { left: '42%', top: '29%', size: 11, delay: '-0.9s' },
            ].map((bird, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  birdRefs.current[idx] = el;
                }}
                className="absolute opacity-0 will-change-[transform,opacity]"
                style={{ left: bird.left, top: bird.top }}
              >
                <svg
                  width={bird.size}
                  height={bird.size * 0.55}
                  viewBox="0 0 24 14"
                  fill="none"
                  className="temple-bird-flap"
                  style={{ animationDelay: bird.delay }}
                >
                  <path
                    d="M1 10C4.5 4.2 8.8 4.4 12 9.4C15.2 4.4 19.5 4.2 23 10"
                    stroke="rgba(32, 68, 96, 0.52)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>

    {/* LAYER 2: Separated Lit Cumulus Clouds Drifting Independently Across Upper Sky */}
    <div ref={cloudsScrollRef} className="absolute inset-0 z-[15] will-change-transform">
      <div
        ref={cloudsTiltRef}
        className={`h-full w-full transition-opacity duration-500 will-change-transform ${
          assetsReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div ref={cloudsDriftRef} className="h-full w-full scale-[1.06] will-change-transform">
          <img
            src={HERO_ASSETS.clouds}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-full w-full object-fill"
          />
        </div>
      </div>
    </div>

    {/* LAYER 3 & 4: Golden Sandstone Temple Gopuram + Rigged HD Doorway Corridor Detail */}
    <div ref={templeScrollRef} className="absolute inset-0 z-20 will-change-transform">
      <div
        ref={templeTiltRef}
        className={`relative h-full w-full transition-opacity duration-500 will-change-transform ${
          assetsReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img
          src={HERO_ASSETS.temple}
          alt="Golden sandstone South Indian temple gopuram, brass bell archway and courtyard"
          draggable={false}
          className="h-full w-full object-fill"
        />

        {/*
          Locked as child inside templeTiltRef at exact inverse 1/2.68 scale around (50.0%, 89.3%)
          covering (283, 1134, 337, 756) of the 903×2025 master so scroll zoom moves both identically with 0px slip.
        */}
        <div
          ref={entranceOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] opacity-0 will-change-opacity"
          style={{
            transform: `scale(${ENTRANCE_INVERSE_SCALE})`,
            transformOrigin: DOORWAY_PIVOT.matchOrigin,
            WebkitMaskImage:
              'radial-gradient(ellipse 96% 96% at 50% 50%, #000 76%, rgba(0,0,0,0.65) 90%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 96% 96% at 50% 50%, #000 76%, rgba(0,0,0,0.65) 90%, transparent 100%)',
          }}
        >
          <img
            src={HERO_ASSETS.entrance}
            alt=""
            draggable={false}
            className="h-full w-full object-fill"
          />
        </div>

        {/* Subtle sunlit warmth inside the distant sanctuary corridor opening during Stage 5 entry */}
        <div
          ref={corridorGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[75.8%] z-[6] h-[16%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-opacity"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 252, 232, 0.85) 0%, rgba(255, 236, 184, 0.36) 52%, transparent 80%)',
          }}
        />
      </div>
    </div>

    {/* LAYER 5: Upper Flowering Green Branches & White Blossoms (matte cleaned, edge-bled for tilt safety) */}
    <div
      ref={branchesScrollRef}
      className="absolute inset-0 z-30 will-change-[transform,opacity]"
    >
      <div
        ref={branchesTiltRef}
        className={`h-full w-full transition-opacity duration-500 will-change-transform ${
          assetsReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div ref={branchesSwayRef} className="h-full w-full will-change-transform">
          <img
            src={HERO_ASSETS.branches}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-full w-full origin-top scale-[1.06] object-fill"
          />
        </div>
      </div>
    </div>
    </div>
  </div>
);
