import React, { useState, useRef } from 'react';
import { Scissors, Calendar, MessageSquare, Clock, Check, ArrowRight, UserCheck } from 'lucide-react';
import { MENS_GROOMING_DATA, SALON_INFO } from '../data/salonData';

interface MensGroomingSectionProps {
  onBookService: (serviceName: string, category: string, price?: string, details?: string) => void;
}

export const MensGroomingSection: React.FC<MensGroomingSectionProps> = ({ onBookService }) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENS_GROOMING_DATA[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(MENS_GROOMING_DATA[0].services[0].id);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const activeCategory =
    MENS_GROOMING_DATA.find((cat) => cat.id === activeCategoryId) || MENS_GROOMING_DATA[0];

  const activeService =
    activeCategory.services.find((srv) => srv.id === selectedServiceId) || activeCategory.services[0];

  const handleCategoryChange = (catId: string) => {
    setActiveCategoryId(catId);
    const nextCat = MENS_GROOMING_DATA.find((c) => c.id === catId);
    if (nextCat && nextCat.services.length > 0) {
      setSelectedServiceId(nextCat.services[0].id);
    }
    requestAnimationFrame(() => {
      spotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const getWhatsAppHref = (serviceName: string, price: string) => {
    const text = encodeURIComponent(
      `Hello Makeover Place Salon! I would like to book the Men's Grooming service: ${serviceName} (${price}). Please share available time slots.`
    );
    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="mens-grooming"
      className="py-20 bg-[#0b0a09] relative overflow-hidden border-y border-amber-900/30"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-amber-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-amber-400/90 font-semibold block mb-2">
            DEDICATED MEN&apos;S STUDIO · UNISEX SALON
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight text-balance">
            Men&apos;s Grooming, Hair &amp; Spa Lounge
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-light mt-3 max-w-2xl mx-auto">
            Precision fades, sculpted beards, clinical de-tan facials, and groom makeovers crafted for Indian men in Shivalik City, Mohali.
          </p>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {MENS_GROOMING_DATA.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] shadow-lg shadow-amber-950/40'
                    : 'bg-[#14110e] text-stone-300 border border-amber-900/40 hover:border-amber-400/60 hover:text-amber-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Main Interactive 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Visual Editorial Spotlight (5 cols) */}
          <div
            ref={spotlightRef}
            id="mens-service-spotlight"
            className="lg:col-span-5 scroll-mt-24 flex flex-col rounded-2xl overflow-hidden border border-amber-500/40 bg-[#12100e] shadow-2xl shadow-black/80"
          >
            <div className="relative aspect-[4/3] lg:flex-1 w-full overflow-hidden bg-gradient-to-br from-[#1d1812] to-[#0d0b09]">
              {/* Styled CSS fallback behind image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-amber-400/40 p-6 text-center pointer-events-none">
                <Scissors className="w-10 h-10 mb-2" />
                <span className="font-cinzel text-xs tracking-widest uppercase">{activeCategory.label}</span>
              </div>

              <img
                key={activeCategory.id}
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#0d0b09] via-[#0d0b09]/45 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-5 right-5 z-30 text-left">
                <div className="flex items-center gap-2 text-[11px] font-mono text-amber-300 mb-1">
                  <span>{activeCategory.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCategory.services.length} Services</span>
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
                  {activeCategory.title}
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#14110e] border-t border-amber-900/30 flex flex-col justify-between gap-4">
              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
                {activeCategory.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-stone-800/80 text-xs text-stone-400">
                <span className="inline-flex items-center gap-1.5 text-amber-200/90 font-medium">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  Dedicated Men&apos;s Stylists
                </span>
                <span className="font-mono text-[11px]">9:00 AM – 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Service Menu & Quick Booking (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-amber-900/40 bg-[#12100e] p-5 sm:p-7 shadow-2xl shadow-black/70">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-amber-900/30">
                <div>
                  <span className="font-cinzel text-xs tracking-[0.2em] uppercase text-amber-400 font-semibold block">
                    SELECT A SERVICE
                  </span>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Tap any grooming ritual below to preview and book your slot.
                  </p>
                </div>
                <span className="text-xs font-mono text-stone-400">
                  {activeCategory.subtitle}
                </span>
              </div>

              {/* Service Rows */}
              <div className="space-y-3">
                {activeCategory.services.map((srv, index) => {
                  const isSelected = srv.id === activeService.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-amber-400 bg-[#1b1610] shadow-md shadow-amber-950/30'
                          : 'border-stone-800/90 bg-[#161310] hover:border-amber-500/40 hover:bg-[#191511]'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono mb-1">
                          <span className="text-amber-400">0{index + 1}.</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-400/80" />
                            {srv.duration}
                          </span>
                        </div>
                        <h4
                          className={`font-serif-luxury text-xl font-bold leading-snug ${
                            isSelected ? 'text-amber-200' : 'text-stone-100'
                          }`}
                        >
                          {srv.name}
                        </h4>
                        <p className="text-xs text-stone-400 font-light mt-1 leading-relaxed">
                          {srv.description}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800/70">
                        <span className="font-serif-luxury text-2xl font-bold text-amber-300 tabular-nums">
                          {srv.price}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-cinzel tracking-wider uppercase whitespace-nowrap ${
                            isSelected ? 'text-amber-300 font-bold' : 'text-stone-400'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-amber-400" />
                              Selected
                            </>
                          ) : (
                            <>
                              Select
                              <ArrowRight className="w-3 h-3" />
                            </>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Service Action Bar */}
            <div className="mt-6 pt-5 border-t border-amber-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono text-stone-400">
                  <span>Ready to Book</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300 font-semibold tabular-nums">{activeService.price}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeService.duration}</span>
                </div>
                <p className="font-serif-luxury text-lg font-bold text-stone-100 truncate">
                  {activeService.name}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onBookService(
                      activeService.name,
                      activeService.bookingCategoryId,
                      activeService.price,
                      `Men's Studio (${activeCategory.label}) · ${activeService.duration}`
                    )
                  }
                  className="flex-1 sm:flex-none px-5 py-3 rounded-lg bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-xs tracking-wider uppercase hover:from-[#ecc464] hover:to-[#bd8c2d] transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-amber-950/40"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Now</span>
                </button>

                <a
                  href={getWhatsAppHref(activeService.name, activeService.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-lg bg-[#075e54]/50 border border-emerald-500/40 text-emerald-300 hover:bg-[#075e54] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap"
                  aria-label={`Enquire about ${activeService.name} on WhatsApp`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Quick-Switch Strip (All 4 Indian Men's Categories) */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {MENS_GROOMING_DATA.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`group relative rounded-xl overflow-hidden border aspect-[16/10] text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-amber-400 ring-1 ring-amber-400/50 shadow-lg shadow-amber-950/40'
                    : 'border-amber-900/40 hover:border-amber-400/60'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isSelected
                      ? 'bg-gradient-to-t from-black/90 via-black/45 to-transparent'
                      : 'bg-gradient-to-t from-black/90 via-black/55 to-black/20 group-hover:via-black/40'
                  }`}
                />
                <div className="relative z-10 h-full p-3.5 flex flex-col justify-end">
                  <span className="text-[10px] font-mono text-amber-300/90">
                    {cat.services.length} Services
                  </span>
                  <span className="font-cinzel text-xs sm:text-sm font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                    {cat.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
