import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export interface LuxuryOption {
  label: string;
  value: string | number;
}

interface LuxurySelectProps {
  id?: string;
  value: string | number;
  onChange: (value: any) => void;
  options: (string | number | LuxuryOption)[];
  placeholder?: string;
  className?: string;
  openDirection?: 'up' | 'down';
  sharpCorners?: boolean;
  textSize?: 'sm' | 'base';
}

export const LuxurySelect: React.FC<LuxurySelectProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  className = '',
  openDirection = 'down',
  sharpCorners = false,
  textSize = 'base',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Normalize and deduplicate options
  const normalizedOptions: LuxuryOption[] = [];
  const seenValues = new Set<string>();
  options.forEach((opt) => {
    const item: LuxuryOption =
      typeof opt === 'object' && opt !== null ? opt : { label: String(opt), value: opt };
    const key = String(item.value);
    if (!seenValues.has(key)) {
      seenValues.add(key);
      normalizedOptions.push(item);
    }
  });

  const selectedOption = normalizedOptions.find(
    (opt) => String(opt.value) === String(value)
  );

  const fontClass = textSize === 'sm' ? 'text-xs sm:text-[13px]' : 'text-sm sm:text-[15px]';

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full bg-[#FFFDF9] hover:bg-white border ${
          isOpen
            ? 'border-[#6F2335] ring-1 ring-[#6F2335]/25 bg-white shadow-xs'
            : 'border-[#DFC8BE] hover:border-[#6F2335]/60'
        } ${fontClass} text-[#2F181C] py-2.5 sm:py-3 px-3.5 sm:px-4 ${
          sharpCorners ? 'rounded-none' : 'rounded-xl'
        } outline-none transition-all duration-200 flex items-center justify-between font-serif text-left cursor-pointer shadow-xs`}
      >
        <span className={`truncate pr-2 ${!selectedOption ? 'text-[#9B827B]' : 'text-[#2F181C]'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            isOpen ? (openDirection === 'up' ? '-rotate-180 text-[#6F2335]' : 'rotate-180 text-[#6F2335]') : 'text-[#6F2335]'
          }`}
        />
      </button>

      {/* Luxury Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: openDirection === 'up' ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openDirection === 'up' ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            role="listbox"
            className={`absolute left-0 right-0 z-50 bg-[#FFFDF9] border border-[#D8B17C]/80 ${
              sharpCorners ? 'rounded-none' : 'rounded-2xl'
            } shadow-[0_16px_36px_rgba(40,12,18,0.28)] py-1.5 max-h-52 overflow-y-auto scrollbar-none ${
              openDirection === 'up' ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top'
            }`}
          >
            {normalizedOptions.map((opt) => {
              const isSelected = String(opt.value) === String(value);
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-[calc(100%-8px)] mx-1 my-0.5 ${
                    sharpCorners ? 'rounded-none' : 'rounded-lg'
                  } text-left py-2 px-3 ${fontClass} font-serif flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F2DDD7] text-[#5C1B28] font-medium'
                      : 'text-[#4A262E] hover:bg-[#FAF0EC] hover:text-[#631B29]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#6F2335] shrink-0 ml-1.5" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
