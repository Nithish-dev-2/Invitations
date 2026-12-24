import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import venueLotusBg from '../assets/venue-lotus-pavilion.webp';
import { WEDDING_DETAILS } from '../weddingDetails';
import './venue.css';

/**
 * Full-bleed 9:16 Wedding Venue section directly following Save the Date,
 * featuring Shiva & Parvathy beside a sunlit lotus pond and wedding pavilion,
 * editorial Bengaluru venue details, an illustrated venue map card, and
 * a burgundy & gold Get Directions button.
 */
export const VenueSection: React.FC = () => {
  const reduced = useReducedMotion();
  const { venue } = WEDDING_DETAILS;

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.72,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="venue"
      aria-label="Wedding venue and directions"
      className="venue-section relative overflow-hidden"
    >
      <div className="venue-stage">
        <img
          src={venueLotusBg}
          alt="Shiva and Parvathy seated on carved stone steps beside a sunrise lotus pond facing a decorated stone wedding pavilion."
          className="venue-bg"
        />
        <div className="venue-top-blend" aria-hidden="true" />
        <div className="venue-sunbloom" aria-hidden="true" />

        <div className="venue-glints" aria-hidden="true">
          <span className="venue-glint venue-glint--1" />
          <span className="venue-glint venue-glint--2" />
          <span className="venue-glint venue-glint--3" />
        </div>

        {/* Upper-sky Venue Header */}
        <header className="venue-header">
          <motion.div {...reveal(0)} className="venue-eyebrow-row">
            <span aria-hidden="true" className="venue-eyebrow-rule" />
            <p className="venue-eyebrow">{venue.eyebrow}</p>
            <span aria-hidden="true" className="venue-eyebrow-rule venue-eyebrow-rule--right" />
          </motion.div>

          <motion.h2 {...reveal(0.08)} className="venue-title">
            <span className="venue-title-main">{venue.nameLine1}</span>
          </motion.h2>

          {/* Outlined Gold Lotus Flourish Divider */}
          <motion.svg
            {...reveal(0.16)}
            aria-hidden="true"
            viewBox="0 0 240 28"
            fill="none"
            className="venue-divider"
          >
            <line
              x1="4"
              y1="15"
              x2="94"
              y2="15"
              stroke="#b8843b"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <line
              x1="146"
              y1="15"
              x2="236"
              y2="15"
              stroke="#b8843b"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <g stroke="#b8843b" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <path d="M120 4C123.5 8.5 123.5 15 120 19C116.5 15 116.5 8.5 120 4Z" />
              <path d="M120 19C114.5 17 111 11.8 113.2 7.5C115.8 9.2 118 13.2 120 19Z" />
              <path d="M120 19C125.5 17 129 11.8 126.8 7.5C124.2 9.2 122 13.2 120 19Z" />
              <path d="M120 19C112 19.4 107.4 16 108.6 12C111.6 13 115 15.5 120 19Z" />
              <path d="M120 19C128 19.4 132.6 16 131.4 12C128.4 13 125 15.5 120 19Z" />
              <path d="M109.5 21.5C115.5 23.3 124.5 23.3 130.5 21.5" />
            </g>
          </motion.svg>

          {/* Pin + Address Lines */}
          <motion.div {...reveal(0.24)} className="venue-address-block">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 30"
              fill="none"
              className="venue-pin-icon"
            >
              <path
                d="M12 1.5C6.75 1.5 2.5 5.75 2.5 11C2.5 18.2 12 28.5 12 28.5C12 28.5 21.5 18.2 21.5 11C21.5 5.75 17.25 1.5 12 1.5Z"
                fill="#9b6423"
              />
              <circle cx="12" cy="11" r="3.6" fill="#fcf5ee" />
            </svg>

            <address className="venue-address-lines">
              {venue.addressLines.map((line) => (
                <span key={line} className="venue-address-line">
                  {line}
                </span>
              ))}
            </address>
          </motion.div>
        </header>

        {/* Illustrated venue map and directions CTA attached as one themed panel */}
        <motion.div
          {...reveal(0.18)}
          className="venue-map-panel"
          role="region"
          aria-label={`Map and directions to ${venue.nameLine1}`}
        >
          <div className="venue-map-card">
            <img
              className="venue-map-iframe"
              src="/invitation-22/windsong-estate-illustrated-map.webp"
              alt={`Illustrated map showing ${venue.nameLine1} beside the lake, near KV Layout and Brindavan Layout`}
            />
            <a
              className="venue-map-link"
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${venue.nameLine1} in Google Maps`}
            >
              <span>Maps</span>
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
                <path d="M9 2h5v5M14 2 7 9M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <motion.a
            {...reveal(0.24)}
            href={venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-cta"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="venue-cta__icon"
            >
              <path d="M21.4 2.6a1 1 0 0 0-1.05-.2L2.8 9.2a1 1 0 0 0-.05 1.85l7.2 3.15 3.15 7.2a1 1 0 0 0 .92.6h.05a1 1 0 0 0 .9-.65l6.8-17.55a1 1 0 0 0-.37-1.2Z" />
            </svg>
            <span>{venue.ctaLabel}</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
