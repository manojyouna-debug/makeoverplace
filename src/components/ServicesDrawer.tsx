import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowLeft, Calendar, Sparkles, Clock, Check, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';

interface ServicesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategoryId?: string;
  onBookService: (serviceName: string, categoryId: string) => void;
}

export const ServicesDrawer: React.FC<ServicesDrawerProps> = ({
  isOpen,
  onClose,
  initialCategoryId,
  onBookService
}) => {
  const resolveCategoryId = (categoryId?: string) =>
    categoryId && SERVICES_DATA.some((c) => c.id === categoryId)
      ? categoryId
      : SERVICES_DATA[0].id;

  const [activeCategory, setActiveCategory] = useState(() => resolveCategoryId(initialCategoryId));
  const [targetFilter, setTargetFilter] = useState<'All' | 'Women' | 'Men'>('All');
  const listScrollRef = useRef<HTMLDivElement>(null);
  const categoryBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!isOpen) return;
    setActiveCategory(resolveCategoryId(initialCategoryId));
    setTargetFilter('All');
  }, [isOpen, initialCategoryId]);

  useEffect(() => {
    if (!isOpen) return;
    const activeBtn = categoryBtnRefs.current[activeCategory];
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    if (listScrollRef.current) {
      listScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [isOpen, activeCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCategory = SERVICES_DATA.find((c) => c.id === activeCategory) || SERVICES_DATA[0];

  const filteredServices = currentCategory.popularServices.filter((srv) => {
    if (targetFilter === 'All') return true;
    if (targetFilter === 'Women') return srv.target === 'Women' || srv.target === 'Unisex';
    if (targetFilter === 'Men') return srv.target === 'Men' || srv.target === 'Unisex';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-end">
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-in panel */}
      <div className="relative w-full max-w-2xl bg-[#12100e] border-l border-amber-500/40 shadow-2xl flex flex-col h-full text-stone-200">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-amber-900/30 flex items-center justify-between bg-[#171410] shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg border border-amber-500/30 bg-[#12100e] text-amber-300 hover:text-amber-200 hover:border-amber-400 transition-colors cursor-pointer"
              aria-label="Back to website"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="font-cinzel text-xs tracking-[0.25em] text-amber-400 font-semibold uppercase block">
                MAKEOVER PLACE MENU
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 mt-0.5">
                Services & Signature Rituals
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close services menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Horizontal Bar */}
        <div className="px-6 py-3 border-b border-stone-800/80 bg-[#0e0d0c] overflow-x-auto flex gap-2 shrink-0 scroll-smooth">
          {SERVICES_DATA.map((cat) => (
            <button
              key={cat.id}
              ref={(el) => {
                categoryBtnRefs.current[cat.id] = el;
              }}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setTargetFilter('All');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                activeCategory === cat.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50'
                  : 'text-stone-400 hover:text-stone-200 border border-transparent'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Gender Filter Tabs */}
        <div className="px-6 py-2.5 flex items-center justify-between border-b border-stone-800/60 text-xs shrink-0">
          <span className="text-stone-400 font-medium">Filter By Client:</span>
          <div className="flex items-center gap-1.5 p-1 bg-[#1a1714] rounded-lg border border-stone-800">
            {(['All', 'Women', 'Men'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setTargetFilter(filter)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                  targetFilter === filter
                    ? 'bg-amber-500/30 text-amber-200 font-semibold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Services List Content */}
        <div ref={listScrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {/* Festive Special Offers Callout */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-transparent border border-amber-500/40 flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-xs text-amber-200">
                <strong>Special Festive Deals:</strong> Hair Transformation @ ₹XXXX & Combos from ₹XXXX
              </span>
            </div>
            <a
              href="#special-offers"
              onClick={onClose}
              className="text-[11px] font-semibold text-amber-300 hover:underline shrink-0 whitespace-nowrap"
            >
              View Deals →
            </a>
          </div>

          {/* Category Banner Hero */}
          <div className="relative rounded-xl overflow-hidden aspect-[21/9] border border-amber-900/30 mb-6">
            <img
              src={currentCategory.image}
              alt={currentCategory.title}
              className="w-full h-full object-cover filter brightness-75 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100e] via-[#12100e]/40 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <h3 className="font-cinzel text-lg font-bold text-amber-200">
                {currentCategory.title} {currentCategory.subtitle}
              </h3>
              <p className="text-xs text-stone-300 font-light mt-0.5 line-clamp-1">
                {currentCategory.description}
              </p>
            </div>
          </div>

          {/* Service items */}
          <div className="space-y-3">
            {filteredServices.map((srv, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-amber-900/40 bg-[#171410] hover:border-amber-400/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif-luxury text-lg font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                      {srv.name}
                    </h4>
                    {srv.target && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 font-mono">
                        {srv.target}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-400 font-light mt-1">
                    {srv.description}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-stone-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {srv.duration}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800/80">
                  <span className="font-serif-luxury text-xl font-bold text-amber-300 tabular-nums">
                    {srv.price}
                  </span>
                  <button
                    onClick={() => {
                      onBookService(srv.name, currentCategory.id);
                      onClose();
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 hover:text-stone-950 text-amber-200 text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1"
                  >
                    <span>Book This</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer Quick Action */}
        <div className="p-4 border-t border-amber-900/30 bg-[#171410] flex items-center justify-between">
          <span className="text-xs text-stone-400">
            Need customized bridal or party package?
          </span>
          <button
            onClick={() => {
              onBookService('Custom Consultation', activeCategory);
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider"
          >
            Custom Booking
          </button>
        </div>

      </div>
    </div>
  );
};
