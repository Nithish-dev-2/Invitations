import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Scissors,
  Eye,
  Utensils,
  FlaskConical,
  Gift,
  Clock,
  Wine,
} from 'lucide-react';
import { SCHEDULE_ITEMS } from '../data/invitationData';

export const TimelineSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors':
        return <Scissors className="w-4 h-4 text-[#F3E5AB]" />;
      case 'Eye':
        return <Eye className="w-4 h-4 text-[#F3E5AB]" />;
      case 'Utensils':
        return <Wine className="w-4 h-4 text-[#F3E5AB]" />;
      case 'FlaskConical':
        return <FlaskConical className="w-4 h-4 text-[#F3E5AB]" />;
      case 'Gift':
        return <Gift className="w-4 h-4 text-[#F3E5AB]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#F3E5AB]" />;
    }
  };

  return (
    <section id="schedule" className="relative w-full px-4 sm:px-6 py-12 bg-[#F6F3EB] text-[#19221D]">
      <div className="max-w-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#122A21] text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Inauguration Day Program</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-[#122A21] tracking-wide mt-1">
            Order of Celebrations
          </h2>

          <p className="text-xs text-[#5D7065] mt-1.5 font-light">
            Saturday, November 14, 2026 • Dress Elegantly
          </p>

          <div className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-3" />
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D4AF37]/40 ml-4 sm:ml-6 space-y-8">
          {SCHEDULE_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Timeline Node Icon Circle */}
              <div className="absolute -left-[37px] sm:-left-[45px] top-1 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#122A21] border-2 border-[#D4AF37] shadow-md flex items-center justify-center group-hover:scale-110 group-hover:bg-[#1A3D31] transition-transform">
                {getIcon(item.iconName)}
              </div>

              {/* Event Content Card */}
              <div className="bg-[#FFFDF9] rounded-xl p-4 sm:p-5 border border-[#E3D6BA] shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.08)] transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-cinzel text-xs sm:text-sm font-bold text-[#A67C1E] tracking-wider">
                    {item.time}
                  </span>
                  <span className="text-[9.5px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[#EFE7D5] text-[#143327]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-cinzel text-base sm:text-lg font-semibold text-[#122A21] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs font-cormorant text-[#475C51] mt-1.5 leading-relaxed text-[13px] sm:text-[14px]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
