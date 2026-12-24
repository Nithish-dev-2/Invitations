import React, { useEffect, useState, useCallback, useId } from 'react';

/**
 * Custom event name for triggering the flying doves celebration.
 */
export const DOVES_TRIGGER_EVENT = 'wedding:trigger-flying-doves';

/**
 * Imperative trigger function that dispatches the flying doves event.
 * Can be called anywhere in the app (e.g. on Save the Date reveal or RSVP submission).
 */
export const triggerFlyingDoves = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DOVES_TRIGGER_EVENT));
  }
};

interface DoveData {
  id: number;
  startX: number; // percentage vw
  startY: number; // percentage vh
  endX: number;   // percentage vw
  endY: number;   // percentage vh
  curveX: number; // bezier arc offset
  curveY: number;
  scale: number;
  flightDuration: number; // seconds
  delay: number; // seconds
  flapDuration: number; // seconds
  direction: 1 | -1; // 1 = right, -1 = left
  tiltAngle: number; // degrees
  withOliveBranch: boolean;
  opacity: number;
}

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  symbol: string;
}

export const FlyingDoves: React.FC = () => {
  const [activeFlocks, setActiveFlocks] = useState<{ id: number; doves: DoveData[]; sparkles: SparkleParticle[] }[]>([]);
  const baseId = useId();

  const spawnFlock = useCallback(() => {
    const flockId = Date.now();

    // 12 Graceful doves with organic variations in size, flight path, and timing
    const doveConfigs: DoveData[] = [
      // ── The Bride & Groom Lead Pair (Soaring close together towards the light) ──
      {
        id: 1,
        startX: 42,
        startY: 78,
        endX: 108,
        endY: -15,
        curveX: 25,
        curveY: -45,
        scale: 1.15,
        flightDuration: 3.8,
        delay: 0,
        flapDuration: 0.28,
        direction: 1,
        tiltAngle: -18,
        withOliveBranch: true,
        opacity: 0.98,
      },
      {
        id: 2,
        startX: 36,
        startY: 82,
        endX: 104,
        endY: -10,
        curveX: 22,
        curveY: -42,
        scale: 1.05,
        flightDuration: 3.9,
        delay: 0.12,
        flapDuration: 0.3,
        direction: 1,
        tiltAngle: -16,
        withOliveBranch: true,
        opacity: 0.96,
      },

      // ── Companion Doves Soaring to the Left ──
      {
        id: 3,
        startX: 58,
        startY: 80,
        endX: -14,
        endY: -12,
        curveX: -28,
        curveY: -40,
        scale: 1.08,
        flightDuration: 3.7,
        delay: 0.18,
        flapDuration: 0.27,
        direction: -1,
        tiltAngle: 18,
        withOliveBranch: true,
        opacity: 0.95,
      },
      {
        id: 4,
        startX: 64,
        startY: 84,
        endX: -10,
        endY: -8,
        curveX: -24,
        curveY: -38,
        scale: 0.95,
        flightDuration: 4.1,
        delay: 0.32,
        flapDuration: 0.31,
        direction: -1,
        tiltAngle: 15,
        withOliveBranch: false,
        opacity: 0.92,
      },

      // ── High Altitude / Center Ascending Doves ──
      {
        id: 5,
        startX: 48,
        startY: 74,
        endX: 72,
        endY: -22,
        curveX: 10,
        curveY: -55,
        scale: 0.85,
        flightDuration: 4.2,
        delay: 0.25,
        flapDuration: 0.26,
        direction: 1,
        tiltAngle: -24,
        withOliveBranch: true,
        opacity: 0.88,
      },
      {
        id: 6,
        startX: 52,
        startY: 76,
        endX: 28,
        endY: -20,
        curveX: -12,
        curveY: -52,
        scale: 0.8,
        flightDuration: 4.3,
        delay: 0.42,
        flapDuration: 0.29,
        direction: -1,
        tiltAngle: 22,
        withOliveBranch: false,
        opacity: 0.85,
      },

      // ── Gentle Trailing Flock ──
      {
        id: 7,
        startX: 40,
        startY: 86,
        endX: 112,
        endY: 5,
        curveX: 30,
        curveY: -35,
        scale: 0.92,
        flightDuration: 3.6,
        delay: 0.55,
        flapDuration: 0.28,
        direction: 1,
        tiltAngle: -14,
        withOliveBranch: false,
        opacity: 0.9,
      },
      {
        id: 8,
        startX: 62,
        startY: 88,
        endX: -16,
        endY: 8,
        curveX: -32,
        curveY: -32,
        scale: 0.88,
        flightDuration: 3.8,
        delay: 0.65,
        flapDuration: 0.32,
        direction: -1,
        tiltAngle: 14,
        withOliveBranch: false,
        opacity: 0.88,
      },
      {
        id: 9,
        startX: 45,
        startY: 85,
        endX: 95,
        endY: -18,
        curveX: 20,
        curveY: -48,
        scale: 0.72,
        flightDuration: 4.4,
        delay: 0.8,
        flapDuration: 0.25,
        direction: 1,
        tiltAngle: -20,
        withOliveBranch: false,
        opacity: 0.78,
      },
      {
        id: 10,
        startX: 55,
        startY: 87,
        endX: 8,
        endY: -15,
        curveX: -20,
        curveY: -46,
        scale: 0.7,
        flightDuration: 4.5,
        delay: 0.95,
        flapDuration: 0.27,
        direction: -1,
        tiltAngle: 20,
        withOliveBranch: false,
        opacity: 0.75,
      },
      {
        id: 11,
        startX: 47,
        startY: 90,
        endX: 85,
        endY: -10,
        curveX: 18,
        curveY: -45,
        scale: 0.65,
        flightDuration: 4.6,
        delay: 1.1,
        flapDuration: 0.26,
        direction: 1,
        tiltAngle: -17,
        withOliveBranch: false,
        opacity: 0.7,
      },
    ];

    // Trailing Golden Stardust and Sparkle Particles
    const sparkles: SparkleParticle[] = [];
    const sparkleColors = ['#FFE8A3', '#E5BA76', '#FFFFFF', '#FDF8EC', '#C69F54'];
    const sparkleSymbols = ['✦', '✨', '⋆', '•', '✧'];

    for (let i = 0; i < 28; i++) {
      sparkles.push({
        id: i,
        x: 35 + Math.random() * 30, // spawn near dove origin zone
        y: 65 + Math.random() * 25,
        size: 9 + Math.random() * 11,
        color: sparkleColors[i % sparkleColors.length],
        delay: 0.1 + Math.random() * 1.6,
        duration: 1.8 + Math.random() * 1.4,
        symbol: sparkleSymbols[i % sparkleSymbols.length],
      });
    }

    setActiveFlocks((prev) => [...prev, { id: flockId, doves: doveConfigs, sparkles }]);

    // Auto cleanup after flock completes flight animation
    setTimeout(() => {
      setActiveFlocks((prev) => prev.filter((f) => f.id !== flockId));
    }, 5500);
  }, []);

  useEffect(() => {
    const handleTrigger = () => {
      spawnFlock();
    };

    window.addEventListener(DOVES_TRIGGER_EVENT, handleTrigger);
    return () => {
      window.removeEventListener(DOVES_TRIGGER_EVENT, handleTrigger);
    };
  }, [spawnFlock]);

  if (activeFlocks.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden select-none"
    >
      <style>{`
        @keyframes doveWingNearStroke {
          0% {
            transform: rotate(0deg) scaleY(1);
          }
          100% {
            transform: rotate(26deg) scaleY(0.32) translateY(8px);
          }
        }
        @keyframes doveWingFarStroke {
          0% {
            transform: rotate(0deg) scaleY(1);
          }
          100% {
            transform: rotate(-22deg) scaleY(0.38) translateY(6px);
          }
        }
        @keyframes doveBodyOscillation {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          100% {
            transform: translateY(-3.5px) rotate(-1.5deg);
          }
        }
        @keyframes sparkleTwinkleFall {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0) scale(0.3) rotate(0deg);
          }
          30% {
            opacity: 0.95;
            transform: translate3d(${Math.random() > 0.5 ? 8 : -8}px, -12px, 0) scale(1.15) rotate(45deg);
          }
          80% {
            opacity: 0.75;
          }
          100% {
            opacity: 0;
            transform: translate3d(${Math.random() > 0.5 ? 18 : -18}px, 35px, 0) scale(0.2) rotate(120deg);
          }
        }
      `}</style>

      {/* SVG Linear Gradients Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <linearGradient id={`doveWingGrad_${baseId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#FAF7F2" />
            <stop offset="100%" stopColor="#EAE1D3" />
          </linearGradient>
          <linearGradient id={`doveFarWingGrad_${baseId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EBE3D8" />
            <stop offset="100%" stopColor="#D5CBBF" />
          </linearGradient>
          <linearGradient id={`doveBodyGrad_${baseId}`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FAF7F2" />
            <stop offset="100%" stopColor="#EAE1D3" />
          </linearGradient>
          <linearGradient id={`goldOliveGrad_${baseId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE8A3" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#AA7C11" />
          </linearGradient>
        </defs>
      </svg>

      {/* Render Active Flocks */}
      {activeFlocks.map((flock) => (
        <React.Fragment key={flock.id}>
          {/* Stardust Sparkles */}
          {flock.sparkles.map((sparkle) => (
            <div
              key={`sparkle_${flock.id}_${sparkle.id}`}
              className="absolute pointer-events-none font-serif leading-none"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                color: sparkle.color,
                fontSize: `${sparkle.size}px`,
                textShadow: `0 0 10px ${sparkle.color}, 0 0 18px rgba(255,232,163,0.8)`,
                animation: `sparkleTwinkleFall ${sparkle.duration}s cubic-bezier(0.25, 1, 0.5, 1) ${sparkle.delay}s forwards`,
              }}
            >
              {sparkle.symbol}
            </div>
          ))}

          {/* Doves */}
          {flock.doves.map((dove) => {
            const widthPx = 95 * dove.scale;
            const heightPx = 72 * dove.scale;

            // Generate CSS flight keyframe for this specific dove path
            const animName = `doveFlight_${flock.id}_${dove.id}`;
            const flightKeyframe = `
              @keyframes ${animName} {
                0% {
                  opacity: 0;
                  transform: translate3d(${dove.startX}vw, ${dove.startY}vh, 0) scale(${dove.scale * 0.75}) scaleX(${dove.direction}) rotate(${dove.tiltAngle * 0.5}deg);
                }
                12% {
                  opacity: ${dove.opacity};
                  transform: translate3d(${dove.startX + (dove.endX - dove.startX) * 0.15 + dove.curveX * 0.3}vw, ${dove.startY + (dove.endY - dove.startY) * 0.15 + dove.curveY * 0.25}vh, 0) scale(${dove.scale * 0.95}) scaleX(${dove.direction}) rotate(${dove.tiltAngle}deg);
                }
                50% {
                  opacity: ${dove.opacity};
                  transform: translate3d(${dove.startX + (dove.endX - dove.startX) * 0.55 + dove.curveX}vw, ${dove.startY + (dove.endY - dove.startY) * 0.55 + dove.curveY}vh, 0) scale(${dove.scale}) scaleX(${dove.direction}) rotate(${dove.tiltAngle}deg);
                }
                85% {
                  opacity: ${dove.opacity * 0.9};
                }
                100% {
                  opacity: 0;
                  transform: translate3d(${dove.endX}vw, ${dove.endY}vh, 0) scale(${dove.scale * 0.88}) scaleX(${dove.direction}) rotate(${dove.tiltAngle * 0.8}deg);
                }
              }
            `;

            return (
              <React.Fragment key={`dove_${flock.id}_${dove.id}`}>
                <style>{flightKeyframe}</style>
                <div
                  className="absolute pointer-events-none will-change-transform"
                  style={{
                    left: 0,
                    top: 0,
                    width: `${widthPx}px`,
                    height: `${heightPx}px`,
                    animation: `${animName} ${dove.flightDuration}s cubic-bezier(0.22, 0.61, 0.36, 1) ${dove.delay}s forwards`,
                    filter: 'drop-shadow(0 4px 14px rgba(255, 255, 255, 0.65)) drop-shadow(0 0 20px rgba(229, 186, 118, 0.4))',
                  }}
                >
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 120 90"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="overflow-visible"
                  >
                    {/* Far Wing (Behind Dove Body) */}
                    <g
                      style={{
                        transformOrigin: '56px 36px',
                        animation: `doveWingFarStroke ${dove.flapDuration}s ease-in-out infinite alternate`,
                      }}
                    >
                      <path
                        d="M 54 36 C 50 24, 42 12, 34 2 C 32 -1, 29 0, 31 4 C 34 11, 38 18, 41 24 C 38 23, 34 21, 32 23 C 31 25, 33 27, 36 29 C 40 33, 46 36, 52 38 Z"
                        fill={`url(#doveFarWingGrad_${baseId})`}
                        stroke="#D1C4B2"
                        strokeWidth="0.75"
                        strokeLinejoin="round"
                      />
                    </g>

                    {/* Dove Body, Head, Tail & Olive Branch */}
                    <g
                      style={{
                        animation: `doveBodyOscillation ${dove.flapDuration}s ease-in-out infinite alternate`,
                      }}
                    >
                      {/* Tail Feathers */}
                      <path
                        d="M 36 50 C 26 53, 14 58, 2 64 C 0 65, 1 67, 4 66 C 11 63, 18 59, 24 57 C 16 62, 9 68, 5 71 C 4 72, 5 73, 8 72 C 16 67, 24 62, 32 57 C 24 64, 18 71, 14 76 C 13 77, 15 78, 18 76 C 26 70, 34 63, 40 55 Z"
                        fill={`url(#doveBodyGrad_${baseId})`}
                        stroke="#D8CFBF"
                        strokeWidth="0.75"
                        strokeLinejoin="round"
                      />

                      {/* Main Torso, Breast & Head */}
                      <path
                        d="M 38 52 C 45 57, 56 60, 68 56 C 78 52, 85 44, 91 38 C 93 36, 95 34, 97 34 C 98 34, 98 33, 96 32 C 92 30, 86 29, 81 30 C 74 31, 68 34, 62 37 C 54 37, 46 42, 38 52 Z"
                        fill={`url(#doveBodyGrad_${baseId})`}
                        stroke="#D8CFBF"
                        strokeWidth="0.75"
                        strokeLinejoin="round"
                      />

                      {/* Gentle Feathery Shading on Chest */}
                      <path
                        d="M 62 48 C 69 52, 76 49, 81 44"
                        fill="none"
                        stroke="#E8DFD1"
                        strokeWidth="0.7"
                        strokeLinecap="round"
                        opacity="0.85"
                      />

                      {/* Eye (delicate holy sapphire/dark gold dot with catchlight) */}
                      <circle cx="88" cy="33.5" r="1.1" fill="#3D2E20" />
                      <circle cx="87.7" cy="33.2" r="0.35" fill="#FFFFFF" />

                      {/* Golden Beak */}
                      <path
                        d="M 96 33.5 L 103 36 L 96 37.5 Z"
                        fill={`url(#goldOliveGrad_${baseId})`}
                        stroke="#9E7412"
                        strokeWidth="0.5"
                      />

                      {/* Golden Olive Branch / Laurel Leaf */}
                      {dove.withOliveBranch && (
                        <g transform="translate(100, 36) rotate(14)">
                          {/* Curved Stem */}
                          <path
                            d="M 0 0 Q 6 4, 13 1"
                            fill="none"
                            stroke={`url(#goldOliveGrad_${baseId})`}
                            strokeWidth="1.1"
                            strokeLinecap="round"
                          />
                          {/* Leaf 1 */}
                          <path
                            d="M 4 1 Q 6 -3, 8 0 Q 6 3, 4 1 Z"
                            fill={`url(#goldOliveGrad_${baseId})`}
                          />
                          {/* Leaf 2 */}
                          <path
                            d="M 8 2 Q 10 6, 12 3 Q 10 0, 8 2 Z"
                            fill={`url(#goldOliveGrad_${baseId})`}
                          />
                          {/* Leaf 3 (tip leaf) */}
                          <path
                            d="M 12 1 Q 15 -0.5, 16 1 Q 15 2.5, 12 1 Z"
                            fill={`url(#goldOliveGrad_${baseId})`}
                          />
                        </g>
                      )}
                    </g>

                    {/* Near Wing (Front - Large, Majestic Flapping Wing) */}
                    <g
                      style={{
                        transformOrigin: '50px 40px',
                        animation: `doveWingNearStroke ${dove.flapDuration}s ease-in-out infinite alternate`,
                      }}
                    >
                      <path
                        d="M 52 40 C 47 25, 38 10, 26 -2 C 24 -5, 21 -4, 23 0 C 26 8, 30 16, 33 24 C 28 20, 23 16, 20 18 C 18 19, 20 22, 24 25 C 29 29, 34 33, 38 38 C 32 35, 27 33, 25 36 C 24 38, 27 40, 31 43 C 37 47, 44 47, 52 40 Z"
                        fill={`url(#doveWingGrad_${baseId})`}
                        stroke="#D8CFBF"
                        strokeWidth="0.85"
                        strokeLinejoin="round"
                      />
                      {/* Wing Flight Feather Textures */}
                      <path
                        d="M 33 24 C 38 28, 44 34, 48 39"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="0.75"
                        opacity="0.85"
                      />
                      <path
                        d="M 26 5 C 31 16, 38 28, 44 36"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="0.75"
                        opacity="0.85"
                      />
                    </g>
                  </svg>
                </div>
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

export default FlyingDoves;

