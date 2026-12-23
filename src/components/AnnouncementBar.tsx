import React from 'react';
import { Sparkles, ArrowRight, X, Flame } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface AnnouncementBarProps {
  onClose: () => void;
  onOpenBooking: () => void;
}

interface OfferAnnouncement {
  id: string;
  label: string;
  highlight: string;
  href?: string;
  action?: 'booking';
}

const ANNOUNCEMENTS: OfferAnnouncement[] = [
  {
    id: 'ann-hair',
    label: 'Hair Transformation Package (Keratin · Smoothening · Colour)',
    highlight: '₹XXXX',
    href: '#special-offers'
  },
  {
    id: 'ann-beauty',
    label: 'Beauty & Spa Value Package',
    highlight: '₹XXXX',
    href: '#special-offers'
  },
  {
    id: 'ann-bridal',
    label: 'Bridal & Party Makeover Package',
    highlight: 'Book Now',
    href: '#special-offers'
  },
  {
    id: 'ann-mens',
    label: "Men's Grooming, Fade & Beard Rituals",
    highlight: '₹XXXX',
    href: '#mens-grooming'
  },
  {
    id: 'ann-rating',
    label: `${SALON_INFO.rating}★ Rated Unisex Salon · Open Daily 9:00 AM – 9:00 PM`,
    highlight: 'Reserve Slot',
    action: 'booking'
  }
];

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  onClose,
  onOpenBooking
}) => {
  const scrollToTarget = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderGroup = (prefix: string, ariaHidden?: boolean) => (
    <div
      className="flex items-center shrink-0"
      aria-hidden={ariaHidden || undefined}
    >
      {ANNOUNCEMENTS.map((item) => (
        <React.Fragment key={`${prefix}-${item.id}`}>
          <button
            type="button"
            tabIndex={ariaHidden ? -1 : undefined}
            onClick={() => {
              if (item.action === 'booking') {
                onOpenBooking();
              } else if (item.href) {
                scrollToTarget(item.href);
              }
            }}
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-stone-100 hover:text-amber-200 transition-colors whitespace-nowrap cursor-pointer px-3"
          >
            <span className="font-medium tracking-wide">{item.label}</span>
            <span className="px-1.5 py-0.5 rounded-[3px] bg-amber-400/15 border border-amber-400/40 text-amber-300 font-semibold text-[10px] tracking-wider uppercase leading-none">
              {item.highlight}
            </span>
          </button>
          <Sparkles className="w-3 h-3 text-amber-400/80 shrink-0 mx-1" aria-hidden="true" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Special Salon Offers Announcement"
      className="fixed top-0 inset-x-0 z-[45] h-9 bg-gradient-to-r from-[#171005] via-[#2b1e08] to-[#171005] border-b border-amber-400/40 shadow-[0_4px_20px_rgba(0,0,0,0.65)] overflow-hidden flex items-center"
    >
      {/* Subtle sweeping gold shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-bar-shimmer bg-gradient-to-r from-transparent via-amber-300/12 to-transparent"
      />

      <div className="relative z-10 w-full h-full flex items-center px-2 sm:px-4 gap-2 sm:gap-3">
        {/* Left Offers Label */}
        <button
          type="button"
          onClick={() => scrollToTarget('#special-offers')}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-[4px] bg-gradient-to-r from-[#e6bd59] via-[#cfa03b] to-[#ab7d20] text-[#140e04] font-cinzel font-bold text-[9.5px] sm:text-[10px] tracking-[0.16em] uppercase shrink-0 cursor-pointer shadow-sm hover:brightness-110 transition-all"
        >
          <Flame className="w-3 h-3 shrink-0" />
          <span>Offers</span>
        </button>

        {/* Continuous Smooth Ticker Viewport */}
        <div className="announcement-viewport relative flex-1 min-w-0 overflow-hidden h-full flex items-center">
          {/* Soft fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-8 bg-gradient-to-r from-[#211707] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-8 bg-gradient-to-l from-[#211707] to-transparent z-10" />

          <div className="animate-announcement-track flex items-center">
            {renderGroup('ann-a', false)}
            {renderGroup('ann-b', true)}
          </div>
        </div>

        {/* Right Quick Action & Close */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollToTarget('#special-offers')}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-amber-400/45 bg-black/30 text-amber-200 hover:bg-amber-400 hover:text-stone-950 font-cinzel font-semibold text-[10px] tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap"
          >
            <span>View Deals</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss offers announcement bar"
            className="p-1 rounded text-amber-200/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
