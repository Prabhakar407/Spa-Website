import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroPool from '../assets/hero/hero-1-thermal-pool.jpg';
import heroSuite from '../assets/hero/hero-2-treatment-suite.jpg';
import heroBotanicals from '../assets/hero/hero-3-botanicals.jpg';
import heroLounge from '../assets/hero/hero-4-zen-lounge.jpg';

const slides = [
  {
    src: heroPool,
    alt: 'Serene thermal mineral spa pool',
    label: 'Thermal Sanctuary',
  },
  {
    src: heroSuite,
    alt: 'Luxury private treatment suite',
    label: 'Private Suites',
  },
  {
    src: heroBotanicals,
    alt: 'Organic botanical oils and linen towels',
    label: 'Organic Botanicals',
  },
  {
    src: heroLounge,
    alt: 'Sunlit zen solarium and tea lounge',
    label: 'Zen Solarium',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full pt-[4.75rem] lg:pt-0 lg:h-screen bg-spa-50"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Sanctuary gallery slider"
    >
      <div className="relative w-full h-[62svh] sm:h-[74svh] min-h-[26rem] max-h-[48rem] lg:h-full lg:max-h-none overflow-hidden">
        {/* Horizontal sliding track */}
        <motion.div
          className="flex w-full h-full"
          animate={{ x: `-${current * 100}%` }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="relative w-full h-full flex-shrink-0">
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent to-stone-950/10" />
            </div>
          ))}
        </motion.div>

        {/* Bottom minimal bar: caption + dots + arrows */}
        <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-6 sm:px-8 flex items-end justify-between gap-4">
          <div className="text-white">
            <span className="text-[11px] uppercase tracking-[0.25em] text-spa-200 font-medium block">
              0{current + 1} / 0{slides.length}
            </span>
            <p className="font-serif text-xl sm:text-2xl font-normal tracking-wide mt-0.5">
              {slides[current].label}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Pagination dots */}
            <div className="hidden sm:flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.label}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    current === idx
                      ? 'w-8 bg-spa-50'
                      : 'w-2.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            {/* Arrow controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                aria-label="Previous image"
                className="w-10 h-10 rounded-lg bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 hover:border-white/60 text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-white/35 active:translate-y-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next image"
                className="w-10 h-10 rounded-lg bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 hover:border-white/60 text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-white/35 active:translate-y-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
