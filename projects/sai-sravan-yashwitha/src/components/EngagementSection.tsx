import React from 'react';
import './EngagementSection.css';
import { SpreadDetails } from './SpreadDetails';

// Google Calendar event for the engagement: 12 Dec 2026, 5:00–6:30 PM IST (11:30–13:00 UTC).
const ENGAGEMENT_CALENDAR_URL = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Engagement · Aathi Rakesh & Lalitha Sruthi',
  dates: '20261212T113000Z/20261212T130000Z',
  details: 'A promise made with love, surrounded by the people we cherish.',
  location: 'Raja Muthiah Mandram, Melur Main Road, K.K.Nagar, Madurai',
}).toString();


export const EngagementSection: React.FC = () => (
  <div className="engagement-stage">
  <section id="engagement" className="engagement-moment" aria-labelledby="engagement-title">
    <picture className="engagement-moment__couple">
      <source media="(min-width: 768px)" srcSet="/engagement-couple-portrait.webp" />
      <img src="/engagement-couple-portrait.webp" alt="Aathi Rakesh and Lalitha Sruthi together" loading="lazy" decoding="async" />
    </picture>
    <div className="engagement-moment__content reveal-fade-up">
      <p className="engagement-moment__eyebrow">The promise before forever</p>
      <svg className="engagement-moment__rings" viewBox="0 0 80 52" fill="none" aria-hidden="true">
        <circle cx="30" cy="31" r="17" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="51" cy="31" r="17" stroke="currentColor" strokeWidth="1.5" />
        <path d="m30 2 6 7-6 7-6-7 6-7Zm21 6 4 5-4 5-4-5 4-5Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M19 5 15 2m26 2 3-3M9 17H4m65-3h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <h2 id="engagement-title">Engagement <em>Ceremony</em></h2>
      <p className="engagement-moment__intro">A promise made with love,<br />surrounded by the people we cherish.</p>
      <div className="engagement-moment__when">
        <time dateTime="2026-12-12T17:00:00+05:30"><span>Saturday</span><strong>12 December 2026</strong></time>
        <span className="engagement-moment__separator" aria-hidden="true" />
        <p><span>The evening begins</span><strong>5:00 – 6:30 PM</strong></p>
      </div>
      <p className="engagement-moment__venue">Raja Muthiah Mandram <span>·</span> Madurai</p>
      <a
        className="engagement-moment__directions"
        href="https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        Get Directions
      </a>
    </div>
    <div className="engagement-moment__transition" aria-hidden="true"><span />And then, we celebrate<span /></div>
  </section>
  {/* Tablet/desktop-only details column beside the card (hidden on phones) */}
  <SpreadDetails
    className="engagement-stage__details"
    ariaLabel="Engagement details"
    eyebrow="The promise before forever"
    title="Engagement"
    script="Ceremony"
    intro={<>A promise made with love,<br />surrounded by the people we cherish.</>}
    rows={[
      { icon: 'date', label: 'Date', value: 'Saturday, 12 December 2026' },
      { icon: 'time', label: 'Time', value: '5:00 – 6:30 PM', note: 'The evening begins' },
      { icon: 'venue', label: 'Venue', value: 'Raja Muthiah Mandram', note: 'Melur Main Road, K.K.Nagar, Madurai' },
    ]}
    actions={[
      { href: 'https://www.google.com/maps/search/?api=1&query=Raja%20Muthiah%20Mandram%2C%20Melur%20Main%20Road%2C%20K.K.Nagar%2C%20Madurai', label: 'Get directions' },
      { href: ENGAGEMENT_CALENDAR_URL, label: 'Save the date', primary: true },
    ]}
    closing="And then, we celebrate"
  />
  </div>
);
