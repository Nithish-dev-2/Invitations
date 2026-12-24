import React, { useMemo } from 'react';

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
}

export const FallingPetalsOverlay: React.FC = () => {
  // Delicate, soft translucent white jasmine petals
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 5 + 8, // 8 - 13px
      duration: Math.random() * 7 + 10, // 10 - 17s gentle fall
      delay: Math.random() * 7,
      swayDuration: Math.random() * 3 + 3,
      opacity: Math.random() * 0.25 + 0.15, // Soft, non-distracting
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-30px] animate-[fall_linear_infinite]"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <div
            className="rounded-[60%_40%_70%_30%/50%_60%_40%_50%] bg-gradient-to-br from-white/90 via-[#F7F5EE]/80 to-[#EAE6DF]/60 animate-[sway_ease-in-out_infinite]"
            style={{
              width: `${p.size}px`,
              height: `${p.size * 1.3}px`,
              opacity: p.opacity,
              animationDuration: `${p.swayDuration}s`,
              boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
              transform: 'rotate(25deg)',
            }}
          />
        </div>
      ))}

      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px);
          }
          100% {
            transform: translateY(105vh);
          }
        }
        @keyframes sway {
          0%, 100% {
            transform: translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateX(25px) rotate(140deg);
          }
        }
      `}</style>
    </div>
  );
};

export default FallingPetalsOverlay;
