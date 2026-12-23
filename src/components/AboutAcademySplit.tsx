import React from 'react';
import { Check, ArrowRight, Sparkles, GraduationCap } from 'lucide-react';
import { IMAGES } from '../data/salonData';

interface AboutAcademySplitProps {
  onOpenAbout: () => void;
  onOpenAcademy: () => void;
}

export const AboutAcademySplit: React.FC<AboutAcademySplitProps> = ({
  onOpenAbout,
  onOpenAcademy
}) => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#0b0a09] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8">
          
          {/* Card 1: ABOUT US */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-900/40 bg-[#12100e] flex flex-col justify-between group shadow-2xl shadow-black/80">
            {/* Background Image with Deep Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={IMAGES.salonInterior}
                alt="Makeover Place Unisex Salon Interior"
                className="w-full h-full object-cover filter brightness-[0.38] contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/80 to-[#0e0c0a]/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-between h-full">
              <div>
                <span className="font-cinzel text-xs tracking-[0.25em] uppercase text-amber-400 font-semibold flex items-center gap-2 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  ABOUT US
                </span>
                
                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight leading-tight mb-4">
                  Where Beauty Meets Excellence
                </h3>

                <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed mb-6 max-w-lg">
                  Makeover Place is a trusted unisex salon in Shivalik City, Mohali offering expert hair services, grooming, beauty care, and relaxing spa treatments in a clean, welcoming ambience.
                </p>

                {/* Cursive Signature */}
                <div className="my-6">
                  <span className="font-script text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 block">
                    Makeover Place
                  </span>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-stone-400 block mt-1">
                    Shivalik City, Mohali
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={onOpenAbout}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-amber-500/50 text-amber-200 hover:border-amber-400 hover:bg-amber-500/10 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
                >
                  <span>KNOW MORE ABOUT US</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: MAKEOVER PLACE TRAINING */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-900/40 bg-[#12100e] flex flex-col md:flex-row justify-between group shadow-2xl shadow-black/80">
            {/* Split layout: text left, image right */}
            <div className="p-8 sm:p-10 flex flex-col justify-between flex-1 z-10">
              <div>
                <span className="font-cinzel text-xs tracking-[0.25em] uppercase text-amber-400 font-semibold flex items-center gap-2 mb-3">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                  MAKEOVER PLACE TRAINING
                </span>

                <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight leading-tight mb-4">
                  Build Your Career in the Beauty Industry
                </h3>

                <p className="text-stone-300 text-sm font-light leading-relaxed mb-6">
                  Join our professional beauty & hair training programs and develop real salon skills through practical workshops, personal guidance, and hands-on practice.
                </p>

                {/* Academy Features checkmarks */}
                <div className="space-y-2.5 mb-8">
                  {[
                    'Experienced Mentors (Learn with Ms. Sonam & Team)',
                    'Practical Hair, Skin & Bridal Artistry Training',
                    'Hands-on Training on Live Models',
                    'Placement Support & Career Guidance'
                  ].map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-200">
                      <div className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                      </div>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={onOpenAcademy}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-xs tracking-wider uppercase shadow-lg shadow-amber-950/40 hover:from-[#ecc464] hover:to-[#bd8c2d] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>EXPLORE ACADEMY</span>
                  <ArrowRight className="w-4 h-4 text-[#1a1306]" />
                </button>
              </div>
            </div>

            {/* Right Academy Photo */}
            <div className="relative w-full md:w-5/12 min-h-[260px] md:min-h-full overflow-hidden bg-stone-900 border-t md:border-t-0 md:border-l border-amber-900/30">
              <img
                src={IMAGES.academyTraining}
                alt="Beauty Academy Styling Training"
                className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#12100e] via-transparent to-transparent opacity-80" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
