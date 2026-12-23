import React from 'react';
import { BrandLogo } from './BrandLogo';
import { SALON_INFO } from '../data/salonData';
import { MapPin, Phone, Clock, MessageSquare, ExternalLink } from 'lucide-react';
import { InstagramOfficialIcon } from './InstagramSection';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenServices: (categoryId?: string) => void;
  onOpenAcademy: () => void;
  onOpenGallery: () => void;
  onOpenMap: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onOpenServices,
  onOpenAcademy,
  onOpenGallery,
  onOpenMap
}) => {
  return (
    <footer id="contact" className="bg-[#070606] text-stone-300 pt-16 pb-28 md:pb-12 border-t border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand & Socials (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <BrandLogo size="lg" />
              <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-sm">
                {SALON_INFO.description} Located in Sector 126, Shivalik City, Sahibzada Ajit Singh Nagar, Mohali.
              </p>
            </div>

            {/* Social media links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-pink-500/40 flex items-center justify-center hover:scale-105 hover:border-pink-400 transition-all shadow-md"
                aria-label="Follow Makeover Place Salon on Instagram"
                title="Instagram (@_makeover_place_)"
              >
                <InstagramOfficialIcon className="w-5 h-5" gradientId="ig-footer-social" />
              </a>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400 hover:text-white hover:bg-emerald-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-300 hover:text-white hover:bg-amber-600 transition-colors"
                aria-label="Google Maps Location"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-cinzel text-xs font-bold tracking-[0.2em] uppercase text-amber-300 mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#home" className="hover:text-amber-300 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-300 transition-colors">About Us</a>
              </li>
              <li>
                <button onClick={() => onOpenServices()} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  Services
                </button>
              </li>
              <li>
                <button onClick={onOpenAcademy} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  Academy
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="text-amber-400 hover:text-amber-200 font-semibold cursor-pointer text-left">
                  Book Appointment
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Useful Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-cinzel text-xs font-bold tracking-[0.2em] uppercase text-amber-300 mb-4">
              USEFUL LINKS
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button onClick={onOpenGallery} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  Gallery Showcase
                </button>
              </li>
              <li>
                <button onClick={() => onOpenServices('salon-products')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  Salon Products
                </button>
              </li>
              <li>
                <a href="#reviews" className="hover:text-amber-300 transition-colors">Client Reviews</a>
              </li>
              <li>
                <a href={SALON_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors inline-flex items-center gap-1.5">
                  <InstagramOfficialIcon className="w-3.5 h-3.5 shrink-0" gradientId="ig-footer-link" />
                  <span>Instagram ({SALON_INFO.instagramHandle})</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <button onClick={onOpenMap} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  Google Map &amp; Directions
                </button>
              </li>
              <li>
                <a href={SALON_INFO.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors inline-flex items-center gap-1">
                  Google Business Profile <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-cinzel text-xs font-bold tracking-[0.2em] uppercase text-amber-300 mb-4">
              CONTACT INFO
            </h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {SALON_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="flex flex-col font-mono text-[11px]">
                  <a href={`tel:${SALON_INFO.phoneRaw1}`} className="hover:text-amber-300">{SALON_INFO.phone1}</a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <InstagramOfficialIcon className="w-4 h-4 shrink-0" gradientId="ig-footer-contact" />
                <a href={SALON_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300">
                  {SALON_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Opening Hours (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-cinzel text-xs font-bold tracking-[0.2em] uppercase text-amber-300 mb-4 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              OPENING HOURS
            </h4>
            <div className="space-y-1.5 text-xs text-stone-400 font-mono">
              <div className="flex justify-between py-0.5 border-b border-stone-900">
                <span className="text-stone-300">Mon - Fri</span>
                <span className="text-amber-200/90">9:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between py-0.5 border-b border-stone-900">
                <span className="text-stone-300">Saturday</span>
                <span className="text-amber-200/90">9:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between py-0.5 border-b border-stone-900">
                <span className="text-stone-300">Sunday</span>
                <span className="text-amber-200/90">9:00 AM – 9:00 PM</span>
              </div>
              <p className="text-[10px] text-stone-400 font-sans mt-2 italic">
                *Open 7 Days a week. 9:00 AM – 9:00 PM.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© 2026 Makeover Place Unisex Salon<span className="hidden sm:inline">, Shivalik City, Mohali</span>. All Rights Reserved.</p>
          <div className="hidden sm:flex items-center gap-6 text-[11px]">
            <button onClick={onOpenMap} className="hover:text-amber-300 transition-colors">
              {SALON_INFO.shortAddress}
            </button>
            <span>·</span>
            <span className="text-amber-400/80">4.9/5 Rated Unisex Salon (222 Reviews)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
