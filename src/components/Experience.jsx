import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Wind, Sun, Coffee } from 'lucide-react';

const initialCards = [
  {
    id: 'relaxation',
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    alt: 'Massage relaxation room',
    label: 'Treatment Suites',
  },
  {
    id: 'botanicals',
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    alt: 'Herbal essential oils and botanicals',
    label: 'Botanical Oils',
  },
  {
    id: 'bath',
    src: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
    alt: 'Candlelit bath tub',
    label: 'Thermal Baths',
  },
  {
    id: 'rituals',
    src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80',
    alt: 'Holistic meditation and treatments',
    label: 'Holistic Calm',
  },
];

export default function Experience() {
  const [cards, setCards] = useState(initialCards);
  const [isPaused, setIsPaused] = useState(false);

  const rotateClockwise = () => {
    setCards((prev) => [prev[2], prev[0], prev[3], prev[1]]);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(rotateClockwise, 3200);
    return () => clearInterval(interval);
  }, [isPaused]);

  const highlights = [
    {
      icon: Wind,
      title: 'Cedarwood Sauna',
      text: 'Eucalyptus and thyme herbal steam.'
    },
    {
      icon: Sun,
      title: 'Zen Courtyard',
      text: 'Sunlit lounge with bamboo garden.'
    },
    {
      icon: Volume2,
      title: 'Sound Therapy',
      text: 'Singing bowls and calm frequencies.'
    },
    {
      icon: Coffee,
      title: 'Botanical Tea Bar',
      text: 'Organic herbal brews all day.'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-stone-900 text-spa-50 relative overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sage-900/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="text-xs uppercase tracking-widest text-spa-400 font-semibold block mb-2">
              The Sanctuary Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
              Designed for <span className="italic font-serif text-spa-300">Quiet Stillness</span>.
            </h2>
            <p className="text-stone-400 text-sm sm:text-base leading-relaxed mb-8">
              Complimentary thermal suites and tea lounge included with every visit.
            </p>

            <div className="space-y-5">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-stone-800 border border-stone-700/80 flex items-center justify-center text-spa-300 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium text-spa-100">{h.title}</h4>
                      <p className="text-xs sm:text-sm text-stone-400">{h.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Imagery Collage - Clockwise Position Interchange */}
          <div
            className="lg:col-span-7 grid grid-cols-2 gap-4 items-start"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {cards.map((card, idx) => (
              <motion.div
                key={card.id}
                layout
                onClick={rotateClockwise}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  layout: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.65, delay: idx * 0.15 },
                  scale: { duration: 0.65, delay: idx * 0.15 },
                }}
                className={`relative rounded-2xl overflow-hidden shadow-xl h-[12rem] sm:h-[14.5rem] lg:h-[16rem] border border-stone-800 cursor-pointer group ${
                  idx % 2 === 1 ? 'mt-4' : ''
                }`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs uppercase tracking-widest text-spa-100 font-medium">
                  {card.label}
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
