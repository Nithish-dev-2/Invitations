import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Sparkles,
  Car,
  HelpCircle,
  Phone,
  ChevronDown,
} from 'lucide-react';



interface QAItem {
  id: number;
  question: string;
  answer: string;
  icon: React.ReactNode;
  contacts?: { name: string; phone: string; href: string }[];
}

const QA_ITEMS: QAItem[] = [
  {
    id: 1,
    question: 'When should I RSVP by?',
    answer: 'Please RSVP by 1 February so we may finalise the arrangements for the day.',
    icon: <Calendar className="w-4 h-4 text-[#9B783E]" />,
  },
  {
    id: 2,
    question: 'What should I wear?',
    answer:
      'While traditional attire is encouraged, any outfit that is respectful of the occasion and our customs is perfectly fine. Footwear must be removed when you get on to the dais where the bride and groom will be seated.',
    icon: <Sparkles className="w-4 h-4 text-[#9B783E]" />,
  },
  {
    id: 3,
    question: 'Where can I park?',
    answer:
      'There is limited parking space outside the venue. If possible, we would suggest being dropped off or taking a Grab to ease traffic around the premises.',
    icon: <Car className="w-4 h-4 text-[#9B783E]" />,
  },
  {
    id: 4,
    question: 'Is the venue easily accessible?',
    answer:
      'Yes, it is. A short flight of steps takes you to the wedding hall. Lifts are available too.',
    icon: <HelpCircle className="w-4 h-4 text-[#9B783E]" />,
  },
  {
    id: 5,
    question: 'Whom should I contact if I have questions?',
    answer:
      'If you’ve got any questions, you may get in touch with:',
    icon: <Phone className="w-4 h-4 text-[#9B783E]" />,
    contacts: [
      { name: 'Venu', phone: '+60 16-345 6288', href: 'tel:+60163456288' },
      { name: 'Dhivya', phone: '+61 479 197 523', href: 'tel:+61479197523' },
    ],
  },
];

export const QASection: React.FC = () => {
  // Only one FAQ item can be open at a time; first item open initially for instant context
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="qa-section"
      className="relative w-full pt-14 pb-4 px-5 select-none"
    >
      <div className="w-full max-w-[390px] mx-auto text-center relative z-10">
        {/* Header */}
        <div className="mb-7 space-y-1">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[34px] sm:text-[40px] font-normal text-[#243626] leading-none pt-0.5"
          >
            Helpful notes
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-cormorant text-[14.5px] sm:text-[15.5px] text-[#6E593E] italic pt-1"
          >
            Everything you need to know for our celebration
          </motion.p>
        </div>

        {/* Q&A Accordion - Clean, Seamless Editorial Rows (NOT in cards) */}
        <div className="text-left divide-y divide-[#C5A869]/35 border-y border-[#C5A869]/35">
          {QA_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="transition-colors group"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-[#8C6D3B]/5 select-none rounded-lg px-1.5"
                >
                  <div className="flex items-center space-x-3 min-w-0 pr-3">
                    <div className="w-8 h-8 rounded-full bg-[#FAF5EC]/85 border border-[#C5A869]/50 flex items-center justify-center shrink-0 shadow-2xs text-[#7A5E28]">
                      {item.icon}
                    </div>
                    <span
                      className={`font-cormorant text-[18.5px] sm:text-[19.5px] font-bold leading-snug transition-colors ${
                        isOpen
                          ? 'text-[#7A5E28]'
                          : 'text-[#243626] group-hover:text-[#7A5E28]'
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 text-[#7A5E28]'
                        : 'text-[#9A8262] group-hover:text-[#7A5E28]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-12.5 pr-2 pb-4 pt-0.5">
                        <p className="font-cormorant text-[15.5px] sm:text-[16.5px] text-[#3E3120] leading-relaxed font-normal">
                          {item.answer}
                        </p>

                        {item.contacts && (
                          <div className="flex flex-wrap items-center gap-2 pt-3.5">
                            {item.contacts.map((contact) => (
                              <a
                                key={contact.name}
                                href={contact.href}
                                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#2C3E2C] hover:bg-[#1E2B1E] text-[#FAF7F2] font-cinzel text-[10.5px] font-semibold tracking-wider transition-all shadow-xs active:scale-95"
                              >
                                <Phone className="w-3 h-3 text-[#E2C37E]" />
                                <span>
                                  {contact.name}: {contact.phone}
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
