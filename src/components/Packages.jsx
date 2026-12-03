import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Clock } from 'lucide-react';
import { packages } from '../data/spaData';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Packages({ onSelectPackage }) {
  return (
    <section id="packages" className="pt-6 pb-20 bg-spa-100/60 border-t border-stone-200/60 relative overflow-hidden">
      {/* Subtle decorative background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-200/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-spa-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-xl mx-auto mb-12"
        >
          <span className="text-xs uppercase tracking-widest text-sage-700 font-semibold block mb-2">
            Signature Bundles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal">
            Immersive Wellness Journeys
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-0.5 w-20 bg-sage-600/60 mx-auto mt-4 origin-center"
          />
        </motion.div>

        {/* Packages Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-8 items-stretch"
        >
          {packages.map((pkg, pkgIdx) => (
            <motion.div
              key={pkg.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35 }}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-shadow duration-300 relative ${
                pkg.highlight
                  ? 'bg-stone-900 text-spa-50 shadow-2xl hover:shadow-[0_28px_60px_-12px_rgba(28,25,23,0.6)] border-2 border-sage-700 hover:border-sage-500'
                  : 'bg-white text-stone-900 border border-sage-700 hover:border-sage-800 shadow-md hover:shadow-[0_22px_50px_-12px_rgba(43,56,43,0.2)]'
              }`}
            >
              {pkg.highlight && (
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-sage-600 text-white text-[10px] uppercase tracking-widest font-bold px-4 py-1 rounded-lg shadow-md flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Most Beloved Retreat</span>
                </motion.div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs uppercase tracking-wider font-semibold flex items-center gap-1 ${
                    pkg.highlight ? 'text-sage-400' : 'text-sage-700'
                  }`}>
                    <Clock className="w-3.5 h-3.5" />
                    {pkg.duration}
                  </span>
                  <div className={`font-serif text-3xl font-bold ${
                    pkg.highlight ? 'text-white' : 'text-stone-900'
                  }`}>
                    {pkg.price}
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-medium mb-1">{pkg.name}</h3>
                <p className={`text-xs sm:text-sm mb-6 ${
                  pkg.highlight ? 'text-stone-300' : 'text-stone-600'
                }`}>
                  {pkg.tagline}
                </p>

                <div className="w-full h-px bg-stone-200/40 mb-6"></div>

                <div className="space-y-3.5 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.25 + pkgIdx * 0.12 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-3 text-xs sm:text-sm"
                    >
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        pkg.highlight ? 'bg-sage-600/30 text-sage-300' : 'bg-sage-100 text-sage-700'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className={pkg.highlight ? 'text-stone-200' : 'text-stone-700'}>
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectPackage(pkg)}
                className={`inline-flex items-center justify-center self-start px-7 py-3.5 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                  pkg.highlight
                    ? 'bg-sage-600 hover:bg-sage-500 text-white shadow-lg hover:shadow-[0_12px_26px_-4px_rgba(97,133,97,0.5)] hover:ring-2 hover:ring-sage-400/50 hover:ring-offset-2 hover:ring-offset-stone-900'
                    : 'bg-stone-900 hover:bg-sage-700 text-spa-50 hover:shadow-[0_10px_24px_-4px_rgba(61,84,61,0.4)] hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2'
                }`}
              >
                Reserve This Journey
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
