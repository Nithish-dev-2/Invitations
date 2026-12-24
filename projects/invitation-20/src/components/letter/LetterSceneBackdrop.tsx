import React from 'react';

interface LetterSceneBackdropProps {
  bgSrc: string;
}

interface FloatingParticle {
  id: string;
  left: string;
  top: string;
  size: string;
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
  kind: 'jasmine' | 'rose' | 'mote';
}

/** Foreground village courtyard, kuthuvilakku lamp, and postbox ambient particles. */
const COURTYARD_PARTICLES: FloatingParticle[] = [
  { id: 'jasmine-left', left: '14%', top: '76%', size: '11px', dx: 12, dy: -26, rot: 72, duration: 5.8, delay: 0.2, kind: 'jasmine' },
  { id: 'jasmine-lamp', left: '24%', top: '85%', size: '10px', dx: 14, dy: -28, rot: -65, duration: 6.4, delay: 1.5, kind: 'jasmine' },
  { id: 'jasmine-mid', left: '46%', top: '79%', size: '11px', dx: -10, dy: -26, rot: 54, duration: 6.1, delay: 2.3, kind: 'jasmine' },
  { id: 'jasmine-postbox-1', left: '78%', top: '72%', size: '12px', dx: -14, dy: -30, rot: -75, duration: 6.0, delay: 0.8, kind: 'jasmine' },
  { id: 'jasmine-postbox-2', left: '88%', top: '82%', size: '10px', dx: -12, dy: -26, rot: 68, duration: 5.7, delay: 3.1, kind: 'jasmine' },
  { id: 'rose-veranda', left: '59%', top: '70%', size: '11px', dx: 11, dy: 24, rot: 85, duration: 6.9, delay: 1.2, kind: 'rose' },
  { id: 'rose-postbox', left: '84%', top: '87%', size: '12px', dx: -14, dy: -28, rot: -92, duration: 6.6, delay: 2.6, kind: 'rose' },
  { id: 'mote-lamp-1', left: '19%', top: '80%', size: '6px', dx: 10, dy: -28, rot: 0, duration: 4.5, delay: 0.4, kind: 'mote' },
  { id: 'mote-lamp-2', left: '17%', top: '83%', size: '5px', dx: -8, dy: -24, rot: 0, duration: 5.1, delay: 2.0, kind: 'mote' },
  { id: 'mote-door', left: '58%', top: '76%', size: '6px', dx: 12, dy: -22, rot: 0, duration: 4.9, delay: 1.1, kind: 'mote' },
  { id: 'mote-postbox', left: '77%', top: '74%', size: '5px', dx: -11, dy: -26, rot: 0, duration: 4.7, delay: 1.8, kind: 'mote' },
];

/** Subtle sunlit jasmine motes drifting near the painted parchment floral clusters. */
const PARCHMENT_MOTES: FloatingParticle[] = [
  { id: 'card-mote-tl-1', left: '19%', top: '21%', size: '6px', dx: 14, dy: -16, rot: 0, duration: 5.6, delay: 0.6, kind: 'mote' },
  { id: 'card-mote-tl-2', left: '23%', top: '18%', size: '4px', dx: 10, dy: -12, rot: 0, duration: 4.8, delay: 2.5, kind: 'mote' },
  { id: 'card-mote-br-1', left: '82%', top: '57%', size: '6px', dx: -12, dy: -18, rot: 0, duration: 5.4, delay: 1.3, kind: 'mote' },
  { id: 'card-mote-br-2', left: '79%', top: '54%', size: '5px', dx: -10, dy: -14, rot: 0, duration: 6.2, delay: 3.4, kind: 'mote' },
];

const renderParticleNode = (p: FloatingParticle, topCss: string) => {
  if (p.kind === 'mote') {
    return (
      <span
        key={p.id}
        data-letter-particle
        data-dx={p.dx}
        data-dy={p.dy}
        data-rot={p.rot}
        data-duration={p.duration}
        data-delay={p.delay}
        className="absolute rounded-full bg-[#ffebb0] opacity-0"
        style={{
          left: p.left,
          top: topCss,
          width: p.size,
          height: p.size,
          boxShadow: '0 0 8px 2px rgba(255, 218, 118, 0.78)',
        }}
      />
    );
  }

  return (
    <span
      key={p.id}
      data-letter-particle
      data-dx={p.dx}
      data-dy={p.dy}
      data-rot={p.rot}
      data-duration={p.duration}
      data-delay={p.delay}
      className="absolute opacity-0"
      style={{
        left: p.left,
        top: topCss,
        width: p.size,
        height: p.size,
      }}
    >
      <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
        <path
          d="M8 1.5C10.8 4 12.6 7.5 11.2 11.4C10.2 14 5.8 14 4.8 11.4C3.4 7.5 5.2 4 8 1.5Z"
          fill={p.kind === 'rose' ? '#be231e' : '#fff8e4'}
        />
      </svg>
    </span>
  );
};

/**
 * Vintage village veranda, kuthuvilakku lamp, and red postbox backdrop for the letter section,
 * enriched with golden-hour sunbeam, postal seal shimmer, dual-harmonic oil lamp glow, and drifting petals.
 */
export const LetterSceneBackdrop: React.FC<LetterSceneBackdropProps> = ({ bgSrc }) => {
  return (
    <div
      data-letter-scene
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={bgSrc}
        alt="Tilted vintage Indian wedding parchment card with temple stamp above a warmly lit porch, brass oil lamp, and garlanded red postbox"
        loading="eager"
        decoding="async"
        className="h-full w-full object-fill"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.02) 0.8%, rgba(0, 0, 0, 0.08) 1.6%, rgba(0, 0, 0, 0.22) 2.6%, rgba(0, 0, 0, 0.45) 3.8%, rgba(0, 0, 0, 0.72) 5.0%, rgba(0, 0, 0, 0.92) 6.3%, black 7.5%, black 96.4%, rgba(0, 0, 0, 0.65) 98.3%, rgba(0, 0, 0, 0.25) 99.4%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.02) 0.8%, rgba(0, 0, 0, 0.08) 1.6%, rgba(0, 0, 0, 0.22) 2.6%, rgba(0, 0, 0, 0.45) 3.8%, rgba(0, 0, 0, 0.72) 5.0%, rgba(0, 0, 0, 0.92) 6.3%, black 7.5%, black 96.4%, rgba(0, 0, 0, 0.65) 98.3%, rgba(0, 0, 0, 0.25) 99.4%, transparent 100%)',
        }}
      />

      {/* Warm golden-hour diagonal sunbeam sweeping softly across the parchment */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[6%] top-[12%] bottom-[38%] overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 82% 82% at 50% 50%, black 46%, transparent 96%)',
          WebkitMaskImage: 'radial-gradient(ellipse 82% 82% at 50% 50%, black 46%, transparent 96%)',
        }}
      >
        <div
          data-letter-sunbeam
          className="h-full w-[58%] -skew-x-12 opacity-0 mix-blend-screen"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 244, 206, 0.28) 38%, rgba(255, 232, 168, 0.42) 50%, rgba(255, 244, 206, 0.22) 64%, transparent 100%)',
          }}
        />
      </div>

      {/* Circular India Post Kalasam cancellation postmark stamp pulse (x=68.71%, y=20.73%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '68.71%', top: '20.73%', width: '12.5%', aspectRatio: '1 / 1' }}
      >
        <div
          data-letter-postmark-ring
          className="h-full w-full rounded-full border-2 border-dashed border-[#8a261d]/60 opacity-0"
        />
        <div
          data-letter-postmark-glow
          className="absolute inset-[-15%] rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 224, 152, 0.55) 0%, rgba(212, 118, 42, 0.18) 54%, transparent 76%)',
          }}
        />
      </div>

      {/* Red Indian Postbox slot envelope dispatch glow (x=77.55%, y=74.05%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '77.55%', top: '74.05%', width: '24%', height: '12%' }}
      >
        <div
          data-letter-postbox-glow
          className="h-full w-full rounded-full opacity-0 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 234, 174, 0.62) 0%, rgba(255, 176, 78, 0.24) 50%, transparent 76%)',
          }}
        />
      </div>

      {/* Left Kuthuvilakku Brass Oil Lamp Dual-Harmonic Flame (x=19.14%, y=80.36%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '19.14%', top: '80.36%', width: '24%', aspectRatio: '1 / 1' }}
      >
        <div
          data-letter-lamp
          className="h-full w-full rounded-full mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255,248,205,0.74) 0%, rgba(255,194,82,0.38) 32%, rgba(255,136,34,0.10) 64%, transparent 78%)',
          }}
        />
        <div
          data-letter-lamp-core
          className="absolute inset-[26%] rounded-full mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255,254,235,0.88) 0%, rgba(255,214,112,0.42) 48%, transparent 76%)',
          }}
        />
      </div>

      {/* Background Home Doorway Warmth (x=58.41%, y=76.05%) */}
      <div
        aria-hidden="true"
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: '58.41%', top: '76.05%', width: '32%', height: '20%' }}
      >
        <div
          data-letter-porch
          className="h-full w-full rounded-full mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,212,112,0.36) 0%, rgba(246,158,56,0.12) 48%, transparent 76%)',
          }}
        />
      </div>

      {/* Sunlit motes near top-left & bottom-right painted jasmine clusters */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[14%] bottom-[38%] overflow-hidden"
      >
        {PARCHMENT_MOTES.map((p) =>
          renderParticleNode(p, `${((parseFloat(p.top) - 14) / 48) * 100}%`)
        )}
      </div>

      {/* Gentle Floating Petals & Dusk Motes around the postbox, lamp & veranda */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[63%] bottom-[6%] overflow-hidden"
      >
        {COURTYARD_PARTICLES.map((p) =>
          renderParticleNode(p, `${((parseFloat(p.top) - 63) / 31) * 100}%`)
        )}
      </div>
    </div>
  );
};
