import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Sparkles, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { testimonials } from '../data/spaData';
import { TestimonialCoverflow } from '@/components/ui/testimonial-coverflow';
import video1 from '../assets/hero/Video1.mp4';
import video2 from '../assets/hero/Video2.mp4';
import video3 from '../assets/hero/Video3.mp4';

const videoStories = [
  {
    src: video1,
    ritual: 'Balinese Deep Tissue',
    feedback: 'The calming aroma and skilled therapists melted away weeks of fatigue in one session.',
    author: 'Ananya Sharma',
    location: 'Mumbai',
    rating: 5,
  },
  {
    src: video2,
    ritual: 'Thermal Hydrotherapy',
    feedback: 'Peaceful atmosphere from the first moment. The warm mineral bath felt deeply restorative.',
    author: 'Ishita Verma',
    location: 'Bandra West',
    rating: 5,
  },
  {
    src: video3,
    ritual: 'Couples Harmony',
    feedback: 'Every detail was thoughtful and unhurried. Truly our favorite spa sanctuary in the city.',
    author: 'Meera & Kabir Nair',
    location: 'Guests',
    rating: 5,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function VideoStoryCard({ story }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-sage-600/50 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(43,56,43,0.16)] transition-shadow duration-300 flex flex-col group"
    >
      {/* Compact Portrait Video Frame */}
      <div className="relative w-full h-[19rem] sm:h-[20.5rem] bg-stone-950 overflow-hidden">
        <video
          ref={videoRef}
          src={story.src}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent to-stone-950/20" />

        {/* Ritual Badge */}
        <span className="absolute top-3 left-3 bg-stone-900/75 backdrop-blur-md text-spa-50 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-lg border border-white/15">
          {story.ritual}
        </span>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-stone-900/75 hover:bg-sage-700 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transition-colors duration-300"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-spa-200" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-sage-300" />
          )}
        </button>
      </div>

      {/* Cohesive Written Feedback */}
      <div className="px-5 py-3.5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(story.rating)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <Quote className="w-4 h-4 text-sage-600/50" />
          </div>

          <p className="text-stone-700 text-sm leading-snug italic mb-2.5">
            "{story.feedback}"
          </p>
        </div>

        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          <h4 className="font-serif text-stone-900 font-medium text-base">
            {story.author}
          </h4>
          <span className="text-[11px] uppercase tracking-wider text-sage-700 font-semibold">
            {story.location}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

const stats = [
  { value: '4.9 / 5', label: 'Average Rating' },
  { value: '1,200+', label: 'Guest Reviews' },
  { value: '98%', label: 'Return Visits' },
];

const coverflowItems = testimonials.map((t, i) => ({
  id: t.id || String(i + 1),
  quote: t.quote,
  name: t.author,
  role: t.role,
  company: t.company,
  avatarUrl: t.avatar,
}));

export default function Testimonials({ onOpenBooking }) {
  return (
    <section
      id="testimonials"
      className="pt-3 pb-20 bg-gradient-to-b from-spa-50 via-white to-spa-50/70 border-t border-stone-200/60 relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-sage-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-spa-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-xl mx-auto mb-6"
        >
          <span className="text-xs uppercase tracking-widest text-sage-700 font-semibold block mb-1">
            Guest Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-normal">
            Voices of Restored Balance
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-0.5 w-20 bg-sage-600/60 mx-auto mt-2.5 origin-center"
          />
        </motion.div>

        {/* Compact 3-Column Video & Feedback Showcase */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] max-w-5xl mx-auto gap-6 mb-14"
        >
          {videoStories.map((story, idx) => (
            <VideoStoryCard key={idx} story={story} />
          ))}
        </motion.div>

        {/* Compact Rating Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-3 max-w-2xl mx-auto mb-12 bg-white/90 backdrop-blur-sm rounded-2xl border border-stone-200/80 shadow-sm divide-x divide-stone-200/80"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="py-4 px-3 sm:px-6 text-center">
              <div className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-stone-500 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Interactive 3D Coverflow Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <TestimonialCoverflow
            items={coverflowItems}
            title="Guest Reflections"
            defaultIndex={1}
          />
        </motion.div>

        {/* Luxury Dark CTA Banner */}
        {onOpenBooking && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 bg-stone-900 text-spa-50 rounded-3xl p-8 sm:p-10 border border-stone-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-sage-400 font-semibold mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Your Turn to Unwind</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                Ready for Your Sanctuary Escape?
              </h3>
            </div>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-500 text-white px-8 py-4 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg hover:shadow-[0_12px_26px_-4px_rgba(97,133,97,0.5)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-400/50 hover:ring-offset-2 hover:ring-offset-stone-900 active:translate-y-0 flex-shrink-0 group/cta"
            >
              <span>Reserve Your Appointment</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
