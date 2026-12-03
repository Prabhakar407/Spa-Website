import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';

export default function TreatmentsPage({ onBookTreatment }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="pt-20 min-h-[calc(100vh-16rem)] bg-spa-50"
    >
      <Services onBookTreatment={onBookTreatment} />
    </motion.div>
  );
}
