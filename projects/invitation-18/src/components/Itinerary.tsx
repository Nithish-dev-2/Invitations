import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Shirt } from 'lucide-react';
import { ITINERARY, type ItineraryDay } from '../weddingDetails';
import { cinematic, sequence } from '../motion';
import { Heading, longDate } from './ui';

/*
  Our celebrations: the two days written on ivory parchment cards on wine velvet, each edged in gold
  with carved lilies and sealed with a burgundy ribbon and a wax cross. Each card is shown at its
  own shape, never stretched, and its wording is sized to the card's width (cqw), so it always
  sits inside the gold border: Day One (the pre-wedding celebration) on the shorter card, Day Two
  (the Holy Matrimony and the reception) on the taller one.
*/

const SHORT_CARD = '/invitation-18/Assests/cc/day-card-short.webp'; // 768 × 591
const TALL_CARD = '/invitation-18/Assests/cc/day-card-tall.webp'; // 767 × 1188

const Detail: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <li className="flex items-center gap-[2cqw] text-left">
    <span className="flex w-[4.4cqw] shrink-0 justify-center text-gold-deep">{icon}</span>
    <span>{children}</span>
  </li>
);

const icon = 'h-[4cqw] w-[4cqw]';

/** One day's wording, centred on its card; the detail lines form one block with their icons in a column. */
const DayCard: React.FC<{ day: ItineraryDay; className: string }> = ({ day, className }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={sequence(0.08, 0.05)}
    className={`absolute inset-x-[11%] flex flex-col items-center justify-center text-center ${className}`}
  >
    <motion.p variants={cinematic} className="mr-[-0.3em] font-label text-[3.2cqw] font-semibold uppercase tracking-[0.3em] text-[#7a5420]">
      {day.label}
    </motion.p>
    <motion.p variants={cinematic} className="mt-[0.6cqw] whitespace-nowrap font-serif text-[4.6cqw] font-semibold italic leading-tight text-ink/85">
      {longDate(day.date)}
    </motion.p>
    <motion.h3 variants={cinematic} className="mt-[1.4cqw] whitespace-nowrap font-heading text-[6.8cqw] leading-tight text-wine">
      {day.title}
    </motion.h3>
    <motion.span variants={cinematic} aria-hidden="true" className="mt-[1.6cqw] flex items-center gap-[1.2cqw]">
      <span className="h-px w-[11cqw] bg-gradient-to-r from-transparent to-gold" />
      <span className="h-[1.1cqw] w-[1.1cqw] rotate-45 bg-wine" />
      <span className="h-px w-[11cqw] bg-gradient-to-l from-transparent to-gold" />
    </motion.span>

    <div className="mt-[2.6cqw] flex w-full flex-col items-center gap-[4cqw]">
      {day.events.map((e, i) => (
        <motion.div key={e.title} variants={cinematic} className={`flex w-full flex-col items-center ${i ? 'border-t border-gold/40 pt-[4cqw]' : ''}`}>
          {day.events.length > 1 && <p className="font-heading text-[5.8cqw] italic leading-tight text-wine">{e.title}</p>}
          <ul className={`inline-flex flex-col gap-[1.1cqw] font-serif text-[4.6cqw] font-medium leading-snug text-ink/90 ${day.events.length > 1 ? 'mt-[1.6cqw]' : ''}`}>
            <Detail icon={<Clock className={icon} strokeWidth={1.6} />}>{e.time ?? <span className="italic">Time to be announced</span>}</Detail>
            <Detail icon={<MapPin className={icon} strokeWidth={1.6} />}>{e.venue}</Detail>
            <Detail icon={<Shirt className={icon} strokeWidth={1.6} />}>
              {e.dressCode ? `Dress code: ${e.dressCode}` : <span className="italic">Dress code to be announced</span>}
            </Detail>
          </ul>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export const Itinerary: React.FC = () => (
  <section id="celebrations" className="velvet relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-[3svh] pt-[4svh]">
    <Heading kicker="Two days of joy" title="Our Celebrations" tone="dark" />

    <div className="mt-[2.2svh] flex w-[min(39svh,90vw)] flex-col items-center gap-[2svh]">
      {ITINERARY[0] && (
        <div className="relative aspect-[768/591] w-full drop-shadow-[0_10px_18px_rgba(20,3,8,0.45)] [container-type:inline-size]">
          <img src={SHORT_CARD} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full" />
          <DayCard day={ITINERARY[0]} className="bottom-[11%] top-[23%]" />
        </div>
      )}
      {ITINERARY[1] && (
        <div className="relative aspect-[767/1188] w-full drop-shadow-[0_10px_18px_rgba(20,3,8,0.45)] [container-type:inline-size]">
          <img src={TALL_CARD} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full" />
          <DayCard day={ITINERARY[1]} className="bottom-[9%] top-[16%]" />
        </div>
      )}
    </div>
  </section>
);
