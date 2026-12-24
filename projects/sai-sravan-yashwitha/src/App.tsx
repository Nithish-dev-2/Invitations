import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { BackgroundMusicController } from './components/BackgroundMusicController';
import { RsvpForm } from './components/RsvpForm';
import { installDragScroll } from './dragScroll';
import './invitation.css';

const SITE = 'https://exquisite-mistyrose-lapwing-87.hostingersite.com/';
const labels = ['The couple', 'Our families', 'Celebrations', 'Wedding', 'Reception', 'With love'];
const art = (name: string) => `/sai-sravan-yashwitha/invitation/site/${name}.webp`;
const maps = [
  'https://www.google.com/maps/search/?api=1&query=SDP+Palace+Sannatammanahalli+Katamnallur+Gate+Bangalore',
  'https://www.google.com/maps/search/?api=1&query=Shubham+Celebrations+Kalyanamasthu+Hall+Bachupally+Road+Miyapur+Hyderabad',
];
const WEDDING_AT = Date.parse('2026-12-19T20:15:00+05:30');
// Separate links for each family: a link containing "groom" (?groom, ?=groom, ?side=groom) shows only the
// groom's ceremonies, one containing "bride" only the bride's; the plain link shows both.
type Side = 'groom' | 'bride';
function linkSide(): Side | null {
  let query = window.location.search.toLowerCase();
  try { query = decodeURIComponent(query); } catch { /* keep the raw query */ }
  const groom = query.includes('groom'), bride = query.includes('bride');
  return groom === bride ? null : groom ? 'groom' : 'bride';
}
function initialPage() { const match = window.location.hash.match(/^#slide-([1-6])$/); return match ? Number(match[1]) - 1 : -1; }

// The corrected video has the sacred symbols baked into every moving frame.
function IntroPage({ onOpen, print = false }: { onOpen?: () => void; print?: boolean }) {
  const [opening, setOpening] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [still] = useState(() => print || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const alt = 'Shanku, Namam and Chakra above a golden temple, maroon envelope, lotus wax seal and tassels';
  const image = <img className="intro-envelope-art" src="/sai-sravan-yashwitha/invitation/intro-envelope-sacred.webp" alt={alt} fetchPriority="high" />;
  const media = still || videoFailed ? image : <video className="intro-envelope-art" src="/sai-sravan-yashwitha/invitation/intro-envelope-sacred.mp4" poster="/sai-sravan-yashwitha/invitation/intro-envelope-sacred.webp" autoPlay muted loop playsInline preload="auto" aria-label={alt} onLoadedMetadata={(event) => { event.currentTarget.playbackRate = 0.8; }} onError={() => setVideoFailed(true)} />;
  const open = () => {
    if (opening) return;
    setOpening(true);
    window.dispatchEvent(new Event('invitation-open'));
    window.setTimeout(() => onOpen?.(), still ? 0 : 550);
  };
  return <section className={`intro-envelope${print ? ' print-cover' : ''}${opening ? ' is-opening' : ''}`} aria-label="Wedding invitation envelope">
    {print
      ? <a className="envelope-trigger" href={SITE}>{image}</a>
      : <button className="envelope-trigger" type="button" aria-label="Open Invitation" onClick={open}>{media}<span className="visually-hidden">Click to Open</span></button>}
  </section>;
}

function Countdown() {
  const [remaining, setRemaining] = useState(() => Math.max(0, WEDDING_AT - Date.now()));
  useEffect(() => { const timer = window.setInterval(() => setRemaining(Math.max(0, WEDDING_AT - Date.now())), 1000); return () => window.clearInterval(timer); }, []);
  const values = [Math.floor(remaining / 86400000), Math.floor(remaining / 3600000) % 24, Math.floor(remaining / 60000) % 60, Math.floor(remaining / 1000) % 60];
  return <div className="countdown-wrap">
    <p className="caps small">{remaining ? 'Counting down to our forever' : 'Our forever has begun'}</p>
    <div className="countdown" role="timer" aria-label="Countdown to the wedding">
      {values.map((v, i) => <div key={i}><strong>{String(v).padStart(2, '0')}</strong><span>{['Days', 'Hours', 'Mins', 'Secs'][i]}</span></div>)}
    </div>
  </div>;
}

const Ganesha = () => <img className="ganesha" src={art('ganesha')} alt="Lord Ganesha" />;
const Divider = ({ gold = false }: { gold?: boolean }) => <img className="divider" src={art(gold ? 'divider-gold' : 'divider-maroon')} alt="" aria-hidden="true" />;

function CoupleNames() {
  const brideFirst = linkSide() === 'bride';
  return <><span>{brideFirst ? 'Yashwitha' : 'Sai Sravan'}</span><em>&amp;</em><span>{brideFirst ? 'Sai Sravan' : 'Yashwitha'}</span></>;
}

function Couple() {
  return <>
    <img className="logo" src="/sai-sravan-yashwitha/invitation/site/logo-transparent.webp" alt="Sai Sravan and Yashwitha floral monogram" />
    <p className="caps title-caps">Together</p>
    <Divider />
    <p className="caps small invitation-eyebrow">A beautiful beginning</p>
    <p className="invite-line">With love and our families,<br />we invite you to celebrate the wedding of</p>
    <h1 className="names"><CoupleNames /></h1>
    <div className="date-row">
      <p className="caps date"><span>Saturday</span><span className="meta-dot" aria-hidden="true">·</span><span>December 19, 2026</span></p>
      <p className="caps small city"><span className="meta-dot city-dot" aria-hidden="true">·</span><span>Bangalore</span></p>
    </div>
    <div className="tablet-divider" aria-hidden="true"><Divider /></div>
    <Countdown />
  </>;
}

function ParentProfile({ bride }: { bride: boolean }) {
  return <>
    <h2 className="names single">{bride ? 'Yashwitha' : 'Sai Sravan'}</h2>
    <p className="script-line">{bride ? 'daughter of' : 'son of'}</p>
    <p className="parent-names">{bride ? 'Mr. Sivaramakrishna Veeravalli' : 'Mr. Venkateswara Rao Surapaneni'}<br /><b>&amp;</b><br />{bride ? 'Mrs. Malathi Veeravalli' : 'Mrs. Sai Lakshmi Surapaneni'}</p>
  </>;
}

function Parents() {
  const brideFirst = linkSide() === 'bride';
  return <>
    <Ganesha />
    <p className="caps blessing-head">With the blessings of<br /><span>our beloved parents</span></p>
    <ParentProfile bride={brideFirst} />
    <div className="with-divider"><Divider /><p className="script-line">with</p></div>
    <ParentProfile bride={!brideFirst} />
    <div className="parents-bottom-divider" aria-hidden="true"><Divider /></div>
    <p className="invite-line">cordially invite you to <br className="tablet-br" />celebrate their wedding</p>
  </>;
}

function Ceremony({ title, time }: { title: ReactNode; time: string }) {
  return <div className="ceremony-item"><h4>{title}</h4><p className="ceremony-time">{time}</p></div>;
}

function CelebrationDay({ bride = false }: { bride?: boolean }) {
  return <section className="celebration-day" aria-label={bride ? 'December 18 celebrations' : 'December 17 celebrations'}>
    <Ganesha />
    <p className="celebration-date">{bride ? 'December 18, 2026 (Friday)' : 'December 17, 2026 (Thursday)'}</p>
    <p className="celebration-intro">Join us for colours and celebrations</p>
    <Ceremony title="Haldi / Mangalasnanam" time="08:30 AM onwards" />
    <Divider />
    <Ceremony title={bride ? 'Pellikuthuru Event' : 'Pellikoduku Event'} time={bride ? '10:30 AM onwards' : '11:00 AM onwards'} />
    <Divider />
    <p className="celebration-venue-label">Venue</p>
    <p className="celebration-venue">{bride ? 'Bride’s Residence' : 'Groom’s Residence'}</p>
    <Divider />
    <p className="celebration-note">Two beautiful traditions,<br/>one joyful beginning.</p>
  </section>;
}

function Celebrations() {
  const side = linkSide();
  return <>
    <h2 className="visually-hidden">Our Wedding Celebrations</h2>
    <div className="celebration-flow">
      {side !== 'bride' && <CelebrationDay />}
      {side === 'bride' && <CelebrationDay bride />}
    </div>
  </>;
}

function Wedding() {
  return <>
    <p className="caps small">The auspicious moment</p>
    <h2 className="script-title">Wedding</h2>
    <p className="caps date"><span className="date-inline">Saturday, December 19, 2026</span><span className="date-calendar" aria-hidden="true"><span className="cal-side cal-left">Saturday</span><span className="cal-day">19</span><span className="cal-side cal-right">December 2026</span></span></p>
    <p className="caps time">Muhurtham · 08:15 PM</p>
    <Divider />
    <h3 className="caps venue">SDP Palace</h3>
    <p className="address">Sannatammanahalli, Katamnallur Gate,<br className="addr-br" /><span className="addr-space"> </span>Bangalore</p>
    <a className="location" href={maps[0]} target="_blank" rel="noreferrer">Click for location <span aria-hidden="true">›</span></a>
  </>;
}

function Reception() {
  return <>
    <div className="reception-symbols"><Ganesha /><img className="toast" src={art('icon-toast')} alt="" aria-hidden="true" /></div>
    <p className="caps small">An evening of love, laughter &amp; celebration</p>
    <h2 className="script-title">Reception</h2>
    <p className="caps date">Tuesday, December 22, 2026</p>
    <p className="caps time">07:00 PM onwards</p>
    <Divider gold />
    <h3 className="caps venue">Shubham Celebrations</h3>
    <p className="hall">Kalyanamasthu Hall</p>
    <p className="address">Bachupally Road, Miyapur,<br className="addr-br" /><span className="addr-space"> </span>Hyderabad</p>
    <a className="location" href={maps[1]} target="_blank" rel="noreferrer">Click for location <span aria-hidden="true">›</span></a>
  </>;
}

function Closing() {
  const side = linkSide();
  const [messageOpen, setMessageOpen] = useState(false);
  return <>
    <Ganesha />
    <p className="with-love">With Love,</p>
    <h2 className="names closing-names"><CoupleNames /></h2>
    <div className={`closing-message${messageOpen ? ' is-open' : ''}`}>
      <button className="message-toggle" type="button" aria-label={messageOpen ? 'Close our message' : 'Open our message'} aria-expanded={messageOpen} aria-controls="closing-message-body" onClick={() => setMessageOpen((value) => !value)}><span className="message-heading">A message for you</span><span className="message-rule" aria-hidden="true">◆</span><span className="message-action">Open</span><span className="message-open">Tap to unveil</span></button>
      <div id="closing-message-body" className="closing-message-body" aria-hidden={!messageOpen}>
        <h3 className="letter-heading">To our dearest family &amp; friends</h3>
        <span className="message-rule" aria-hidden="true">◆</span>
        <p className="closing-line"><span>Some moments become memories because of</span><span>the people who share them.</span></p>
        <p className="closing-line"><span>As we begin this new chapter, your presence</span><span>would make our celebration complete.</span></p>
      </div>
    </div>
    <div className="invited-by">
      <p className="caps small">Invited by</p>
      {side !== 'bride' && <>
        <p className="inviter-single-line">Surapaneni Venkateswara Rao &amp; Sai Lakshmi</p>
        <p>Jampana Ashok &amp; Niveditha</p>
      </>}
      {side !== 'groom' && <>
        <p>Veeravalli Sivaramakrishna &amp; Malathi</p>
        <p>Harika Veeravalli</p>
      </>}
    </div>
    <RsvpForm />
  </>;
}

const slides = [Couple, Parents, Celebrations, Wedding, Reception, Closing];
const PETALS = Array.from({ length: 12 }, (_, i) => ({ left: (i * 37 + 11) % 100, delay: (i * 1.7) % 11, duration: 9 + (i * 5) % 7, size: 8 + (i * 3) % 7, hue: i % 3 }));

function Petals() {
  return <div className="petals" aria-hidden="true">
    {PETALS.map((p, i) => <i key={i} className={`petal petal-${p.hue}`} style={{ left: `${p.left}%`, animationDelay: `-${p.delay}s`, animationDuration: `${p.duration}s`, width: p.size, height: p.size * 0.7 }} />)}
  </div>;
}

function Slide({ index, print = false, inView = false, onNext }: { index: number; print?: boolean; inView?: boolean; onNext?: () => void }) {
  const Content = slides[index];
  return <article id={print ? undefined : `slide-${index + 1}`} data-index={index} className={`invite-card slide-${index + 1}${inView ? ' in-view' : ''}`} aria-label={labels[index]}>
    {index === 5 && <><img className="hang hang-left" src={art('garland')} alt="" aria-hidden="true" /><img className="hang hang-right" src={art('garland')} alt="" aria-hidden="true" /><img className="hang-lamp" src={art('lamp')} alt="" aria-hidden="true" /></>}
    {index === 4 && <div className="fairy-lights" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${4 + i * 7}%`, top: `${2 + Math.sin(i / 1.6) * 3 + 4}%`, animationDelay: `${(i % 5) * 0.4}s` }} />)}</div>}
    {!print && inView && index !== 2 && <Petals />}
    {!print && <div className="section-blend" aria-hidden="true" />}
    <div className="card-content"><Content />
      {onNext && <button type="button" className="scroll-cue" onClick={onNext} aria-label="Scroll down to the next page"><span>Scroll to continue</span><i aria-hidden="true" /></button>}
    </div>
    {index === 5 && <footer className="creator-credit"><a href="https://api.whatsapp.com/send/?phone=918124548133&text=Hi%21+I%27d+like+to+create+my+own+premium+digital+invitation&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">Made with love by <span>zubizoart</span></a></footer>}
  </article>;
}

// After the envelope opens, the six pages sit one below the other and the guest scrolls down
// through them. Each page reveals its content the first time it scrolls into view, and the
// link (#slide-N) follows the page on screen.
export default function App() {
  const [opened, setOpened] = useState(() => initialPage() >= 0);
  const [active, setActive] = useState(() => Math.max(0, initialPage()));
  const [seen, setSeen] = useState<boolean[]>(() => slides.map(() => false));
  const view = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (opened && view.current) return installDragScroll(view.current);
  }, [opened]);
  const card = (i: number) => view.current?.querySelector<HTMLElement>(`#slide-${i + 1}`) || null;
  const scrollToPage = (i: number, smooth = true) => {
    const el = card(i); const box = view.current;
    if (!el || !box) return;
    try { box.scrollTo({ top: el.offsetTop, behavior: smooth ? 'smooth' : 'auto' }); } catch { box.scrollTop = el.offsetTop; }
  };
  const open = () => { if (window.location.hash !== '#slide-1') window.history.pushState(null, '', '#slide-1'); setActive(0); setOpened(true); };

  // Browser back/forward: no page in the hash returns to the envelope.
  useEffect(() => {
    const sync = () => { const p = initialPage(); if (p < 0) { setOpened(false); return; } setOpened(true); scrollToPage(p, false); };
    window.addEventListener('popstate', sync); window.addEventListener('hashchange', sync);
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); };
  }, []);

  // On opening, start at the top (or at the page named in the link) and watch which pages are visible.
  useEffect(() => {
    if (!opened) return;
    const box = view.current; if (!box) return;
    const start = Math.max(0, initialPage());
    if (start > 0) scrollToPage(start, false); else box.scrollTop = 0;
    if (typeof IntersectionObserver === 'undefined') { setSeen(slides.map(() => true)); return; }
    const ratios = slides.map(() => 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { ratios[Number((entry.target as HTMLElement).dataset.index)] = entry.intersectionRatio; });
      setSeen((prev) => { let changed = false; const next = prev.map((v, i) => { if (!v && ratios[i] > 0.12) { changed = true; return true; } return v; }); return changed ? next : prev; });
      // The page covering most of the screen is the current one; keep the link in step without adding history entries.
      let best = 0; ratios.forEach((r, i) => { if (r > ratios[best]) best = i; });
      setActive(best);
      const hash = `#slide-${best + 1}`;
      if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
    }, { root: box, threshold: [0, 0.12, 0.25, 0.5, 0.75, 1] });
    box.querySelectorAll('.invite-card').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [opened]);

  if (new URLSearchParams(window.location.search).has('print')) return <main className="print-invitation"><IntroPage print />{slides.map((_, i) => <Slide index={i} key={i} print />)}</main>;
  return <div className={`invitation-app${!opened ? ' invitation-app--intro' : ''}`}>
    <BackgroundMusicController audioUrl="/sai-sravan-yashwitha/music.mp3" />
    <div className="slide-viewport" ref={view}>
      {opened
        ? <div className="invite-stack">{slides.map((_, i) => <Slide key={i} index={i} inView={seen[i]} onNext={i === 0 ? () => scrollToPage(1) : undefined} />)}</div>
        : <IntroPage onOpen={open} />}
    </div>
  </div>;
}
