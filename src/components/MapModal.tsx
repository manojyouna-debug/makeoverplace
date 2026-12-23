import React, { useEffect } from 'react';
import { X, ArrowLeft, MapPin, Phone, Clock, ExternalLink, Navigation, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92dvh] bg-[#12100e] border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-stone-200"
      >
        {/* Sticky Top Navigation Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-amber-900/30 bg-[#171410] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-semibold tracking-wider text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            aria-label="Back to website"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-8">

        {/* Header */}
        <div className="mb-6 text-left">
          <span className="font-cinzel text-xs tracking-[0.25em] text-amber-400 font-semibold uppercase block">
            LOCATION & DIRECTIONS
          </span>
          <h2 className="font-serif-luxury text-3xl font-bold text-stone-100 mt-1">
            Visit Makeover Place Unisex Salon
          </h2>
          <p className="text-xs text-stone-400 mt-1">
            {SALON_INFO.address}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Map Simulation & Direct Launch (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-amber-500/40 bg-[#191612] shadow-lg shadow-black/50">
              <iframe
                title="Makeover Place Salon Location Map"
                src={SALON_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex gap-3">
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:from-amber-300 hover:to-amber-500 transition-all"
              >
                <Navigation className="w-4 h-4 text-stone-950" />
                <span>OPEN IN GOOGLE MAPS</span>
              </a>

              <a
                href={`tel:${SALON_INFO.phoneRaw1}`}
                className="py-3 px-4 rounded-xl border border-stone-700 bg-stone-900 text-stone-200 hover:text-amber-300 hover:border-amber-400/40 text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          {/* Details & Hours (5 cols) */}
          <div className="md:col-span-5 space-y-4 text-left text-xs bg-[#171410] p-5 rounded-xl border border-amber-900/40">
            <div>
              <h4 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Exact Address
              </h4>
              <p className="text-stone-300 font-light leading-relaxed">
                {SALON_INFO.address}
              </p>
            </div>

            <div className="pt-2 border-t border-stone-800">
              <h4 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Operating Timings
              </h4>
              <div className="space-y-1 font-mono text-[11px] text-stone-300">
                {SALON_INFO.openingHours.schedule.map((item) => (
                  <div key={item.day} className="flex justify-between py-0.5 border-b border-stone-800/60">
                    <span className="text-stone-400">{item.day}</span>
                    <span className="text-amber-200">{item.hours}</span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-stone-400 mt-2 italic">
                *Open 7 days a week, 9:00 AM – 9:00 PM.
              </p>
            </div>

            <div className="pt-2 border-t border-stone-800 space-y-1.5 text-[11px]">
              <span className="text-stone-400 block font-medium">Contact & Google Profile:</span>
              <div className="flex flex-col font-mono text-amber-300 gap-1">
                <a href={`tel:${SALON_INFO.phoneRaw1}`} className="hover:underline">
                  {SALON_INFO.phone1}
                </a>
                <a
                  href={SALON_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline inline-flex items-center gap-1 font-sans text-amber-200/80"
                >
                  <span>View Google Business Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </div>
        </div>

      </div>
    </div>
  );
};
