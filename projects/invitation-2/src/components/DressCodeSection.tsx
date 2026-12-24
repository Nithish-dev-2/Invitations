import React from 'react';
import { motion } from 'framer-motion';

export const DressCodeSection: React.FC = () => {
  const swatches = [
    { name: 'Dusty Blue', color: '#7C99B6' },
    { name: 'Slate Navy', color: '#1B3245' },
    { name: 'Champagne', color: '#D6C298' },
    { name: 'Pearl Cream', color: '#FAF7F0' },
  ];

  return (
    <section className="px-5 py-10 bg-[#FAFBF9] text-center">
      <div className="max-w-[360px] mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-[10px] font-cinzel tracking-[0.3em] uppercase text-[#385165] font-bold">
            Guest Attire
          </span>
          <h2 className="font-cormorant text-3xl font-bold text-[#1B3245] mt-1">
            Dress Code
          </h2>
          <div className="mt-2 w-12 h-[1px] bg-[#385165] mx-auto"></div>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#CAD8E3] shadow-sm space-y-5 text-left"
        >
          {/* Men */}
          <div className="p-3.5 rounded-xl bg-[#F2F7FA] border border-[#D6E3EC]">
            <span className="text-[10px] font-cinzel font-bold uppercase tracking-wider text-[#385165] block mb-0.5">
              Gentlemen
            </span>
            <h4 className="font-cormorant text-xl font-bold text-[#1B3245]">
              Black Tie / Formal Suiting
            </h4>
            <p className="text-xs text-[#4F6475] font-montserrat mt-0.5">
              Dinner suits, tuxedos, or elegant ethnic formal attire
            </p>
          </div>

          {/* Women */}
          <div className="p-3.5 rounded-xl bg-[#F2F7FA] border border-[#D6E3EC]">
            <span className="text-[10px] font-cinzel font-bold uppercase tracking-wider text-[#385165] block mb-0.5">
              Ladies
            </span>
            <h4 className="font-cormorant text-xl font-bold text-[#1B3245]">
              Traditional Glamour / Evening Gown
            </h4>
            <p className="text-xs text-[#4F6475] font-montserrat mt-0.5">
              Floor-length evening gowns, chic cocktail wear, or regal sarees/lehengas
            </p>
          </div>

          {/* Color Palette Inspiration */}
          <div className="pt-2 text-center">
            <span className="text-[10px] uppercase tracking-widest text-[#5C7284] font-montserrat block mb-2.5 font-medium">
              Suggested Color Palette
            </span>
            <div className="flex items-center justify-center space-x-3">
              {swatches.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-7 h-7 rounded-full shadow-sm border border-black/10"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[9px] text-[#5C7284] font-montserrat mt-1">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
