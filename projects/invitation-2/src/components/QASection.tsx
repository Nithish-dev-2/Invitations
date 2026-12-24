import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Sparkles, MapPin, Users, Phone, ChevronDown } from 'lucide-react';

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
    icon: <Calendar className="w-4 h-4 text-[#DFBE82]" />,
  },
  {
    id: 2,
    question: 'What should I wear?',
    answer:
      'The dress code is traditional or smart casual. As most of the celebration will be outdoors, we recommend wearing something breathable and comfortable for Malaysian weather (and dancing after!). You may also want to skip the stilettos, as walking on grass can be a little tricky.',
    icon: <Sparkles className="w-4 h-4 text-[#DFBE82]" />,
  },
  {
    id: 3,
    question: 'How do I get to the venue?',
    answer:
      "We're so excited to experience this beautiful venue with you! It is located up a fairly steep hill, with limited parking. We recommend getting dropped off or taking a Grab, especially if you plan to enjoy a drink or two!",
    icon: <MapPin className="w-4 h-4 text-[#DFBE82]" />,
  },
  {
    id: 4,
    question: 'Can I bring a plus one? / Are children welcome?',
    answer:
      "As much as we'd love to celebrate with everyone, we're only able to accommodate the guests named on the invitation. Thank you so much for understanding.",
    icon: <Users className="w-4 h-4 text-[#DFBE82]" />,
  },
  {
    id: 5,
    question: 'Who should I contact if I have questions?',
    answer: "If you have any questions or special requirements (e.g. dietary requirements), please feel free to reach out to:",
    icon: <Phone className="w-4 h-4 text-[#DFBE82]" />,
    contacts: [
      { name: 'Venu', phone: '+60 16-345 6288', href: 'tel:+60163456288' },
      { name: 'Dhivya', phone: '+61 479 197 523', href: 'tel:+61479197523' },
    ],
  },
];

export const QASection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="qa-section"
      className="relative w-full pt-14 pb-12 px-5 select-none bg-[#030D1B] overflow-hidden"
    >
      <div className="w-full max-w-[390px] mx-auto text-center relative z-10">
        {/* Header */}
        <div className="mb-7 space-y-1">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant text-[34px] sm:text-[40px] font-bold text-[#F7EEDB] leading-none pt-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            Helpful notes
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-cormorant text-[14.5px] sm:text-[15.5px] text-[#DFBE82] italic pt-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
          >
            Everything you need to know for our celebration
          </motion.p>
        </div>

        {/* Q&A Accordion */}
        <div className="text-left divide-y divide-[#DFBE82]/20 border-y border-[#DFBE82]/20">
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
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-[#DFBE82]/5 select-none rounded-lg px-1.5"
                >
                  <div className="flex items-center space-x-3 min-w-0 pr-3">
                    <div className="w-8 h-8 rounded-full bg-[#081526]/90 border border-[#DFBE82]/40 flex items-center justify-center shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <span
                      className={`font-cormorant text-[17px] sm:text-[18.5px] font-bold leading-snug transition-colors ${
                        isOpen
                          ? 'text-[#DFBE82]'
                          : 'text-[#F7EEDB] group-hover:text-[#DFBE82]'
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 text-[#DFBE82]'
                        : 'text-[#DFBE82]/60 group-hover:text-[#DFBE82]'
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
                      <div className="pl-11 pr-2 pb-4 pt-0.5">
                        <p className="font-cormorant text-[15px] sm:text-[16px] text-[#E2D5C3] leading-relaxed font-normal">
                          {item.answer}
                        </p>

                        {item.contacts && (
                          <div className="flex flex-wrap items-center gap-2 pt-3.5">
                            {item.contacts.map((contact) => (
                              <a
                                key={contact.name}
                                href={contact.href}
                                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#0D223B]/90 hover:bg-[#122A47] text-[#F7EEDB] border border-[#DFBE82]/40 font-cinzel text-[10.5px] font-semibold tracking-wider transition-all shadow-sm active:scale-95"
                              >
                                <Phone className="w-3 h-3 text-[#DFBE82]" />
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

export default QASection;
