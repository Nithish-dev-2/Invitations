import React, { useState } from 'react';
import { MapPin, Navigation, Car, Train, Phone, Copy, Check } from 'lucide-react';
import { EVENT_DATA } from '../data/invitationData';

export const VenueSection: React.FC = () => {
  const [addressCopied, setAddressCopied] = useState(false);

  const copyAddress = () => {
    const fullAddress = `${EVENT_DATA.locationName}, ${EVENT_DATA.address}, ${EVENT_DATA.city}`;
    navigator.clipboard.writeText(fullAddress);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2500);
  };

  return (
    <section id="venue" className="relative w-full px-4 sm:px-6 py-12 bg-[#F5F2EA] text-[#19221D]">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#122A21] text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Store Location &amp; Directions</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-[#122A21] tracking-wide">
            The Flagship Destination
          </h2>
          <p className="text-xs text-[#5D7065] mt-1 font-light">
            Conveniently situated in the heart of the luxury quarter
          </p>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-2.5" />
        </div>

        {/* Venue Card */}
        <div className="bg-[#FFFDF9] rounded-2xl border border-[#E3D6BA] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] space-y-6">
          <div className="text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#A67C1E] font-semibold">
              ATELIER &amp; BOUTIQUE
            </span>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#122A21] mt-0.5">
              {EVENT_DATA.locationName}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#2E4237] mt-1">
              {EVENT_DATA.address}, {EVENT_DATA.city}
            </p>
            <p className="text-[11px] text-[#697D71] mt-0.5 italic">
              Landmark: {EVENT_DATA.landmark}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href={EVENT_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#122A21] hover:bg-[#1A3D31] text-[#FAF6EF] text-xs font-cinzel tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Google Maps</span>
            </a>

            <a
              href={EVENT_DATA.wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#122A21] hover:bg-[#1A3D31] text-[#FAF6EF] text-xs font-cinzel tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-[#33CCFF]" />
              <span>Waze</span>
            </a>

            <button
              onClick={copyAddress}
              className="py-2.5 px-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F2ECE0] text-[#122A21] border border-[#D4AF37]/50 text-xs font-cinzel tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {addressCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#A67C1E]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* Amenities & Transport Info */}
          <div className="pt-4 border-t border-[#E8DEC7] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#EFE8D6] flex items-center justify-center shrink-0">
                <Car className="w-4 h-4 text-[#122A21]" />
              </div>
              <div>
                <span className="font-semibold text-[#122A21] block">Valet Parking</span>
                <span className="text-[11px] text-[#697D71]">
                  Complimentary valet at main entrance foyer.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#EFE8D6] flex items-center justify-center shrink-0">
                <Train className="w-4 h-4 text-[#122A21]" />
              </div>
              <div>
                <span className="font-semibold text-[#122A21] block">Transit / MRT</span>
                <span className="text-[11px] text-[#697D71]">
                  Bukit Bintang Station (Exit C, 2 mins walk).
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#EFE8D6] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#122A21]" />
              </div>
              <div>
                <span className="font-semibold text-[#122A21] block">Concierge Desk</span>
                <span className="text-[11px] text-[#697D71]">{EVENT_DATA.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
