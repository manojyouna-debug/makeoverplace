import React from 'react';
import { SALON_INFO } from '../data/salonData';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  return (
    <a href="#home" className={`flex items-center gap-3 group text-left ${className}`}>
      {/* Official Makeover Place Unisex Salon Logo Emblem */}
      <div
        className={`relative flex items-center justify-center rounded-full border border-amber-400/40 bg-black shadow-lg shadow-amber-950/30 overflow-hidden ring-1 ring-amber-500/20 group-hover:border-amber-300 group-hover:ring-amber-400/50 group-hover:shadow-[0_0_20px_rgba(217,119,6,0.3)] transition-all duration-300 shrink-0 ${
          isLarge ? 'w-14 h-14' : isSmall ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
        }`}
      >
        <img
          src={SALON_INFO.logoUrl}
          alt="Makeover Place Unisex Salon Official Logo"
          className="w-full h-full object-contain rounded-full group-hover:scale-105 transition-transform duration-300"
        />
        {/* Subtle circular gloss accent */}
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-amber-300/20 pointer-events-none" />
      </div>

      <div className="flex flex-col">
        <span
          className={`font-cinzel tracking-[0.22em] font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 group-hover:from-white group-hover:to-amber-300 transition-all ${
            isLarge ? 'text-xl' : isSmall ? 'text-sm' : 'text-base'
          }`}
        >
          MAKEOVER PLACE
        </span>
        <span
          className={`font-sans tracking-[0.3em] uppercase text-stone-400 font-medium ${
            isLarge ? 'text-[10px]' : 'text-[8.5px]'
          }`}
        >
          UNISEX SALON
        </span>
      </div>
    </a>
  );
};
