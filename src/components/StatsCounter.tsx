import React from 'react';
import { Users, Scissors, Sparkles, Crown, ShieldCheck } from 'lucide-react';
import { STATS } from '../data/salonData';

export const StatsCounter: React.FC = () => {
  const getStatIcon = (icon: string) => {
    switch (icon) {
      case 'Users':
        return <Users className="w-5 h-5 text-amber-400/90" />;
      case 'Scissors':
        return <Scissors className="w-5 h-5 text-amber-400/90" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-400/90" />;
      case 'Crown':
        return <Crown className="w-5 h-5 text-amber-400/90" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-amber-400/90" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-400/90" />;
    }
  };

  return (
    <section className="py-12 bg-gradient-to-r from-[#0d0c0b] via-[#14110d] to-[#0d0c0b] border-y border-amber-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 items-center text-center">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center p-3 group ${
                idx === 4 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 group-hover:scale-110 transition-transform">
                  {getStatIcon(stat.icon)}
                </div>
                <span className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fff0c2] via-[#dfba6d] to-[#aa771c] tabular-nums">
                  {stat.value}
                </span>
              </div>
              <span className="font-cinzel text-[11px] sm:text-xs tracking-wider uppercase text-stone-300 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
