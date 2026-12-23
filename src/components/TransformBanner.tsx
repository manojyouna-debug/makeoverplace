import React from 'react';
import { Calendar, MessageSquare, PhoneCall } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface TransformBannerProps {
  onOpenBooking: () => void;
}

export const TransformBanner: React.FC<TransformBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-12 bg-[#090807] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-[#171410] via-[#1f1a14] to-[#171410] p-6 sm:p-10 shadow-2xl shadow-black relative overflow-hidden">
          
          {/* Subtle Ambient Gold Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5 text-left">
              <h3 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 leading-tight">
                READY TO TRANSFORM YOUR LOOK?
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm font-light mt-2 max-w-md">
                Book your appointment today and experience the Makeover Place difference in Shivalik City, Mohali.
              </p>
            </div>

            {/* Right Action Buttons matching Screenshot */}
            <div className="lg:col-span-7 flex flex-wrap sm:flex-nowrap items-center justify-start lg:justify-end gap-3 sm:gap-4">
              
              {/* 1. Book Appointment */}
              <button
                onClick={onOpenBooking}
                className="flex-1 sm:flex-none flex items-center gap-3 px-5 py-3 rounded-xl border border-amber-500/50 bg-[#241d15]/80 hover:bg-amber-500/20 hover:border-amber-400 transition-all cursor-pointer text-left group"
              >
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 group-hover:scale-110 transition-transform">
                  <Calendar className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex flex-col">
                  <span className="font-cinzel text-xs font-bold text-amber-100 group-hover:text-amber-300 transition-colors uppercase whitespace-nowrap">
                    BOOK APPOINTMENT
                  </span>
                  <span className="text-[10px] text-stone-400 font-sans whitespace-nowrap">
                    Quick & Easy Booking
                  </span>
                </div>
              </button>

              {/* 2. WhatsApp Us */}
              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Makeover%20Place%20Salon,%20I%20would%20like%20to%20inquire%20about%20services%20and%20booking.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none flex items-center gap-3 px-5 py-3 rounded-xl border border-emerald-500/30 bg-[#0d221a]/80 hover:bg-emerald-900/30 hover:border-emerald-400/60 transition-all text-left group"
              >
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-cinzel text-xs font-bold text-emerald-100 group-hover:text-emerald-300 transition-colors uppercase whitespace-nowrap">
                    WHATSAPP US
                  </span>
                  <span className="text-[10px] text-stone-400 font-sans whitespace-nowrap">
                    Chat with our Expert
                  </span>
                </div>
              </a>

              {/* 3. Call Us Now */}
              <a
                href={`tel:${SALON_INFO.phoneRaw1}`}
                className="w-full sm:w-auto flex items-center gap-3 px-5 py-3 rounded-xl border border-amber-500/40 bg-[#20180e]/90 hover:bg-amber-600/20 hover:border-amber-300 transition-all text-left group"
              >
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 group-hover:scale-110 transition-transform">
                  <PhoneCall className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex flex-col">
                  <span className="font-cinzel text-[10px] font-bold text-stone-400 uppercase tracking-widest whitespace-nowrap">
                    CALL US NOW
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-amber-300 tracking-wider whitespace-nowrap">
                    {SALON_INFO.phone1}
                  </span>
                </div>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
