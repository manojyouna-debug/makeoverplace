import React, { useState } from 'react';
import { Calendar, Clock, Pause, Play, Sparkles, ArrowRight } from 'lucide-react';
import { IMAGES, MENS_GROOMING_DATA, SERVICES_DATA } from '../data/salonData';

interface ServicesMarqueeSectionProps {
  onOpenServicesMenu: (categoryId?: string) => void;
  onBookService: (serviceName: string, categoryId: string, price?: string, details?: string) => void;
}

interface MarqueeServiceCard {
  id: string;
  name: string;
  categoryLabel: string;
  categoryId: string;
  duration: string;
  price: string;
  image: string;
}

const MARQUEE_SERVICES: MarqueeServiceCard[] = [
  {
    id: 'mq-haircut',
    name: SERVICES_DATA[0].popularServices[0].name,
    categoryLabel: 'HAIR CARE',
    categoryId: 'hair-care',
    duration: SERVICES_DATA[0].popularServices[0].duration,
    price: SERVICES_DATA[0].popularServices[0].price,
    image: IMAGES.hairCare
  },
  {
    id: 'mq-hydrafacial',
    name: SERVICES_DATA[1].popularServices[0].name,
    categoryLabel: 'SKIN & FACIALS',
    categoryId: 'skin-care',
    duration: SERVICES_DATA[1].popularServices[0].duration,
    price: SERVICES_DATA[1].popularServices[0].price,
    image: IMAGES.skinCare
  },
  {
    id: 'mq-mens-fade',
    name: MENS_GROOMING_DATA[0].services[0].name,
    categoryLabel: "MEN'S STUDIO",
    categoryId: 'hair-care',
    duration: MENS_GROOMING_DATA[0].services[0].duration,
    price: MENS_GROOMING_DATA[0].services[0].price,
    image: MENS_GROOMING_DATA[0].image
  },
  {
    id: 'mq-bridal',
    name: SERVICES_DATA[2].popularServices[0].name,
    categoryLabel: 'MAKEUP & BRIDAL',
    categoryId: 'makeup-bridal',
    duration: SERVICES_DATA[2].popularServices[0].duration,
    price: SERVICES_DATA[2].popularServices[0].price,
    image: IMAGES.makeupBridal
  },
  {
    id: 'mq-keratin',
    name: SERVICES_DATA[0].popularServices[2].name,
    categoryLabel: 'HAIR TREATMENT',
    categoryId: 'hair-care',
    duration: SERVICES_DATA[0].popularServices[2].duration,
    price: SERVICES_DATA[0].popularServices[2].price,
    image: IMAGES.hairAfter
  },
  {
    id: 'mq-beard',
    name: MENS_GROOMING_DATA[1].services[0].name,
    categoryLabel: 'BEARD & SHAVE',
    categoryId: 'hair-care',
    duration: MENS_GROOMING_DATA[1].services[0].duration,
    price: MENS_GROOMING_DATA[1].services[0].price,
    image: MENS_GROOMING_DATA[1].image
  },
  {
    id: 'mq-nails',
    name: SERVICES_DATA[3].popularServices[0].name,
    categoryLabel: 'NAIL ART',
    categoryId: 'nail-art',
    duration: SERVICES_DATA[3].popularServices[0].duration,
    price: SERVICES_DATA[3].popularServices[0].price,
    image: IMAGES.nailArt
  },
  {
    id: 'mq-spa',
    name: SERVICES_DATA[4].popularServices[0].name,
    categoryLabel: 'BODY SPA',
    categoryId: 'body-spa',
    duration: SERVICES_DATA[4].popularServices[0].duration,
    price: SERVICES_DATA[4].popularServices[0].price,
    image: IMAGES.bodySpa
  },
  {
    id: 'mq-mens-facial',
    name: MENS_GROOMING_DATA[2].services[0].name,
    categoryLabel: "MEN'S SKINCARE",
    categoryId: 'skin-care',
    duration: MENS_GROOMING_DATA[2].services[0].duration,
    price: MENS_GROOMING_DATA[2].services[0].price,
    image: MENS_GROOMING_DATA[2].image
  },
  {
    id: 'mq-groom',
    name: MENS_GROOMING_DATA[3].services[0].name,
    categoryLabel: 'GROOM RITUALS',
    categoryId: 'makeup-bridal',
    duration: MENS_GROOMING_DATA[3].services[0].duration,
    price: MENS_GROOMING_DATA[3].services[0].price,
    image: MENS_GROOMING_DATA[3].image
  }
];

export const ServicesMarqueeSection: React.FC<ServicesMarqueeSectionProps> = ({
  onOpenServicesMenu,
  onBookService
}) => {
  const [isPaused, setIsPaused] = useState(false);

  const renderCardGroup = (prefix: string, ariaHidden?: boolean) => (
    <div
      className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
      aria-hidden={ariaHidden || undefined}
    >
      {MARQUEE_SERVICES.map((item) => (
        <div
          key={`${prefix}-${item.id}`}
          onClick={() => onOpenServicesMenu(item.categoryId)}
          className="group w-[240px] sm:w-[270px] shrink-0 rounded-xl border border-amber-900/40 bg-[#14110e] hover:border-amber-400/75 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/60 overflow-hidden flex flex-col justify-between cursor-pointer"
        >
          {/* Card Visual */}
          <div>
            <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-stone-950">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110e] via-black/25 to-transparent" />

              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-amber-500/35 text-amber-300 font-cinzel text-[9.5px] font-semibold tracking-widest uppercase">
                {item.categoryLabel}
              </span>

              <span className="absolute bottom-2 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[10px] font-mono text-stone-300">
                <Clock className="w-2.5 h-2.5 text-amber-400" />
                {item.duration}
              </span>
            </div>

            <div className="px-3.5 pt-3 pb-1">
              <h3 className="font-serif-luxury text-lg font-bold text-stone-100 group-hover:text-amber-200 transition-colors leading-snug line-clamp-1">
                {item.name}
              </h3>
            </div>
          </div>

          {/* Card Footer Action */}
          <div className="px-3.5 pb-3.5 pt-2.5 mt-2 border-t border-stone-800/70 flex items-center justify-between gap-2">
            <span className="font-serif-luxury text-base font-bold text-amber-300 tabular-nums">
              {item.price}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBookService(item.name, item.categoryId, item.price);
              }}
              tabIndex={ariaHidden ? -1 : undefined}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-[10.5px] tracking-wider uppercase hover:from-[#ecc464] hover:to-[#bd8c2d] transition-all cursor-pointer"
            >
              <Calendar className="w-3 h-3" />
              <span>Book</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="services-marquee"
      aria-label="Signature Services Showcase"
      className="border-y border-amber-900/30 bg-[#0d0c0b] py-8 sm:py-10 relative overflow-hidden z-20"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[14rem] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Compact Section Header & Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-cinzel text-[10.5px] sm:text-xs tracking-[0.24em] uppercase text-amber-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>SIGNATURE SERVICES · AUTO SHOWCASE</span>
          </span>
          <h2 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl font-bold text-stone-100 mt-0.5">
            Explore Our Unisex Salon Rituals
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-900/50 bg-[#15120f] text-stone-300 hover:border-amber-400/60 hover:text-amber-200 text-[11px] font-cinzel uppercase tracking-wider transition-colors cursor-pointer"
            aria-label={isPaused ? 'Play services marquee' : 'Pause services marquee'}
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenServicesMenu()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 hover:bg-amber-500 hover:text-stone-950 text-[11px] font-cinzel font-semibold uppercase tracking-wider transition-all cursor-pointer"
          >
            <span>All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Continuous Smooth Autoplay Marquee Viewport */}
      <div className={`marquee-viewport relative w-full overflow-hidden ${isPaused ? 'marquee-paused' : ''}`}>
        {/* Soft Side Edge Gradient Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#0d0c0b] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#0d0c0b] to-transparent z-10" />

        <div className="animate-marquee-track py-1">
          {renderCardGroup('set-a', false)}
          {renderCardGroup('set-b', true)}
        </div>
      </div>
    </section>
  );
};
