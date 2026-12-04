import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { treatments } from '../data/spaData';

const categories = ['All', 'Massages', 'Facial & Glow', 'Hydrotherapy', 'Holistic Rituals'];

export default function Services({ onBookTreatment }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTreatments = activeCategory === 'All'
    ? treatments
    : treatments.filter((t) => t.category === activeCategory);

  return (
    <section id="treatments" className="pt-6 pb-20 bg-spa-50 relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-sage-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-spa-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs uppercase tracking-widest text-sage-700 font-semibold block mb-2">
              Our Offerings
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal">
              Signature Treatments
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-0.5 w-16 bg-sage-600/60 origin-left mt-3"
            />
          </motion.div>

          {/* Animated Sliding Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-1.5 bg-white/90 backdrop-blur-sm p-1.5 rounded-xl border border-stone-200/80 shadow-sm self-start lg:self-auto"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 sm:px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? 'text-spa-50'
                      : 'text-stone-600 hover:text-sage-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTreatmentTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-stone-900 rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Treatment Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment, index) => (
              <motion.div
                layout
                key={treatment.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{
                  layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.45, delay: index * 0.06 },
                  y: { duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
                }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/70 hover:border-sage-300/80 shadow-sm hover:shadow-[0_20px_45px_-12px_rgba(43,56,43,0.18)] transition-shadow duration-300 flex flex-col group"
              >
                {/* Treatment Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-sm text-spa-50 text-[11px] uppercase tracking-wider font-medium px-3 py-1 rounded-lg">
                    {treatment.category}
                  </div>
                  {treatment.popular && (
                    <div className="absolute top-4 right-4 bg-sage-600 text-white text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-lg shadow-sm">
                      Signature
                    </div>
                  )}
                  <div className="absolute bottom-3 right-4 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs font-semibold text-stone-800 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    <span>{treatment.rating}</span>
                  </div>
                </div>

                {/* Treatment Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-sage-600" />
                        {treatment.duration}
                      </span>
                      <span className="font-serif text-lg font-bold text-stone-900">
                        {treatment.price}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-stone-900 mb-1.5 group-hover:text-sage-700 transition-colors duration-300">
                      {treatment.name}
                    </h3>

                    <p className="text-stone-600 text-xs sm:text-sm leading-snug mb-2.5">
                      {treatment.description}
                    </p>

                    {/* Benefit bullets */}
                    <div className="space-y-1 mb-4">
                      {treatment.benefits.map((b, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-stone-600">
                          <CheckCircle className="w-3.5 h-3.5 text-sage-500 flex-shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Book Button */}
                  <button
                    onClick={() => onBookTreatment(treatment)}
                    className="inline-flex items-center justify-center self-start gap-2 border border-stone-800 text-stone-900 hover:bg-stone-900 hover:text-white px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(61,84,61,0.35)] hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2 active:translate-y-0 group/btn whitespace-nowrap"
                  >
                    <span>Reserve Treatment</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
