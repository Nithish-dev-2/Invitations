import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface VenueVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VenueVideoModal: React.FC<VenueVideoModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-3xl bg-[#06101D] rounded-2xl overflow-hidden border border-[#C5A059] shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#C5A059]/30 bg-[#0C1B2E]">
              <div>
                <span className="font-cinzel text-[9px] uppercase tracking-[0.25em] text-[#EAD8AE] font-bold block">
                  Venue Tour
                </span>
                <h3 className="font-cormorant text-2xl text-white font-normal m-0">
                  SM Palace, Kovilpatti
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video tour"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-[#EAD8AE]" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                title="SM Palace Kovilpatti Video Tour"
                src="https://www.youtube.com/embed/av0hTNoElCw?autoplay=1&rel=0"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-[#081626] flex items-center justify-between text-xs text-[#EAD8AE]/85 font-manrope">
              <span>Elayarasanedal Road, Kovilpatti, Tamil Nadu</span>
              <span>+91 94845 89999</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
