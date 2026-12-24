import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Sparkles, X, ChevronRight } from 'lucide-react';

interface ShowcaseItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  imageSrc: string;
  tags: string[];
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'facade',
    tabLabel: 'Storefront',
    title: 'The Grand Entrance & Floral Arch',
    description: 'A striking architectural facade featuring double-height arched showcase windows, hand-crafted bronze lettering, and an opening day arch adorned with white gardenias and eucalyptus.',
    imageSrc: '/invitation-9/assets/shop-facade-hero.webp',
    tags: ['Architectural Lighting', 'Floral Installation', 'Grand Entrance'],
  },
  {
    id: 'interior',
    tabLabel: 'Atelier Salon',
    title: 'Travertine & Fluted Oak Living Room',
    description: 'Warm minimalist aesthetics centered around a monolithic curved travertine counter, illuminated brass display alcoves, and bespoke velvet seating designed for private styling.',
    imageSrc: '/invitation-9/assets/shop-interior-luxury.webp',
    tags: ['Curved Travertine', 'Bespoke Perfumery', 'Private Salon'],
  },
  {
    id: 'ribbon',
    tabLabel: 'Inauguration',
    title: 'Ceremonial Ribbon-Cutting Moments',
    description: 'An auspicious milestone celebrated with distinguished guests, golden shears, and an emerald green silk ribbon symbolizing prosperity, joy, and fresh horizons.',
    imageSrc: '/invitation-9/assets/shop-ribbon-ceremony.webp',
    tags: ['Ribbon Cutting', 'Golden Shears', 'Festive Toast'],
  },
];

export const StoreShowcaseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('facade');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const activeItem = SHOWCASE_ITEMS.find((item) => item.id === activeTab) || SHOWCASE_ITEMS[0];

  return (
    <section className="relative w-full px-4 sm:px-6 py-12 bg-[#0C1A14] text-[#FAF6EF] overflow-hidden">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16382C] border border-[#D4AF37]/40 text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Store Showcase &amp; Lookbook</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-gold-gradient font-light">
            The Atelier Experience
          </h2>
          <p className="text-xs text-[#A8BEB2] mt-1 font-light">
            A harmonious sanctuary designed for all your senses
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {SHOWCASE_ITEMS.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`py-1.5 px-3 sm:px-4 rounded-full text-xs font-cinzel tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#0A1E18] font-bold shadow-md scale-105'
                    : 'bg-[#132A20] text-[#A8BEB2] hover:text-[#FAF6EF] border border-[#D4AF37]/20'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Item Showcase Card */}
        <div className="relative rounded-2xl overflow-hidden bg-[#11241C] border border-[#D4AF37]/35 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
          <div
            className="relative w-full aspect-[4/3] overflow-hidden cursor-zoom-in group"
            onClick={() => setSelectedImage(activeItem.imageSrc)}
          >
            <img
              src={activeItem.imageSrc}
              alt={activeItem.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11241C] via-transparent to-transparent opacity-80" />

            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-[10px] text-[#F3E5AB] font-cinzel border border-white/20 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <span>View Fullscreen</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>

          <div className="p-5">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {activeItem.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#19382B] text-[#D4AF37] border border-[#D4AF37]/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-cinzel text-lg sm:text-xl text-[#FAF6EF] font-semibold">
              {activeItem.title}
            </h3>

            <p className="text-xs sm:text-[13px] font-cormorant text-[#C2D6CB] mt-1.5 leading-relaxed">
              {activeItem.description}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/20"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
