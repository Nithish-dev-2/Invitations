import React from 'react';
import './EngagementReceptionSection.css';
import { SpreadDetails } from './SpreadDetails';

// Google Calendar event for the reception: 12 Dec 2026, 7:00–10:00 PM IST (13:30–16:30 UTC).
const SAVE_THE_DATE_URL = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Reception · Aathi Rakesh & Lalitha Sruthi',
  dates: '20261212T133000Z/20261212T163000Z',
  details: 'Join us for an evening of celebration, music, and togetherness.',
  location: 'Raja Muthiah Mandram, Melur Main Road, K.K.Nagar, Madurai',
}).toString();

export const EngagementReceptionSection: React.FC = () => (
  <section id="engagement-reception" className="reception-invitation" aria-labelledby="engagement-reception-title">
    {/* Tablet/desktop-only details column beside the card (hidden on phones) */}
    <SpreadDetails
      className="reception-invitation__details"
      ariaLabel="Reception details"
      eyebrow="An evening to remember"
      title="Reception"
      intro={<>Join us for an evening of<br />celebration, music, and togetherness.</>}
      rows={[
        { icon: 'date', label: 'Date', value: 'Saturday, 12 December 2026' },
        { icon: 'time', label: 'Time', value: 'After 7:00 PM' },
        { icon: 'venue', label: 'Venue', value: 'Raja Muthiah Mandram', note: 'Melur Main Road, K.K.Nagar, Madurai' },
      ]}
      actions={[
        { href: 'https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai', label: 'Find your way to us' },
        { href: SAVE_THE_DATE_URL, label: 'Save the date', primary: true },
      ]}
    />
    <div className="reception-invitation__canvas">
      <div className="reception-invitation__artwork" aria-hidden="true" />
      <picture className="reception-invitation__couple">
        <source media="(min-width: 768px)" srcSet="/reception-couple-portrait.webp" />
        <img src="/reception-couple-portrait.webp" alt="Aathi Rakesh and Lalitha Sruthi together beside the temple pond" loading="lazy" decoding="async" />
      </picture>
      <div className="reception-invitation__original-photo"><img src="/sai-sravan-yashwitha/couples/WhatsApp%20Image%202026-11-16%20at%2010.41.02%20AM%20(1).webp" alt="Aathi Rakesh and Lalitha Sruthi seated together in their original outfits" loading="lazy" decoding="async" /></div>
      <header className="reception-invitation__heading">
        <h2 id="engagement-reception-title">Reception</h2>
        <div className="reception-invitation__rule" aria-hidden="true"><span /><i /><span /></div>
        <p className="reception-invitation__welcome">Join us for an evening of<br />celebration, music, and togetherness</p>
      </header>
      <div className="reception-invitation__date" aria-label="Saturday 12 December 2026, after 7 PM">
        <svg className="reception-invitation__glasses" viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m15 7 16 5-6 16c-2 6-15 2-13-5l3-16Zm34 0-16 5 6 16c2 6 15 2 13-5L49 7ZM18 31l-4 13m-7-2 14 4m25-15 4 13m7-2-14 4M29 3l3 4 3-4m-3-3v3" /></svg>
        <span className="reception-invitation__weekday">Saturday</span>
        <strong>12</strong>
        <span className="reception-invitation__month">December 2026</span>
        <div className="reception-invitation__date-rule" aria-hidden="true"><i /></div>
        <p>After 7:00 PM</p>
      </div>
      <div className="reception-invitation__venue">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg>
        <h3>Raja Muthiah Mandram</h3>
        <address>Melur Main Road, K.K.Nagar, Madurai</address>
        <div className="reception-invitation__actions">
          <a href="https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai" target="_blank" rel="noopener noreferrer">Find your way to us <span aria-hidden="true">→</span></a>
          <a className="reception-invitation__save" href={SAVE_THE_DATE_URL} target="_blank" rel="noopener noreferrer">
            Save the date
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4m7-4v4" /><path d="m12 12.6.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3.9-1.8Z" fill="currentColor" strokeWidth="0" /></svg>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

