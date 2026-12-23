import React from 'react';
import { ExternalLink } from 'lucide-react';
import { IMAGES, SALON_INFO } from '../data/salonData';

export const InstagramOfficialIcon: React.FC<{ className?: string; gradientId?: string }> = ({
  className = 'w-5 h-5',
  gradientId = 'ig-official-grad'
}) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <defs>
      <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradientId})`} />
    <rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#ffffff" strokeWidth="1.7" />
    <circle cx="12" cy="12" r="3.35" fill="none" stroke="#ffffff" strokeWidth="1.7" />
    <circle cx="16.1" cy="7.9" r="1.05" fill="#ffffff" />
  </svg>
);

const INSTAGRAM_PREVIEW_TILES = [
  { src: IMAGES.hairAfter, alt: 'Hair transformation reel on Makeover Place Instagram' },
  { src: IMAGES.makeupBridal, alt: 'Bridal makeup look on Makeover Place Instagram' },
  { src: IMAGES.hairCare, alt: 'Hair styling & blowout on Makeover Place Instagram' },
  { src: IMAGES.nailArt, alt: 'Nail art & extensions on Makeover Place Instagram' },
  { src: IMAGES.skinCare, alt: 'Facial & glow therapy on Makeover Place Instagram' },
  { src: IMAGES.bodySpa, alt: 'Relaxing spa experience on Makeover Place Instagram' }
];

export const InstagramSection: React.FC = () => {
  return (
    <section
      id="instagram"
      aria-label="Follow Makeover Place on Instagram"
      className="py-12 sm:py-14 bg-[#0a0908] border-t border-amber-900/30 relative overflow-hidden"
    >
      {/* Subtle warm Instagram-to-gold ambient glow */}
      <div className="pointer-events-none absolute -top-12 left-1/4 w-72 h-72 bg-pink-500/5 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-12 right-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-2xl border border-amber-900/40 bg-gradient-to-br from-[#14110f] via-[#110f0d] to-[#141012] p-5 sm:p-7 shadow-2xl shadow-black/60">
          {/* Top Compact Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] shrink-0 shadow-lg">
                <img
                  src={SALON_INFO.logoUrl}
                  alt="Makeover Place Salon official Instagram"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#12100e]"
                />
              </div>

              <div className="min-w-0 text-left">
                <div className="flex items-center gap-2">
                  <InstagramOfficialIcon className="w-4 h-4 shrink-0" gradientId="ig-sec-title" />
                  <span className="font-cinzel text-[10.5px] sm:text-xs tracking-[0.22em] uppercase text-amber-300 font-semibold">
                    FOLLOW US ON INSTAGRAM
                  </span>
                </div>
                <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-100 leading-tight truncate">
                  {SALON_INFO.instagramHandle}
                </h2>
                <p className="text-xs text-stone-400 font-light truncate">
                  Daily hair makeovers, bridal glam, grooming &amp; spa moments
                </p>
              </div>
            </div>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#fa7e1e] via-[#d62976] to-[#962fbf] text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-pink-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 whitespace-nowrap"
            >
              <InstagramOfficialIcon className="w-4 h-4 shrink-0" gradientId="ig-sec-btn" />
              <span>Follow on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          {/* Compact 6-Tile Visual Feed Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
            {INSTAGRAM_PREVIEW_TILES.map((tile, idx) => (
              <a
                key={idx}
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tile.alt}
                className="group relative aspect-square rounded-xl overflow-hidden border border-amber-900/35 hover:border-pink-400/60 bg-stone-950 transition-all duration-300"
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <InstagramOfficialIcon className="w-6 h-6 drop-shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300" gradientId={`ig-tile-${idx}`} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
