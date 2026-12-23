import React from 'react';
import { Scissors, Sparkles, Wand2, Paintbrush, Flower2, FlaskConical, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';
import { ServiceCategory } from '../types';

interface ServicesSectionProps {
  onOpenServicesMenu: (categoryId?: string) => void;
  onSelectServiceForBooking: (serviceName: string, category: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenServicesMenu,
  onSelectServiceForBooking
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      case 'Wand2':
        return <Wand2 className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      case 'Brush':
        return <Paintbrush className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      case 'Flower2':
        return <Flower2 className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      case 'FlaskConical':
        return <FlaskConical className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-400 stroke-[1.5]" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#090807] relative overflow-hidden">
      {/* Subtle gold ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[25rem] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-amber-400/90 font-semibold block mb-2">
            OUR SERVICES
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight">
            Luxury Beauty & Grooming Services
          </h2>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
        </div>

        {/* 6 Grid Service Cards matching Screenshot */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-3.5">
          {SERVICES_DATA.map((service: ServiceCategory) => (
            <div
              key={service.id}
              onClick={() => onOpenServicesMenu(service.id)}
              className="group cursor-pointer flex flex-col rounded-xl overflow-hidden border border-amber-900/40 bg-[#12100e] hover:border-amber-400/70 hover:shadow-xl hover:shadow-amber-950/30 transition-all duration-300"
            >
              {/* Top part: Icon + Title */}
              <div className="p-4 sm:p-5 flex flex-col items-center text-center bg-gradient-to-b from-[#181512] to-[#12100e] border-b border-amber-900/20 group-hover:from-[#201b16] transition-colors min-h-[110px] justify-center">
                <div className="w-10 h-10 mb-2.5 rounded-full bg-amber-500/10 border border-amber-500/25 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-400 transition-all">
                  {getIcon(service.iconName)}
                </div>
                <h3 className="font-cinzel text-[11px] sm:text-xs font-bold tracking-wider text-stone-200 group-hover:text-amber-300 transition-colors uppercase leading-tight">
                  {service.title}
                  <span className="block text-[9.5px] sm:text-[10px] text-amber-300/80 font-normal">
                    {service.subtitle}
                  </span>
                </h3>
              </div>

              {/* Bottom part: Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                <img
                  src={service.image}
                  alt={`${service.title} ${service.subtitle}`}
                  className="w-full h-full object-cover group-hover:scale-110 filter brightness-95 contrast-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* View Details hover indicator */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-amber-200/90 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3 h-3 text-amber-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onOpenServicesMenu()}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-md bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-xs tracking-[0.18em] uppercase shadow-lg shadow-amber-950/40 hover:from-[#ecc464] hover:to-[#bd8c2d] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>VIEW ALL SERVICES</span>
            <ArrowRight className="w-4 h-4 text-[#1a1306]" />
          </button>
        </div>

      </div>
    </section>
  );
};
