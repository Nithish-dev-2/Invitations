import React from 'react';

/* Desktop/tablet-only details column that sits beside an invitation card
   (hidden on phones by responsive-spreads.css, so the mobile layout is untouched). */

type Row = { icon: 'date' | 'time' | 'venue'; label: string; value: React.ReactNode; note?: React.ReactNode };
type Action = { href: string; label: string; primary?: boolean };

interface SpreadDetailsProps {
  className?: string;
  ariaLabel: string;
  eyebrow: string;
  title: string;
  script?: string;
  intro: React.ReactNode;
  rows: Row[];
  actions: Action[];
  closing?: string;
}

const icons: Record<Row['icon'], React.ReactNode> = {
  date: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4m8-4v4" /><path d="m12 12.8.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.85-1.6.85.3-1.8-1.3-1.2 1.8-.3.8-1.6Z" fill="currentColor" strokeWidth="0" /></svg>
  ),
  time: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
  ),
  venue: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
  ),
};

export const SpreadDetails: React.FC<SpreadDetailsProps> = ({ className = '', ariaLabel, eyebrow, title, script, intro, rows, actions, closing }) => (
  <aside className={`spread-details ${className}`} aria-label={ariaLabel}>
    <p className="spread-details__eyebrow">{eyebrow}</p>
    <p className="spread-details__title">
      {title}
      {script && <em>{script}</em>}
    </p>
    <div className="spread-details__rule" aria-hidden="true"><span /><i /><span /></div>
    <p className="spread-details__intro">{intro}</p>
    <dl className="spread-details__rows">
      {rows.map((r) => (
        <div className="spread-details__row" key={r.label}>
          <span className="spread-details__icon" aria-hidden="true">{icons[r.icon]}</span>
          <dt>{r.label}</dt>
          <dd>
            {r.value}
            {r.note && <small>{r.note}</small>}
          </dd>
        </div>
      ))}
    </dl>
    <div className="spread-details__actions">
      {actions.map((a) => (
        <a key={a.label} className={a.primary ? 'is-primary' : undefined} href={a.href} target="_blank" rel="noopener noreferrer">
          {a.label}
        </a>
      ))}
    </div>
    {closing && <p className="spread-details__closing">{closing}</p>}
  </aside>
);
