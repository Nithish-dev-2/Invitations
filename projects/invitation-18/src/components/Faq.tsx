import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../weddingDetails';
import { cinematic, sequence } from '../motion';

/*
  Good to know: the couple's portrait in a sunlit cathedral. One screen tall; the photograph
  (887 × 1774, 1 : 2) is shown whole in a centred column, never stretched, with a blurred copy
  filling the sides on wide screens. The heading sits in the dark vault above them; the questions
  rest at the foot of the picture, opening upwards, so the couple's faces always stay clear.
*/

const BACKGROUND = '/invitation-18/Assests/cc/faq-couple-cathedral.webp';
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const glow = '[text-shadow:0_1px_3px_rgba(15,6,3,.9),0_0_14px_rgba(15,6,3,.65)]';

export const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="blend-soft relative isolate flex h-[100svh] w-full justify-center overflow-hidden bg-[#1a0d06]">
      <img src={BACKGROUND} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl brightness-75" />

      <div className="relative h-[100svh] w-[50svh] shrink-0 overflow-hidden">
        <img
          src={BACKGROUND}
          alt="Clint and Cynthy standing hand in hand in a cathedral, sunlight streaming through stained-glass windows"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-fill"
        />
        {/* Gentle shade in the vault above and at the foot, never over their faces */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[28%]" style={{ background: 'linear-gradient(180deg, rgba(20,9,4,.6) 0%, rgba(20,9,4,.3) 60%, rgba(20,9,4,0) 100%)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%]" style={{ background: 'linear-gradient(180deg, rgba(74,11,24,0) 0%, rgba(92,15,30,.45) 22%, rgba(74,11,24,.72) 50%, rgba(58,8,18,.88) 78%, #3a0812 100%)' }} />

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sequence(0.12, 0.05)}
          className="absolute inset-x-0 top-[11%] flex flex-col items-center text-center"
        >
          <motion.p variants={cinematic} className={`kicker text-[min(1.1svh,2.5vw)] text-gold-light ${glow}`}>
            Questions &amp; answers
          </motion.p>
          <motion.h2 variants={cinematic} className={`mt-[1svh] font-heading text-[min(4svh,8.6vw)] leading-tight tracking-[0.01em] text-ivory ${glow}`}>
            Good to Know
          </motion.h2>
          <motion.span variants={cinematic} aria-hidden="true" className="mt-[0.6svh] flex items-center gap-[0.7svh]">
            <span className="h-px w-[4svh] bg-gradient-to-r from-transparent to-gold-light" />
            <span className="h-[0.45svh] w-[0.45svh] rotate-45 bg-gold-light" />
            <span className="h-px w-[4svh] bg-gradient-to-l from-transparent to-gold-light" />
          </motion.span>
        </motion.div>

        {/* Questions: frosted cards at the foot of the picture, opening upwards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sequence(0.1, 0.1)}
          className="absolute inset-x-[max(7%,calc(25svh_-_44vw))] bottom-[4.5%] flex flex-col gap-[1.2svh]"
        >
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                variants={cinematic}
                className={`overflow-hidden rounded-[1.4svh] border backdrop-blur-[6px] transition-colors duration-500 ${
                  isOpen ? 'border-gold bg-[#fffaf1]/95' : 'border-gold/60 bg-[#fffaf1]/88'
                } shadow-[0_8px_22px_rgba(10,3,2,0.35)]`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-[1.4svh] px-[1.8svh] py-[1.4svh] text-left"
                >
                  <span className="w-[3svh] shrink-0 text-center font-heading text-[min(1.9svh,4vw)] italic text-gold-deep">{ROMAN[i] ?? i + 1}</span>
                  <span aria-hidden="true" className="h-[2.6svh] w-px shrink-0 bg-gold/50" />
                  <span className="flex-1 font-heading text-[min(1.85svh,3.9vw)] leading-snug text-wine">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35 }} className="shrink-0 text-gold-deep">
                    <ChevronDown className="h-[2svh] w-[2svh]" strokeWidth={1.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-[1.8svh] border-t border-gold/35 pb-[1.6svh] pl-[4.4svh] pt-[1.2svh]">
                        <p className="font-serif text-[min(1.85svh,3.9vw)] italic leading-relaxed text-ink/85">{f.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
