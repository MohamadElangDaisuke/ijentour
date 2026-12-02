'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { defaultDestinations, Destination } from '../../lib/destinationsStorage';

export default function DestinationInspiration() {
  const [destinations, setDestinations] = useState<Destination[]>(defaultDestinations);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Sync data dari Database API jika tersedia
  useEffect(() => {
    fetch('/api/destinations')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.destinations && data.destinations.length > 0) {
          setDestinations(data.destinations);
        }
      })
      .catch(() => {});
  }, []);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [destinations]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-secondary-950 py-14 sm:py-18 lg:py-20 text-secondary-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading Section */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-secondary-950 dark:text-white tracking-tight">
              Get inspired for your next trip
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-secondary-600 dark:text-secondary-300">
              Explore breathtaking natural landscapes and magical spots across Banyuwangi and surrounding areas.
            </p>
          </div>
          <Link
            href="/destinations"
            className="hidden sm:inline-flex items-center text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors shrink-0"
          >
            View all destinations <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Carousel Slider */}
        <div className="relative group">
          {/* Previous Scroll Button */}
          <button
            type="button"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 text-secondary-950 dark:text-white shadow-xl transition-all duration-200 cursor-pointer ${
              canScrollLeft
                ? 'opacity-100 hover:bg-primary-500 dark:hover:bg-primary-500 hover:text-secondary-950 dark:hover:text-secondary-950 hover:scale-105 active:scale-95'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
          </button>

          {/* Next Scroll Button */}
          <button
            type="button"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className={`absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 text-secondary-950 dark:text-white shadow-xl transition-all duration-200 cursor-pointer ${
              canScrollRight
                ? 'opacity-100 hover:bg-primary-500 dark:hover:bg-primary-500 hover:text-secondary-950 dark:hover:text-secondary-950 hover:scale-105 active:scale-95'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            <ChevronRight className="h-5 w-5 stroke-[2.5]" />
          </button>

          {/* Destination Cards Horizontal List */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 pt-1 hide-scrollbar scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {destinations.map((dest) => {
              const slug = (dest as any).slug || dest.id.replace('dest-', '');
              return (
                <Link
                  key={dest.id}
                  href={`/destinations/${slug}`}
                  className="group/card relative h-48 sm:h-56 w-[260px] sm:w-[310px] shrink-0 snap-start overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 select-none block"
                >
                  {/* Destination Photo */}
                  <Image
                    src={dest.image || '/images/pkg-bluefire.png'}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 260px, 310px"
                    className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Category Tag Badge */}
                  <div className="absolute left-3.5 top-3.5 z-10">
                    <span className="inline-block rounded-md bg-white/90 dark:bg-secondary-950/85 dark:border dark:border-white/15 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-secondary-950 dark:text-white shadow-xs">
                      {dest.tag || 'Destination'}
                    </span>
                  </div>

                  {/* Destination Name */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight drop-shadow-md group-hover/card:text-primary-300 transition-colors">
                      {dest.name}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* View All Link for Mobile */}
        <div className="mt-4 text-center sm:hidden">
          <Link
            href="/destinations"
            className="inline-flex items-center text-xs font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            View all destinations <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
}
