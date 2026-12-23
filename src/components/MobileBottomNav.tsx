import React, { useState, useEffect } from 'react';
import { Home, Scissors, Calendar, Sparkles, MapPin } from 'lucide-react';

interface MobileBottomNavProps {
  onOpenBooking: () => void;
  onOpenServicesMenu: () => void;
  onOpenMap: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onOpenBooking,
  onOpenServicesMenu,
  onOpenMap
}) => {
  const [activeSection, setActiveSection] = useState<'home' | 'services' | 'offers'>('home');

  useEffect(() => {
    const handleScroll = () => {
      const offersEl = document.getElementById('special-offers');
      const servicesEl = document.getElementById('services');
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      if (servicesEl && scrollPos >= servicesEl.offsetTop) {
        setActiveSection('services');
      } else if (offersEl && scrollPos >= offersEl.offsetTop) {
        setActiveSection('offers');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string, key: 'home' | 'services' | 'offers') => {
    setActiveSection(key);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#0c0b0a]/95 backdrop-blur-xl border-t border-amber-500/30 shadow-[0_-10px_35px_rgba(0,0,0,0.85)] pb-[env(safe-area-inset-bottom)]"
    >
      {/* Subtle top gold accent hairline */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent pointer-events-none" />

      <div className="grid grid-cols-5 items-end px-2 pt-1.5 pb-2 max-w-md mx-auto">
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => scrollToSection('home', 'home')}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
            activeSection === 'home' ? 'text-amber-300' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Home className={`w-[18px] h-[18px] ${activeSection === 'home' ? 'stroke-[2.2]' : 'stroke-[1.7]'}`} />
          <span className="text-[10px] font-cinzel tracking-wider font-semibold">Home</span>
        </button>

        {/* 2. Services */}
        <button
          type="button"
          onClick={onOpenServicesMenu}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
            activeSection === 'services' ? 'text-amber-300' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Scissors className="w-[18px] h-[18px] stroke-[1.7]" />
          <span className="text-[10px] font-cinzel tracking-wider font-semibold">Services</span>
        </button>

        {/* 3. Center Elevated Book CTA */}
        <div className="flex flex-col items-center justify-end -mt-5">
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f0c969] via-[#d4a33b] to-[#a6781e] text-[#120d04] flex items-center justify-center shadow-[0_0_20px_rgba(217,170,67,0.45)] ring-4 ring-[#0c0b0a] active:scale-95 transition-transform cursor-pointer"
            aria-label="Book Appointment"
          >
            <Calendar className="w-5 h-5 stroke-[2.2]" />
          </button>
          <span className="text-[10px] font-cinzel tracking-wider font-bold text-amber-300 mt-1">
            Book
          </span>
        </div>

        {/* 4. Offers */}
        <button
          type="button"
          onClick={() => scrollToSection('special-offers', 'offers')}
          className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg transition-colors cursor-pointer ${
            activeSection === 'offers' ? 'text-amber-300' : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Sparkles className={`w-[18px] h-[18px] ${activeSection === 'offers' ? 'stroke-[2.2]' : 'stroke-[1.7]'}`} />
          <span className="text-[10px] font-cinzel tracking-wider font-semibold">Offers</span>
        </button>

        {/* 5. Location */}
        <button
          type="button"
          onClick={onOpenMap}
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-stone-400 hover:text-amber-300 transition-colors cursor-pointer"
        >
          <MapPin className="w-[18px] h-[18px] stroke-[1.7]" />
          <span className="text-[10px] font-cinzel tracking-wider font-semibold">Visit</span>
        </button>
      </div>
    </nav>
  );
};
