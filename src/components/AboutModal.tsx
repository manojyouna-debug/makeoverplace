import React, { useEffect } from 'react';
import { X, ArrowLeft, Sparkles, ShieldCheck, Heart, Award, CheckCircle } from 'lucide-react';
import { IMAGES, SALON_INFO } from '../data/salonData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenBooking }) => {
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
        className="relative w-full max-w-4xl max-h-[92dvh] bg-[#12100e] border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-stone-200"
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
            ABOUT MAKEOVER PLACE
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-100 mt-1">
            Where Beauty Meets Excellence in Mohali
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 mt-1">
            Located at {SALON_INFO.address}.
          </p>
        </div>

        {/* Interior Hero Shot */}
        <div className="relative aspect-[21/9] rounded-xl overflow-hidden border border-amber-900/40 mb-6">
          <img
            src={IMAGES.salonInterior}
            alt="Makeover Place Unisex Salon Interior"
            className="w-full h-full object-cover filter brightness-90 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4">
            <span className="font-script text-3xl text-amber-300">Makeover Place</span>
            <span className="text-xs text-stone-300 block">Unisex Salon · Expert Hair Services & Relaxing Spa Treatments</span>
          </div>
        </div>

        {/* Story & Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-xs sm:text-sm leading-relaxed text-stone-300">
          <div>
            <h3 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Our Philosophy
            </h3>
            <p className="font-light mb-3">
              Makeover Place was created to deliver a clean, welcoming, and attentive unisex salon experience in Shivalik City, Mohali. We combine personalized beauty consultations with expert hair services and relaxing spa treatments.
            </p>
            <p className="font-light">
              Under the personal care of Ms. Sonam and our experienced team of stylists and aestheticians, every guest enjoys detailed attention, top-notch products, and results tailored to their look.
            </p>
          </div>

          <div>
            <h3 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Hygiene & Client Comfort
            </h3>
            <ul className="space-y-2">
              {[
                'Hospital-grade autoclave instrument sterilization',
                'Single-use biodegradable towels, capes & waxing strips',
                'Ergonomic Italian leather styling chairs & scalp wash spas',
                'Private VIP bridal and aesthetician treatment suites',
                'Dedicated grooming stations tailored for both women and men'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-stone-400">
            <span>Call for inquiries: </span>
            <a href={`tel:${SALON_INFO.phoneRaw1}`} className="text-amber-300 font-mono font-bold">
              {SALON_INFO.phone1}
            </a>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg"
          >
            Book An Experience
          </button>
        </div>
        </div>

      </div>
    </div>
  );
};
