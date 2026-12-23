import React from 'react';
import { Scissors, Flame, MessageSquare, Calendar, Gift, Crown } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface SpecialOffersSectionProps {
  onBookSpecialOffer: (offerName: string, category: string, price: string, details?: string) => void;
}

const SIMPLE_OFFERS = [
  {
    id: 'hair-package',
    badge: 'HAIR CARE SPECIAL',
    title: 'Hair Transformation Package',
    price: '₹XXXX',
    description:
      'Expert hair consultation and signature treatments including Keratin, Smoothening, Nanoplastia, or Global Hair Colour for silky, healthy shine.',
    category: 'hair-care',
    icon: Scissors
  },
  {
    id: 'beauty-spa-package',
    badge: 'BEAUTY & SPA SPECIAL',
    title: 'Beauty & Spa Value Package',
    price: '₹XXXX',
    description:
      'Relaxing hair spa, refreshing skin facials, grooming, waxing, and manicure or pedicure care designed for complete pampering.',
    category: 'skin-care',
    icon: Gift
  },
  {
    id: 'bridal-occasion-package',
    badge: 'BRIDAL & OCCASION',
    title: 'Bridal & Party Makeover Package',
    price: '₹XXXX',
    description:
      'Personalized makeup, hairstyling, and pre-event grooming tailored by Ms. Sonam & our senior artists for your special day.',
    category: 'makeup-bridal',
    icon: Crown
  }
];

export const SpecialOffersSection: React.FC<SpecialOffersSectionProps> = ({ onBookSpecialOffer }) => {
  const getWhatsAppOfferHref = (offerTitle: string) => {
    const text = encodeURIComponent(
      `Hello Makeover Place Salon! I would like to enquire about the ${offerTitle} (₹XXXX). Please share current pricing and slot availability.`
    );
    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="special-offers" className="py-20 bg-[#0c0a09] relative overflow-hidden border-b border-amber-900/30">
      {/* Background festive glow */}
      <div className="absolute top-10 left-1/3 -translate-x-1/2 w-[35rem] h-[35rem] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[30rem] h-[30rem] bg-amber-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-transparent border border-amber-500/40 text-amber-300 text-xs font-cinzel font-semibold tracking-widest uppercase mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>SPECIAL SALON OFFERS</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight leading-tight">
            Exclusive Salon Packages & Deals
          </h2>

          <p className="text-stone-300 text-sm sm:text-base font-light mt-3 max-w-2xl mx-auto">
            Simple, curated salon packages starting at <span className="font-semibold text-amber-300">₹XXXX</span>. Enquire or book your visit with Makeover Place Salon.
          </p>

          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* Simple Offer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SIMPLE_OFFERS.map((offer, idx) => {
            const IconComponent = offer.icon;
            return (
              <div
                key={offer.id}
                className={`rounded-2xl border bg-[#14110e] p-6 sm:p-7 flex flex-col justify-between hover:border-amber-400 transition-all duration-300 shadow-xl group ${
                  idx === 0
                    ? 'border-amber-400/60 bg-gradient-to-b from-[#1c1712] to-[#14110e]'
                    : 'border-amber-900/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 uppercase tracking-widest">
                      <IconComponent className="w-3 h-3" />
                      {offer.badge}
                    </span>
                    <span className="font-serif-luxury text-2xl font-bold text-amber-300 tabular-nums">
                      {offer.price}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                    {offer.title}
                  </h3>

                  <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed mt-3 mb-6">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-amber-900/30 flex items-center gap-2.5">
                  <button
                    onClick={() =>
                      onBookSpecialOffer(offer.title, offer.category, offer.price)
                    }
                    className="flex-1 py-2.5 px-4 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider hover:from-amber-300 hover:to-amber-500 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book @ {offer.price}</span>
                  </button>

                  <a
                    href={getWhatsAppOfferHref(offer.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-[#075e54]/50 border border-emerald-500/40 text-emerald-400 hover:bg-[#075e54] hover:text-white transition-colors cursor-pointer"
                    title="Enquire on WhatsApp"
                    aria-label={`Enquire about ${offer.title} on WhatsApp`}
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
