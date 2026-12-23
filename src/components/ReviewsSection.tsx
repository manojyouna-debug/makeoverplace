import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  MessageCircleHeart,
  CheckCircle2,
  Pause,
  Play,
  ExternalLink
} from 'lucide-react';
import { GOOGLE_REVIEWS_DATA, SALON_INFO } from '../data/salonData';

const GoogleOfficialIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

export const ReviewsSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackSetRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactTimerRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Seamless continuous-loop autoplay via requestAnimationFrame
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speedPxPerSec = prefersReduced ? 18 : 38;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setWidth = trackSetRef.current?.offsetWidth || 0;
      if (!isPaused && !isHoveringRef.current && !isInteractingRef.current && setWidth > 0) {
        container.scrollLeft += speedPxPerSec * dt;
        if (container.scrollLeft >= setWidth) {
          container.scrollLeft -= setWidth;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (interactTimerRef.current) window.clearTimeout(interactTimerRef.current);
    };
  }, [isPaused]);

  const pauseBriefly = (ms = 1400) => {
    isInteractingRef.current = true;
    if (interactTimerRef.current) window.clearTimeout(interactTimerRef.current);
    interactTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
    }, ms);
  };

  const nudgeCarousel = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    const setWidth = trackSetRef.current?.offsetWidth || 0;
    if (!container || setWidth === 0) return;

    pauseBriefly(1200);
    const delta = 380;

    if (direction === 'prev' && container.scrollLeft <= delta) {
      container.scrollLeft += setWidth;
    } else if (direction === 'next' && container.scrollLeft >= setWidth) {
      container.scrollLeft -= setWidth;
    }

    container.scrollBy({
      left: direction === 'next' ? delta : -delta,
      behavior: 'smooth'
    });
  };

  const renderReviewSet = (prefix: string, ariaHidden?: boolean) => (
    <div
      ref={prefix === 'set-a' ? trackSetRef : undefined}
      className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
      aria-hidden={ariaHidden || undefined}
    >
      {GOOGLE_REVIEWS_DATA.map((rev) => (
        <article
          key={`${prefix}-${rev.id}`}
          className="w-[300px] sm:w-[360px] lg:w-[390px] shrink-0 rounded-xl border border-amber-900/40 bg-[#12100e] p-6 sm:p-7 flex flex-col justify-between hover:border-amber-400/70 transition-all duration-300 shadow-xl shadow-black/60 relative group"
        >
          {/* Card Top Row: Gold Quote Mark + Official Google Badge Link */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="text-amber-400/35 group-hover:text-amber-400/70 transition-colors">
                <Quote className="w-7 h-7" />
              </div>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={ariaHidden ? -1 : undefined}
                title="Verified on Google Maps"
                aria-label={`View ${rev.name}'s review on Google`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1a1714] border border-stone-700/80 hover:border-amber-400/60 transition-colors"
              >
                <GoogleOfficialIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] font-medium text-stone-300 tracking-wide">
                  Google
                </span>
              </a>
            </div>

            {/* Star Row */}
            <div className="flex items-center gap-0.5 mb-3">
              {[...Array(rev.stars)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-stone-300 text-sm font-light leading-relaxed line-clamp-6 italic mb-6">
              &ldquo;{rev.text}&rdquo;
            </p>

            {/* Owner Reply Note if present */}
            {rev.hasOwnerReply && (
              <div className="mb-5 p-3 rounded-lg bg-amber-500/5 border border-amber-500/15 text-[11px] text-amber-200/80">
                <span className="font-semibold text-amber-300 mb-1 flex items-center gap-1">
                  <MessageCircleHeart className="w-3.5 h-3.5 text-amber-400" />
                  Makeover Place Response:
                </span>
                <p className="line-clamp-2 italic">{rev.ownerReply}</p>
              </div>
            )}
          </div>

          {/* Reviewer Details Footer */}
          <div className="pt-4 border-t border-amber-900/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-amber-600/40 to-stone-800 border border-amber-400/40 flex items-center justify-center text-amber-200 font-cinzel font-bold text-sm">
                {rev.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h4 className="font-cinzel text-xs font-bold text-stone-100 flex items-center gap-1.5 truncate">
                  <span className="truncate">{rev.name}</span>
                  <span title="Verified Google Reviewer" className="shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4285F4]" />
                  </span>
                </h4>
                <span className="text-[11px] text-stone-400 block truncate">
                  {rev.reviewCount} · {rev.timeAgo}
                </span>
              </div>
            </div>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={ariaHidden ? -1 : undefined}
              className="shrink-0 text-stone-500 hover:text-amber-300 transition-colors"
              aria-label="Open on Google Maps"
              title="Open on Google Maps"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section id="reviews" className="py-20 bg-[#090807] relative overflow-hidden">
      {/* Soft golden ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-cinzel text-xs tracking-[0.3em] uppercase text-amber-400 font-semibold block mb-2">
            CLIENT LOVE · VERIFIED GOOGLE REVIEWS
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-stone-100 tracking-tight">
            What Our Clients Say
          </h2>

          {/* Official Google Rating Pill Link */}
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center justify-center gap-2.5 mt-4 px-4 py-2 rounded-full bg-[#14110e] border border-amber-500/35 hover:border-amber-400 transition-colors shadow-md"
          >
            <GoogleOfficialIcon className="w-5 h-5 shrink-0" />
            <span className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="font-mono text-xs text-amber-200 font-bold">
              {SALON_INFO.rating}/5
            </span>
            <span className="text-xs text-stone-400">
              based on <strong className="text-stone-200">{SALON_INFO.totalReviews}</strong> Google Reviews
            </span>
          </a>

          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-5" />
        </div>
      </div>

      {/* Full-Width Continuous-Loop Autoplay Carousel */}
      <div
        className="relative w-full z-10"
        onMouseEnter={() => {
          isHoveringRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
        }}
      >
        {/* Left & Right Soft Fade Edge Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#090807] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#090807] to-transparent z-20" />

        <div
          ref={scrollContainerRef}
          onTouchStart={() => pauseBriefly(2400)}
          onWheel={() => pauseBriefly(1800)}
          className="overflow-x-auto no-scrollbar py-2 px-4 sm:px-6 lg:px-8"
        >
          <div className="flex w-max">
            {renderReviewSet('set-a', false)}
            {renderReviewSet('set-b', true)}
          </div>
        </div>
      </div>

      {/* Carousel Controls & Official Google Action Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-8">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => nudgeCarousel('prev')}
            className="p-2.5 rounded-full border border-amber-500/35 bg-[#12100e] text-amber-300 hover:border-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer"
            aria-label="Previous Google reviews"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-amber-500/35 bg-[#12100e] text-amber-200 hover:border-amber-400 hover:bg-amber-500/10 text-xs font-cinzel uppercase tracking-wider transition-colors cursor-pointer"
            aria-label={isPaused ? 'Resume reviews autoplay' : 'Pause reviews autoplay'}
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => nudgeCarousel('next')}
            className="p-2.5 rounded-full border border-amber-500/35 bg-[#12100e] text-amber-300 hover:border-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer"
            aria-label="Next Google reviews"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Official Google Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#14110e] border border-amber-500/45 text-xs font-semibold text-amber-200 hover:text-stone-950 hover:bg-gradient-to-r hover:from-amber-300 hover:to-amber-500 transition-all shadow-lg"
          >
            <GoogleOfficialIcon className="w-4 h-4 shrink-0" />
            <span>
              Read All Google Reviews ({SALON_INFO.rating}/5 · {SALON_INFO.totalReviews})
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>

          <a
            href={SALON_INFO.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-stone-700 bg-[#12100e] text-xs font-medium text-stone-200 hover:border-amber-400/60 hover:text-amber-200 transition-all"
          >
            <GoogleOfficialIcon className="w-4 h-4 shrink-0" />
            <span>Google Business Profile</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
};
