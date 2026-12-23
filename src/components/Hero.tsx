import React from 'react';
import { Calendar, Compass, Star, Crown } from 'lucide-react';
import { IMAGES, SALON_INFO } from '../data/salonData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenServicesMenu: () => void;
  onOpenReviews: () => void;
  hasAnnouncementBar?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenServicesMenu,
  onOpenReviews,
  hasAnnouncementBar = false
}) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute('playsinline', 'true');
      video.play().catch(() => {
        // Autoplay may be deferred until user interaction on strict power-saving modes
      });
    }
  }, []);

  return (
    <section
      id="home"
      className={`relative ${
        hasAnnouncementBar
          ? 'pt-[102px] sm:pt-[110px] lg:pt-[132px]'
          : 'pt-[66px] sm:pt-[74px] lg:pt-24'
      } pb-10 lg:min-h-[88vh] lg:pb-24 flex flex-col lg:flex-row lg:items-center overflow-hidden bg-[#0a0908] transition-[padding] duration-300`}
    >
      {/* Background HTML5 Video: Top Cinema Frame on Mobile, Full-Bleed Background on Desktop */}
      <div className="relative w-full aspect-[16/9] min-h-[210px] max-h-[340px] sm:max-h-[400px] lg:aspect-auto lg:min-h-0 lg:max-h-none lg:absolute lg:inset-0 lg:h-full overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={IMAGES.heroModel}
          className="w-full h-full object-cover object-center brightness-100 contrast-[1.04]"
        >
          <source src="/videos/Hair_flowing_in_luxury_salon_d16cae5f.mp4" type="video/mp4" />
        </video>
        {/* Lighter, Balanced Gradient: Keeps video bright & clearly visible on desktop and mobile */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0a0908]/72 via-[#0a0908]/25 to-transparent" />
        {/* Soft top header bar vignette */}
        <div className="absolute top-0 inset-x-0 h-16 lg:h-28 bg-gradient-to-b from-[#0a0908]/70 to-transparent" />
        {/* Soft bottom blend into content on mobile / next section on desktop */}
        <div className="absolute bottom-0 inset-x-0 h-20 lg:h-28 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/45 to-transparent" />
      </div>

      {/* Subtle Golden Ambient Glow Behind Content */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-10 w-[30rem] h-[30rem] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Decorative Gold Curved Arc Hairline in Background */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-amber-500/15 pointer-events-none hidden lg:block z-0" />
      <div className="absolute -top-16 -right-16 w-[700px] h-[700px] rounded-full border border-amber-500/10 pointer-events-none hidden lg:block z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 -mt-5 sm:-mt-6 lg:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Compact Headlines & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            
            {/* Main Headline (Compact & Balanced) */}
            <div className="mb-2.5 sm:mb-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              <h1 className="font-serif-luxury tracking-tight text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.08] text-stone-100">
                <span className="block drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">BEAUTY. LUXURY.</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ffe5a3] via-[#dfba6d] to-[#aa771c] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  CONFIDENCE.
                </span>
              </h1>
            </div>

            {/* Stylized separator banner */}
            <div className="flex items-center gap-2 sm:gap-3 my-1.5 sm:my-2.5 max-w-full">
              <span className="h-[1px] w-6 sm:w-12 bg-gradient-to-r from-transparent via-amber-500/60 to-amber-500/90 shrink-0" />
              <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.26em] uppercase text-amber-300/90 font-medium drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                ★ MAKEOVER PLACE UNISEX SALON ★
              </span>
              <span className="h-[1px] w-6 sm:w-12 bg-gradient-to-l from-transparent via-amber-500/60 to-amber-500/90 shrink-0" />
            </div>

            {/* Concise Subheading Prose */}
            <p className="text-stone-200 text-xs sm:text-sm md:text-base max-w-md font-light leading-relaxed my-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Expert hair, beauty, grooming &amp; relaxing spa treatments in Sector 126, Shivalik City, Mohali.
            </p>

            {/* Dual CTAs (Side-by-side on all mobile screens) */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 w-full sm:w-auto mt-4 sm:mt-5">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3 sm:py-3.5 rounded-md bg-gradient-to-r from-[#e0b54e] via-[#c69837] to-[#a37520] text-[#120d04] font-bold text-[11px] sm:text-sm tracking-wider uppercase shadow-lg shadow-amber-950/50 hover:from-[#ecc464] hover:to-[#be8f30] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1a1306] shrink-0" />
                <span>BOOK NOW</span>
              </button>

              <button
                onClick={onOpenServicesMenu}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-md border border-amber-500/40 bg-[#0a0908]/40 backdrop-blur-sm text-amber-200 font-semibold text-[11px] sm:text-sm tracking-wider uppercase hover:border-amber-400 hover:bg-amber-500/10 transition-all cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                <span>SERVICES</span>
              </button>
            </div>

            {/* Social Proof Overlap Avatars */}
            <div
              onClick={onOpenReviews}
              className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-stone-800/80 flex flex-wrap items-center gap-3 sm:gap-4 cursor-pointer group w-full sm:w-auto"
            >
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                  referrerPolicy="no-referrer"
                  alt="Client"
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-amber-500/50 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                  referrerPolicy="no-referrer"
                  alt="Client"
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-amber-500/50 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face"
                  referrerPolicy="no-referrer"
                  alt="Client"
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-amber-500/50 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
                  referrerPolicy="no-referrer"
                  alt="Client"
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-amber-500/50 object-cover"
                />
              </div>

              <div>
                <p className="text-xs sm:text-sm font-medium text-stone-200 group-hover:text-amber-300 transition-colors">
                  Trusted by 1000+ Happy Clients
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-mono text-amber-300/85 ml-1 font-semibold">
                    {SALON_INFO.rating}/5 based on {SALON_INFO.totalReviews} Google Reviews
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Fashion Model & Excellence Badge (Desktop Showcase; Mobile features the live video directly) */}
          <div className="hidden lg:flex lg:col-span-5 lg:col-start-8 relative justify-end">
            
            <div className="relative w-full max-w-md">
              <div className="relative z-10 rounded-2xl overflow-hidden border border-amber-500/30 group-hover:border-amber-400/70 group-hover:shadow-[0_0_35px_rgba(217,119,6,0.25)] shadow-2xl shadow-black group transition-all duration-500">
                <img
                  src={IMAGES.heroModel}
                  alt="Makeover Place Unisex Salon in Shivalik City, Mohali"
                  className="w-full h-auto max-h-[470px] object-cover object-top filter brightness-[0.88] contrast-[1.05] group-hover:brightness-105 group-hover:contrast-110 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                {/* Dark Overlay (active by default, fades away on hover) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/85 via-black/45 to-black/25 group-hover:opacity-10 transition-opacity duration-500 ease-out pointer-events-none" />
                {/* Warm Golden Highlight Sheen on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-500/0 to-amber-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none" />
                <div className="absolute inset-0 ring-1 ring-inset ring-amber-400/20 group-hover:ring-amber-400/50 rounded-2xl pointer-events-none transition-all duration-500" />
              </div>

              {/* 5+ Years Excellence Laurel Emblem */}
              <div className="absolute -bottom-5 -right-5 z-20 bg-gradient-to-b from-[#1c1813] to-[#0e0c0a] border border-amber-500/50 p-4 rounded-xl shadow-2xl shadow-black/80 flex flex-col items-center justify-center text-center backdrop-blur-md">
                <Crown className="w-5 h-5 text-amber-400 mb-1" />
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-8 text-amber-400/70" viewBox="0 0 24 48" fill="currentColor">
                    <path d="M20 4C15 10 10 20 12 36C8 30 7 18 14 8L20 4Z" opacity="0.8"/>
                    <path d="M16 14C11 18 8 26 10 38C6 32 6 22 12 16L16 14Z" opacity="0.6"/>
                  </svg>
                  
                  <div className="flex flex-col items-center">
                    <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 leading-none">
                      5+
                    </span>
                    <span className="text-[10px] tracking-widest uppercase text-stone-300 font-medium mt-1">
                      YEARS
                    </span>
                  </div>

                  <svg className="w-4 h-8 text-amber-400/70 -scale-x-100" viewBox="0 0 24 48" fill="currentColor">
                    <path d="M20 4C15 10 10 20 12 36C8 30 7 18 14 8L20 4Z" opacity="0.8"/>
                    <path d="M16 14C11 18 8 26 10 38C6 32 6 22 12 16L16 14Z" opacity="0.6"/>
                  </svg>
                </div>
                <span className="text-[9px] font-cinzel tracking-[0.2em] text-amber-300/80 mt-1 uppercase font-semibold">
                  OF EXCELLENCE
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
