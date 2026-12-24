import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Utensils, Camera, Heart, Gift } from 'lucide-react';
import { WEDDING_DATA } from '../data/invitationData';

export const TimelineSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'rings':
        return <Heart className="w-4 h-4 text-[#FFF5CC]" />;
      case 'feast':
        return <Utensils className="w-4 h-4 text-[#FFF5CC]" />;
      case 'camera':
        return <Camera className="w-4 h-4 text-[#FFF5CC]" />;
      case 'sparkles':
        return <Gift className="w-4 h-4 text-[#FFF5CC]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#FFF5CC]" />;
    }
  };

  return (
    <section
      id="timeline"
      className="relative w-full py-16 sm:py-20 px-5 sm:px-8 bg-[#17120E] text-[#F3E8DB] overflow-hidden select-none"
    >
      <div className="relative z-10 max-w-[500px] mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
            <span className="font-cinzel text-[9.5px] uppercase tracking-[0.28em] text-[#C69F54]">
              ORDER OF CELEBRATION
            </span>
            <span className="w-6 h-[1px] bg-[#D4AF37]" />
          </div>
          <h2 className="font-cormorant text-3xl sm:text-4xl text-[#FFFFFF] font-normal tracking-wide">
            Wedding Day Itinerary
          </h2>
          <p className="font-silian text-xs text-[#E8C872] uppercase tracking-[0.2em] mt-1">
            SATURDAY, 24 JULY 2027
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative w-full pl-6 sm:pl-8 border-l-2 border-[#D4AF37]/30 space-y-8 my-2">
          {WEDDING_DATA.timeline.map((event, idx) => {
            const isNikkah = event.time === '12:30 PM';

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="relative group"
              >
                {/* Glowing Marker Dot */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isNikkah
                      ? 'bg-gradient-to-br from-[#E2B755] to-[#7D571E] border-[#FFE8A3] shadow-[0_0_20px_rgba(212,175,55,0.8)] scale-110'
                      : 'bg-[#241B14] border-[#D4AF37]/50 shadow-[0_0_10px_rgba(0,0,0,0.5)]'
                  }`}
                >
                  {getIcon(event.iconName)}
                </div>

                {/* Event Card */}
                <div
                  className={`p-5 rounded-2xl border transition-all duration-300 ${
                    isNikkah
                      ? 'bg-gradient-to-r from-[#2B2017]/95 via-[#34261C]/95 to-[#2B2017]/95 border-2 border-[#D4AF37]/60 shadow-[0_8px_30px_rgba(212,175,55,0.25)]'
                      : 'bg-[#221A14]/75 border-[#D4AF37]/25 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-cinzel text-xs sm:text-sm font-bold tracking-wider ${
                        isNikkah ? 'text-[#FFE8A3]' : 'text-[#E8C872]'
                      }`}
                    >
                      {event.time}
                    </span>
                    {isNikkah && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[8.5px] font-silian font-semibold text-[#FFF5CC] uppercase tracking-wider">
                        SACRED RITUAL
                      </span>
                    )}
                  </div>

                  <h3 className="font-cormorant text-xl sm:text-2xl text-[#FFFFFF] font-medium tracking-wide">
                    {event.title}
                  </h3>

                  <p className="font-silian text-xs text-[#CBB288] mt-1.5 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;

