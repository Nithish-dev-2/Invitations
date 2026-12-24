import React from 'react';
import { motion } from 'framer-motion';
import { celebrationAsset, type CelebrationEvent } from './celebrationEvents';

interface CelebrationCardProps {
  event: CelebrationEvent;
  /** Enables Framer Motion staggered copy settle when switching cards in the carousel. */
  animateText?: boolean;
}

/**
 * Shared 2:3 Celebration event card using the text-free WebP illustration as the entire card face,
 * with centered, balanced heirloom editorial HTML typography in the lower ivory zone.
 */
export const CelebrationCard: React.FC<CelebrationCardProps> = ({ event, animateText = false }) => {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <article
      className="pp-card-face"
      aria-label={`${event.name} — ${event.displayDate} · ${event.displayTime}`}
    >
      <img
        src={celebrationAsset(event.image)}
        alt={event.imageAlt}
        draggable={false}
        decoding="async"
        className="pp-card-face-img"
      />

      {/* Warm champagne foil light sweep across the paper surface during initial entrance */}
      <span aria-hidden="true" className="pp-card-foil-sweep" />

      <div className="pp-card-text">
        {animateText ? (
          <>
            <motion.h3
              className="pp-card-title"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease }}
            >
              {event.name}
            </motion.h3>

            <motion.span
              aria-hidden="true"
              className="pp-card-rule"
              initial={{ opacity: 0, scaleX: 0.25 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.14, ease }}
            />

            <motion.p
              className="pp-card-datetime"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.16, ease }}
            >
              <time dateTime={event.localDate}>{event.displayDate}</time>
              <span className="pp-card-dot" aria-hidden="true">
                {'\u00A0·\u00A0'}
              </span>
              <time dateTime={event.localTime}>{event.displayTime}</time>
            </motion.p>

            <motion.p
              className="pp-card-desc"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.22, ease }}
            >
              {event.caption}
            </motion.p>
          </>
        ) : (
          <>
            <h3 className="pp-card-title">{event.name}</h3>
            <span aria-hidden="true" className="pp-card-rule" />
            <p className="pp-card-datetime">
              <time dateTime={event.localDate}>{event.displayDate}</time>
              <span className="pp-card-dot" aria-hidden="true">
                {'\u00A0·\u00A0'}
              </span>
              <time dateTime={event.localTime}>{event.displayTime}</time>
            </p>
            <p className="pp-card-desc">{event.caption}</p>
          </>
        )}
      </div>
    </article>
  );
};

export default CelebrationCard;
