import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

const WhatsAppOfficialIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16.002 3.2C8.944 3.2 3.2 8.944 3.2 16.002c0 2.256.59 4.456 1.71 6.394L3.09 29.04l6.814-1.786a12.74 12.74 0 0 0 6.098 1.552h.005c7.056 0 12.798-5.744 12.798-12.802 0-3.42-1.332-6.634-3.75-9.052A12.717 12.717 0 0 0 16.002 3.2zm0 23.438h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-4.044 1.06 1.08-3.942-.252-.404a10.598 10.598 0 0 1-1.624-5.638c0-5.868 4.774-10.642 10.646-10.642 2.842 0 5.514 1.108 7.522 3.118a10.573 10.573 0 0 1 3.116 7.526c0 5.87-4.774 10.634-10.642 10.634zm5.838-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.722.16-.214.32-.828 1.04-1.016 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.848-1.594-1.896-1.78-2.216-.188-.32-.02-.494.14-.652.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.722-1.74-.99-2.382-.26-.626-.526-.54-.722-.55-.186-.01-.4-.012-.614-.012-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.574 1.148 3.096 1.308 3.31.16.214 2.258 3.448 5.47 4.834.764.33 1.36.528 1.826.676.768.244 1.466.21 2.018.128.616-.092 1.894-.774 2.162-1.522.266-.748.266-1.388.186-1.522-.08-.134-.294-.214-.614-.374z" />
  </svg>
);

export const FloatingActions: React.FC<FloatingActionsProps> = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-24 md:bottom-5 right-4 sm:right-6 z-40 flex flex-col items-center gap-3">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-[#181512] border border-amber-500/35 text-amber-300 hover:text-white hover:bg-amber-600 hover:border-amber-400 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center shadow-lg cursor-pointer"
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Call Button (Same Size as WhatsApp) */}
      <a
        href={`tel:${SALON_INFO.phoneRaw1}`}
        className="relative group w-12 h-12 rounded-full bg-[#1e1913] border border-amber-500/50 text-amber-300 hover:bg-amber-600 hover:text-white hover:border-amber-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center shadow-xl shadow-black/50"
        title="Call Makeover Place Salon"
        aria-label="Call Makeover Place Salon"
      >
        <Phone className="w-5 h-5 text-amber-400 group-hover:text-white transition-colors" />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#181512]/95 border border-amber-500/30 text-amber-200 text-[11px] font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg"
        >
          Call Salon
        </span>
      </a>

      {/* Official Animated Floating WhatsApp Button (Same Size & Vertically Aligned) */}
      <a
        href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Makeover%20Place%20Salon,%20I%20would%20like%20to%20inquire%20about%20booking%20and%20services.`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-12 h-12 rounded-full bg-gradient-to-br from-[#25D366] via-[#20BD5A] to-[#128C7E] text-white border border-emerald-200/50 shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.68)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp with Makeover Place Salon"
      >
        {/* Animated Emerald Pulse Ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/50 animate-ping opacity-55"
        />

        {/* Subtle Glass Sheen Sweep on Hover (clipped inside circle) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
        >
          <span className="block h-full w-6 -translate-x-10 skew-x-[-20deg] bg-white/35 blur-[1.5px] group-hover:translate-x-16 transition-transform duration-700 ease-out" />
        </span>

        {/* Official WhatsApp SVG Icon */}
        <WhatsAppOfficialIcon className="relative z-10 w-6 h-6 text-white drop-shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />

        {/* Hover Tooltip on Desktop */}
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#0f2419]/95 border border-emerald-400/40 text-emerald-200 text-[11px] font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg"
        >
          WhatsApp Chat
        </span>
      </a>
    </aside>
  );
};
