import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Clock, Star } from 'lucide-react';

const leftContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const leftItemVariants = {
  hidden: { opacity: 0, x: -24, y: 12 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-spa-100/70 via-spa-50 to-spa-50">
      {/* Decorative organic shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-200/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-spa-300/30 rounded-full blur-3xl pointer-events-none -ml-20"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <motion.div
            variants={leftContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Pill */}
            <motion.div
              variants={leftItemVariants}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-500/10 border border-sage-500/20 text-sage-800 text-xs font-semibold tracking-wider uppercase mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-sage-600" />
              <span>Sanctuary for the Soul & Senses</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={leftItemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.15] font-normal tracking-tight mb-6"
            >
              Immerse in holistic calm, <br className="hidden sm:inline" />
              <span className="italic font-serif text-sage-700">awaken</span> your vitality.
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={leftItemVariants}
              className="text-base sm:text-lg text-stone-600 max-w-lg font-normal leading-relaxed mb-8"
            >
              Restorative massages, organic skincare, and mineral hydrotherapy by master therapists.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={leftItemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <button
                onClick={() => onOpenBooking()}
                className="flex items-center justify-center gap-2.5 bg-sage-700 hover:bg-sage-800 text-white px-8 py-4 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 ease-out shadow-md hover:shadow-[0_12px_26px_-4px_rgba(61,84,61,0.45)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-600/40 hover:ring-offset-2 active:translate-y-0"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve An Appointment</span>
              </button>

              <Link
                to="/treatments"
                className="flex items-center justify-center gap-2 border border-stone-300 hover:border-stone-800 text-stone-800 px-7 py-4 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 ease-out bg-white/60 hover:bg-white hover:shadow-md hover:-translate-y-0.5 hover:ring-2 hover:ring-stone-300/60 hover:ring-offset-2 active:translate-y-0"
              >
                <span>Explore Treatments</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={leftItemVariants}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-200/80 w-full max-w-lg"
            >
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">4.9 / 5</div>
                <div className="flex items-center gap-1 text-amber-500 my-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-stone-500">Over 1,200 Reviews</span>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">100%</div>
                <span className="text-xs text-stone-500 block mt-1.5">Organic Botanicals</span>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-stone-900">15+</div>
                <span className="text-xs text-stone-500 block mt-1.5">Years of Mastery</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
                  alt="Spa pool and relaxation beds"
                  className="w-full h-[22rem] sm:h-[27rem] lg:h-[30rem] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 max-w-[65%] text-white">
                  <span className="text-xs tracking-widest uppercase font-semibold text-spa-200">The Hydro Sanctuary</span>
                  <p className="font-serif text-xl font-medium mt-1">Thermal pools & quiet solarium</p>
                </div>
              </div>

              {/* Floating Highlight Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-10 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-stone-200/60 max-w-xs hidden sm:flex items-center gap-3.5 z-20"
              >
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600 flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-stone-900 uppercase tracking-wider">Open Daily</h4>
                  <p className="text-xs text-stone-600 mt-0.5">8:00 AM – 9:00 PM</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
