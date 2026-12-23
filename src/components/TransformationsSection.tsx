import React, { useState } from 'react';
import { Sparkles, Scissors, Calendar, MessageSquare, CheckCircle2, ArrowRight, Clock, Award, Sliders } from 'lucide-react';
import { IMAGES, SALON_INFO } from '../data/salonData';

interface TransformationsSectionProps {
  onBookService: (serviceName: string, category: string, price?: string, notes?: string) => void;
}

export const TransformationsSection: React.FC<TransformationsSectionProps> = ({ onBookService }) => {
  // State for interactive comparison sliders (percentage 0 to 100)
  const [hairSliderPos, setHairSliderPos] = useState(50);
  const [skinSliderPos, setSkinSliderPos] = useState(50);

  // Active view modes: 'split' | 'before' | 'after'
  const [hairViewMode, setHairViewMode] = useState<'split' | 'before' | 'after'>('split');
  const [skinViewMode, setSkinViewMode] = useState<'split' | 'before' | 'after'>('split');

  const handleHairMode = (mode: 'split' | 'before' | 'after') => {
    setHairViewMode(mode);
    if (mode === 'before') setHairSliderPos(100);
    else if (mode === 'after') setHairSliderPos(0);
    else setHairSliderPos(50);
  };

  const handleSkinMode = (mode: 'split' | 'before' | 'after') => {
    setSkinViewMode(mode);
    if (mode === 'before') setSkinSliderPos(100);
    else if (mode === 'after') setSkinSliderPos(0);
    else setSkinSliderPos(50);
  };

  return (
    <section id="transformations" className="py-20 bg-[#090807] relative overflow-hidden border-b border-amber-900/30">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 right-1/4 w-[40rem] h-[40rem] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[35rem] h-[35rem] bg-amber-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Priority Prominence) */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-transparent border border-amber-500/40 text-amber-300 text-xs font-cinzel font-semibold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>REAL CLIENT RESULTS · BEFORE & AFTER</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight leading-tight">
            Visible Artistry. Transformative Results.
          </h2>

          <p className="text-stone-300 text-sm sm:text-base font-light mt-3 max-w-2xl mx-auto">
            Witness the undeniable difference true salon expertise delivers. Drag the interactive comparison sliders below to see before & after transformations performed by our senior hair & beauty specialists at Makeover Place, Shivalik City, Mohali.
          </p>

          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* 2 High-Priority Transformation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* ======================================================================= */}
          {/* CARD 1: HAIR TRANSFORMATION (NANOPLASTIA / KERATIN)                    */}
          {/* ======================================================================= */}
          <div className="rounded-2xl border border-amber-500/40 bg-[#12100e] overflow-hidden flex flex-col justify-between shadow-2xl shadow-black group hover:border-amber-400 transition-all duration-300">
            
            {/* Card Header Info */}
            <div className="p-6 sm:p-7 border-b border-amber-900/30 bg-gradient-to-b from-[#181512] to-[#12100e]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/25">
                  HAIR RECONSTRUCTION · 100% FRIZZ-FREE
                </span>
                <span className="font-serif-luxury text-lg font-bold text-amber-300 tabular-nums">
                  Offer: ₹XXXX
                </span>
              </div>

              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 mt-1 leading-snug">
                Frizzy & Coarse Hair to Mirror-Sleek Glass Silk
              </h3>

              <div className="flex items-center gap-2 mt-2 text-xs text-stone-400">
                <Scissors className="w-3.5 h-3.5 text-amber-400" />
                <span>Performed by <strong className="text-amber-200">Senior Hair Specialist</strong></span>
                <span>·</span>
                <span className="flex items-center gap-1 font-mono text-stone-400">
                  <Clock className="w-3 h-3 text-amber-400" /> 2.5 Hours
                </span>
              </div>
            </div>

            {/* Interactive Before / After Split Visual */}
            <div className="relative aspect-[4/3] w-full bg-stone-950 overflow-hidden select-none">
              
              {/* After Image (Base) */}
              <img
                src={IMAGES.hairAfter}
                alt="Hair Transformation After - Glossy Nanoplastia Silk"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image (Clipped by slider position) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${hairSliderPos}%` }}
              >
                <img
                  src={IMAGES.hairBefore}
                  alt="Hair Transformation Before - Frizzy Unruly Hair"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Dividing Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 shadow-[0_0_12px_rgba(212,175,55,0.8)] pointer-events-none z-20"
                style={{ left: `${hairSliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#12100e] border-2 border-amber-400 flex items-center justify-center shadow-xl">
                  <Sliders className="w-3.5 h-3.5 text-amber-300 rotate-90" />
                </div>
              </div>

              {/* Floating Status Badges */}
              <div className="absolute top-3 left-3 z-30 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-stone-700 text-stone-300 font-cinzel text-[10px] font-bold tracking-wider uppercase">
                  BEFORE: Frizzy & Dull
                </span>
              </div>

              <div className="absolute top-3 right-3 z-30 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-amber-950/80 backdrop-blur-md border border-amber-500/60 text-amber-200 font-cinzel text-[10px] font-bold tracking-wider uppercase">
                  AFTER: Nanoplastia Silk
                </span>
              </div>

              {/* Invisible Range Slider for Smooth Dragging */}
              <input
                type="range"
                min="0"
                max="100"
                value={hairSliderPos}
                onChange={(e) => {
                  setHairSliderPos(Number(e.target.value));
                  setHairViewMode('split');
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                aria-label="Drag to compare hair before and after"
              />

              {/* Drag Hint on Bottom */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none bg-black/60 px-3 py-1 rounded-full text-[10px] text-stone-300 font-mono backdrop-blur-sm">
                ⇄ Drag left/right to compare
              </div>
            </div>

            {/* Quick Toggle Controls */}
            <div className="px-6 py-2.5 bg-[#171410] border-y border-amber-900/30 flex items-center justify-between">
              <span className="text-[11px] text-stone-400 font-medium">Quick View:</span>
              <div className="flex items-center gap-1 bg-[#100e0c] p-1 rounded-lg border border-stone-800 text-xs">
                {(['before', 'split', 'after'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => handleHairMode(mode)}
                    className={`px-3 py-1 rounded text-[11px] font-cinzel uppercase tracking-wider transition-colors ${
                      hairViewMode === mode
                        ? 'bg-amber-500/25 text-amber-200 font-bold border border-amber-500/40'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-5 sm:p-6 flex items-center gap-3">
              <button
                onClick={() =>
                  onBookService(
                    'Hair Transformation: Nanoplastia Silk',
                    'Special Offers',
                    '₹XXXX',
                    'Before & After Hair Transformation Special Offer'
                  )
                }
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider hover:from-amber-300 hover:to-amber-500 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
              >
                <Calendar className="w-4 h-4 text-stone-950" />
                <span>Book Hair Transformation @ ₹XXXX</span>
              </button>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Makeover%20Place%20Salon,%20I%20saw%20the%20Nanoplastia%20Hair%20Before%20and%20After%20transformation.%20I%20would%20like%20to%20consult%20and%20book%20this%20treatment.`}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-[#075e54]/50 border border-emerald-500/40 text-emerald-400 hover:bg-[#075e54] hover:text-white transition-colors"
                title="Consult on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 2: SKIN GLOW TRANSFORMATION (CLINICAL HYDRAFACIAL)                */}
          {/* ======================================================================= */}
          <div className="rounded-2xl border border-amber-500/40 bg-[#12100e] overflow-hidden flex flex-col justify-between shadow-2xl shadow-black group hover:border-amber-400 transition-all duration-300">
            
            {/* Card Header Info */}
            <div className="p-6 sm:p-7 border-b border-amber-900/30 bg-gradient-to-b from-[#181512] to-[#12100e]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/25">
                  CLINICAL DERMA-GLOW · ZERO DOWNTIME
                </span>
                <span className="font-serif-luxury text-lg font-bold text-amber-300 tabular-nums">
                  From ₹XXXX in Combos
                </span>
              </div>

              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 mt-1 leading-snug">
                Dull & Dehydrated Skin to Luminous Glass Glow
              </h3>

              <div className="flex items-center gap-2 mt-2 text-xs text-stone-400">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Treated by <strong className="text-amber-200">Senior Aesthetician Specialist</strong></span>
                <span>·</span>
                <span className="flex items-center gap-1 font-mono text-stone-400">
                  <Clock className="w-3 h-3 text-amber-400" /> 60 Mins
                </span>
              </div>
            </div>

            {/* Interactive Before / After Split Visual */}
            <div className="relative aspect-[4/3] w-full bg-stone-950 overflow-hidden select-none">
              
              {/* After Image (Base) */}
              <img
                src={IMAGES.skinAfter}
                alt="Skin Facial Transformation After - Luminous Dewy Glass Skin"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image (Clipped by slider position) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${skinSliderPos}%` }}
              >
                <img
                  src={IMAGES.skinBefore}
                  alt="Skin Facial Transformation Before - Dull Dehydrated Complexion"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Dividing Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 shadow-[0_0_12px_rgba(212,175,55,0.8)] pointer-events-none z-20"
                style={{ left: `${skinSliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#12100e] border-2 border-amber-400 flex items-center justify-center shadow-xl">
                  <Sliders className="w-3.5 h-3.5 text-amber-300 rotate-90" />
                </div>
              </div>

              {/* Floating Status Badges */}
              <div className="absolute top-3 left-3 z-30 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-stone-700 text-stone-300 font-cinzel text-[10px] font-bold tracking-wider uppercase">
                  BEFORE: Dry & Dull
                </span>
              </div>

              <div className="absolute top-3 right-3 z-30 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md bg-amber-950/80 backdrop-blur-md border border-amber-500/60 text-amber-200 font-cinzel text-[10px] font-bold tracking-wider uppercase">
                  AFTER: Dewy Glass Skin
                </span>
              </div>

              {/* Invisible Range Slider for Smooth Dragging */}
              <input
                type="range"
                min="0"
                max="100"
                value={skinSliderPos}
                onChange={(e) => {
                  setSkinSliderPos(Number(e.target.value));
                  setSkinViewMode('split');
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                aria-label="Drag to compare skin before and after"
              />

              {/* Drag Hint on Bottom */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none bg-black/60 px-3 py-1 rounded-full text-[10px] text-stone-300 font-mono backdrop-blur-sm">
                ⇄ Drag left/right to compare
              </div>
            </div>

            {/* Quick Toggle Controls */}
            <div className="px-6 py-2.5 bg-[#171410] border-y border-amber-900/30 flex items-center justify-between">
              <span className="text-[11px] text-stone-400 font-medium">Quick View:</span>
              <div className="flex items-center gap-1 bg-[#100e0c] p-1 rounded-lg border border-stone-800 text-xs">
                {(['before', 'split', 'after'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => handleSkinMode(mode)}
                    className={`px-3 py-1 rounded text-[11px] font-cinzel uppercase tracking-wider transition-colors ${
                      skinViewMode === mode
                        ? 'bg-amber-500/25 text-amber-200 font-bold border border-amber-500/40'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-5 sm:p-6 flex items-center gap-3">
              <button
                onClick={() =>
                  onBookService(
                    'HydraFacial Glass Skin Glow',
                    'skin-care',
                    '₹XXXX',
                    'Before & After Skin Transformation Facial'
                  )
                }
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider hover:from-amber-300 hover:to-amber-500 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
              >
                <Calendar className="w-4 h-4 text-stone-950" />
                <span>Book HydraFacial Glass Skin</span>
              </button>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Makeover%20Place%20Salon,%20I%20saw%20the%20HydraFacial%20Before%20and%20After%20skin%20glow%20transformation.%20I%20would%20like%20to%20book%20an%20appointment.`}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-[#075e54]/50 border border-emerald-500/40 text-emerald-400 hover:bg-[#075e54] hover:text-white transition-colors"
                title="Consult on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
