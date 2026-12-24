import React from 'react';
import { motion } from 'framer-motion';
import { DressCodeColor } from '../data/weddingData';

interface ColorSwatchProps {
  color: DressCodeColor;
  index: number;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({ color, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center gap-2 group shrink-0"
    >
      {/* Outer circular frame with delicate white/ivory ring */}
      <div
        className="w-13 h-13 sm:w-16 sm:h-16 rounded-full border border-white/70 p-[3px] transition-all duration-300 group-hover:scale-105 shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
      >
        <div
          className="w-full h-full rounded-full transition-transform duration-300 group-hover:scale-95"
          style={{ backgroundColor: color.hex }}
          title={`${color.name} (${color.hex})`}
        />
      </div>

      {/* Label in elegant serif font matching reference design */}
      <span className="text-[12.5px] sm:text-[14px] font-serif text-white font-normal text-center tracking-wide drop-shadow-xs">
        {color.name}
      </span>
    </motion.div>
  );
};
