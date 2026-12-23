import React from 'react';
import { MapPin, Clock, Phone, Navigation, ExternalLink } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const LocationMapSection: React.FC = () => {
  return (
    <section
      id="location"
      aria-label="Salon Location and Directions"
      className="py-16 sm:py-20 bg-[#0b0a09] border-t border-amber-900/30 relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[30rem] h-[20rem] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-cinzel text-xs tracking-[0.28em] uppercase text-amber-400/90 font-semibold block mb-2">
            FIND US ON GOOGLE MAPS
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight">
            Visit Makeover Place Salon
          </h2>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* Interactive Map + Compact Address Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Embedded Interactive Google Map (8 cols) */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-amber-500/40 bg-[#14110e] shadow-2xl shadow-black/70 min-h-[300px] sm:min-h-[380px]">
            <iframe
              title="Makeover Place Salon — Google Maps"
              src={SALON_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Location Info Card (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl border border-amber-900/40 bg-[#12100e] p-6 flex flex-col justify-between gap-5 shadow-xl shadow-black/60">
            <div className="space-y-4 text-left">
              <div>
                <h3 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Salon Address</span>
                </h3>
                <p className="text-stone-300 text-sm font-light leading-relaxed">
                  {SALON_INFO.address}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800/80">
                <h3 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Opening Hours</span>
                </h3>
                <p className="text-stone-200 text-sm font-medium">
                  Monday – Sunday: <span className="text-amber-300 font-mono">{SALON_INFO.openingHours.weekdays}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800/80">
                <h3 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Call or Enquiries</span>
                </h3>
                <a
                  href={`tel:${SALON_INFO.phoneRaw1}`}
                  className="text-amber-300 font-mono text-base font-bold hover:text-amber-200 transition-colors"
                >
                  {SALON_INFO.phone1}
                </a>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-xs tracking-wider uppercase hover:from-[#ecc464] hover:to-[#bd8c2d] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={SALON_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl border border-amber-500/35 bg-[#171410] text-amber-200 hover:border-amber-400 hover:bg-amber-500/10 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
