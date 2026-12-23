import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, Sparkles, Eye } from 'lucide-react';
import { IMAGES } from '../data/salonData';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookService: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, onBookService }) => {
  const [filter, setFilter] = useState<'All' | 'Salon' | 'Hair' | 'Bridal' | 'Academy'>('All');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const galleryItems = [
    { title: 'Signature Glamour Hair Styling', category: 'Hair', image: IMAGES.heroModel, caption: 'Voluminous blowout & glossy wavy transformation' },
    { title: 'Luxury Unisex Salon Ambiance', category: 'Salon', image: IMAGES.salonInterior, caption: 'Sector 126, Shivalik City, Mohali styling floor with illuminated mirrors' },
    { title: 'Master Academy Haircutting Training', category: 'Academy', image: IMAGES.academyTraining, caption: 'Precision scissor angles and hands-on mannequin practice' },
    { title: 'Bespoke Balayage & Blowout Finish', category: 'Hair', image: IMAGES.hairCare, caption: 'Rich dimensional tone with Olaplex bond repair' },
    { title: 'Clinical Glow Facial Therapy', category: 'Salon', image: IMAGES.skinCare, caption: 'Aesthetic facial massage & hydra hydration infusion' },
    { title: 'Royal Indian Bridal Splendor', category: 'Bridal', image: IMAGES.makeupBridal, caption: 'Flawless 24H HD bridal base with traditional jewelry styling' },
    { title: 'Gold Chrome & Matte Stiletto Nails', category: 'Salon', image: IMAGES.nailArt, caption: 'Bespoke nail architecture and metallic leaf work' },
    { title: 'Hair Transformation (After)', category: 'Hair', image: IMAGES.hairAfter, caption: 'Nanoplastia mirror-gloss silk finish' },
    { title: 'Hair Texture (Before)', category: 'Hair', image: IMAGES.hairBefore, caption: 'Frizzy, dry unruly texture prior to treatment' },
    { title: 'HydraFacial Glass Skin (After)', category: 'Salon', image: IMAGES.skinAfter, caption: 'Luminous dewy complexion post hydradermabrasion' },
    { title: 'Dehydrated Complexion (Before)', category: 'Salon', image: IMAGES.skinBefore, caption: 'Uneven texture and dry patches before facial' }
  ];

  const filteredItems = galleryItems.filter((item) => filter === 'All' || item.category === filter);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92dvh] bg-[#12100e] border border-amber-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-stone-200"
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
            aria-label="Close gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-8">

        {/* Header */}
        <div className="mb-6 text-left">
          <span className="font-cinzel text-xs tracking-[0.25em] text-amber-400 font-semibold uppercase block">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-100 mt-1">
            Artistry & Transformations
          </h2>
          <p className="text-xs text-stone-400 mt-1">
            Explore our salon floor, bridal makeovers, client hairstyles, and training sessions in Mohali.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-amber-900/40 pb-3">
          {(['All', 'Salon', 'Hair', 'Bridal', 'Academy'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider transition-all ${
                filter === tab
                  ? 'bg-amber-500/25 text-amber-200 border border-amber-400/60 shadow-sm'
                  : 'text-stone-400 hover:text-stone-200 border border-stone-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto p-1">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl overflow-hidden border border-amber-900/40 bg-[#171410] aspect-[4/3] flex flex-col justify-end"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="relative z-10 p-3.5 text-left">
                <span className="text-[9.5px] uppercase tracking-widest font-mono text-amber-400 block mb-0.5">
                  {item.category}
                </span>
                <h4 className="font-cinzel text-xs font-bold text-stone-100 group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-stone-400 font-light mt-0.5 line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs">
          <span className="text-stone-400">
            Inspired by our looks? Book your custom session today.
          </span>
          <button
            onClick={() => {
              onClose();
              onBookService();
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold uppercase tracking-wider text-xs"
          >
            Book An Appointment
          </button>
        </div>
        </div>

      </div>
    </div>
  );
};
