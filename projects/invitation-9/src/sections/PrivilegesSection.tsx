import React from 'react';
import { Gift, Percent, Flame, Trophy, Award } from 'lucide-react';
import { PRIVILEGES_DATA } from '../data/invitationData';

export const PrivilegesSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gift':
        return <Gift className="w-5 h-5 text-[#D4AF37]" />;
      case 'Percent':
        return <Percent className="w-5 h-5 text-[#D4AF37]" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-[#D4AF37]" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Award className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section className="relative w-full px-4 sm:px-6 py-12 bg-[#F3EFE6] text-[#19221D]">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#122A21] text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Grand Opening Benefits</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-[#122A21] tracking-wide">
            Inaugural VIP Privileges
          </h2>
          <p className="text-xs text-[#5D7065] mt-1 font-light">
            Special tokens of appreciation prepared for our esteemed guests
          </p>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-2.5" />
        </div>

        {/* 2x2 Grid of Privileges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRIVILEGES_DATA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFFDF9] rounded-xl p-5 border border-[#E3D6BA] shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:border-[#D4AF37] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F241C] flex items-center justify-center shadow-inner">
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[#EAE2CE] text-[#122A21]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#122A21]">
                  {item.title}
                </h3>
                <p className="text-[11px] font-medium text-[#A67C1E] mt-0.5">
                  {item.subtitle}
                </p>

                <p className="text-xs font-cormorant text-[#4F6358] mt-2 leading-relaxed text-[13px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
