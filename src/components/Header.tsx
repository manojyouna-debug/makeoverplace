import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, Phone, MessageSquare, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SALON_INFO } from '../data/salonData';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenServicesMenu: () => void;
  onOpenAcademy: () => void;
  onOpenGallery: () => void;
  onOpenMap: () => void;
  hasAnnouncementBar?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenServicesMenu,
  onOpenAcademy,
  onOpenGallery,
  onOpenMap,
  hasAnnouncementBar = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'RESULTS', href: '#transformations' },
    { label: 'OFFERS %', href: '#special-offers', highlight: true },
    { label: 'ABOUT US', href: '#about' },
    { label: 'SERVICES', href: '#services', onClick: onOpenServicesMenu },
    { label: 'ACADEMY', href: '#academy', onClick: onOpenAcademy },
    { label: 'GALLERY', href: '#gallery', onClick: onOpenGallery },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'LOCATION', href: '#contact', onClick: onOpenMap }
  ];

  return (
    <>
      <header
        className={`fixed ${hasAnnouncementBar ? 'top-9' : 'top-0'} left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0d0c0c]/95 backdrop-blur-md border-b border-amber-900/30 py-3 shadow-xl shadow-black/60'
            : 'bg-gradient-to-b from-[#0b0a0a]/90 via-[#0b0a0a]/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            {/* Zone 1: Brand Wordmark */}
            <div className="shrink-0">
              <BrandLogo size="md" />
            </div>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[12px] tracking-[0.16em] font-medium text-stone-300">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.onClick) {
                      e.preventDefault();
                      link.onClick();
                    }
                  }}
                  className="hover:text-amber-300 transition-colors py-1 relative group whitespace-nowrap shrink-0"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-amber-400 to-amber-200 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Zone 3: Primary CTA */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <a
                href={`tel:${SALON_INFO.phoneRaw1}`}
                className="hidden xl:flex items-center gap-1.5 text-xs text-amber-200/80 hover:text-amber-300 transition-colors mr-1"
                title="Call Salon"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-mono text-[11px]">{SALON_INFO.phone1}</span>
              </a>

              <button
                onClick={onOpenBooking}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-semibold text-xs tracking-wider uppercase shadow-md shadow-amber-950/40 hover:from-[#eac05d] hover:to-[#bd8c2d] hover:shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 text-[#1a1306]" />
                <span>BOOK APPOINTMENT</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onOpenBooking}
                className="p-2 rounded-md bg-amber-500 text-stone-950 font-medium text-xs flex items-center justify-center"
                aria-label="Quick Book"
              >
                <Calendar className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-stone-300 hover:text-amber-300 rounded-md border border-stone-800 bg-[#171513]"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-[#100f0e] border-l border-amber-900/30 p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-stone-800">
                <BrandLogo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-stone-400 hover:text-amber-300"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      if (link.onClick) {
                        e.preventDefault();
                        link.onClick();
                      }
                    }}
                    className="text-stone-300 hover:text-amber-400 font-cinzel text-sm tracking-widest py-2 border-b border-stone-900/80 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-stone-800/80 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs tracking-wider uppercase shadow-lg shadow-amber-900/30"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK APPOINTMENT</span>
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`tel:${SALON_INFO.phoneRaw1}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-stone-900 rounded border border-stone-800 text-stone-300 hover:text-amber-300"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call Us</span>
                </a>
                <a
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Makeover%20Place%20Salon,%20I%20would%20like%20to%20book%20an%20appointment`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-[#075e54]/30 rounded border border-[#128c7e]/40 text-emerald-300 hover:bg-[#075e54]/50"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMap();
                }}
                className="w-full flex items-center justify-center gap-1.5 py-2 text-[11px] text-stone-400 hover:text-amber-300"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{SALON_INFO.shortAddress}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
