import React from 'react';
import { motion } from 'framer-motion';
import wellnessNatureImg from '../assets/wellness-nature.jpg';
import botanicalsImg from '../assets/features/botanicals.jpg';
import therapistsImg from '../assets/features/therapists.jpg';
import hydrotherapyImg from '../assets/features/hydrotherapy.jpg';
import tailoredImg from '../assets/features/tailored.jpg';

const features = [
  {
    title: 'Organic Botanicals',
    description: 'Pure cold-pressed oils and alpine herbs.',
    image: botanicalsImg,
    alt: 'Cold-pressed botanical oils and fresh alpine herbs'
  },
  {
    title: 'Master Therapists',
    description: 'Over a decade of holistic expertise.',
    image: therapistsImg,
    alt: 'Holistic spa therapist performing hot stone treatment'
  },
  {
    title: 'Thermal Hydrotherapy',
    description: 'Magnesium, pink salt, and thermal pools.',
    image: hydrotherapyImg,
    alt: 'Steaming mineral thermal pool with Himalayan pink salt'
  },
  {
    title: 'Tailored Journeys',
    description: 'Custom scents, acoustics, and pressure.',
    image: tailoredImg,
    alt: 'Tibetan singing bowl, warm candle, and aromatic mist'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Features() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 overflow-hidden border-y border-stone-200/60">
      {/* Full-bleed nature wellness background image */}
      <img
        src={wellnessNatureImg}
        alt="Outdoor wellness pavilion surrounded by trees and natural thermal spring"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Balanced dark scrim for legibility on all screen sizes */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/55 to-stone-950/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-xl mx-auto mb-10 sm:mb-14"
        >
          <span className="text-xs uppercase tracking-widest text-sage-200 font-semibold block mb-2">
            The Serene Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal drop-shadow-sm">
            Elevated Wellness, Rooted in Nature
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-5 sm:gap-6 lg:gap-7"
        >
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl min-h-[17rem] sm:min-h-[19rem] lg:min-h-[21rem] p-6 sm:p-7 flex flex-col justify-end border border-white/25 hover:border-white/45 shadow-[0_22px_50px_rgba(0,0,0,0.75)] hover:shadow-[0_28px_65px_rgba(0,0,0,0.9)] transition-all duration-500 group"
            >
              {/* Card background image */}
              <img
                src={item.image}
                alt={item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Gradient overlay for crisp text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/15" />

              <div className="relative z-10">
                <h3 className="font-serif text-xl sm:text-2xl text-white font-medium mb-1.5 drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="text-sm text-spa-100/95 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
