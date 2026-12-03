import React from 'react';
import { motion } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Experience from '../components/Experience';

export default function HomePage({ onOpenBooking }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <HeroSlider />
      <Hero onOpenBooking={onOpenBooking} />
      <Features />
      <Experience />
    </motion.div>
  );
}
