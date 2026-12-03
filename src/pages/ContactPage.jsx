import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Calendar, Send, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

export default function ContactPage({ onOpenBooking }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Private Suite & Ritual Inquiry',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="pt-24 pb-20 min-h-[calc(100vh-16rem)] bg-gradient-to-b from-spa-100/50 via-spa-50 to-spa-50 relative overflow-hidden"
    >
      {/* Ambient decorative blurs */}
      <div className="absolute -top-10 right-0 w-96 h-96 bg-sage-200/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-spa-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-xl mx-auto mb-8 sm:mb-10"
        >
          <span className="text-xs uppercase tracking-widest text-sage-700 font-semibold block mb-1.5">
            Concierge & Location
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-stone-900 font-normal">
            Contact & Hours
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-0.5 w-20 bg-sage-600/60 mx-auto mt-3 origin-center"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Google Map + Visit & Connect */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Google Map Card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="h-[15rem] sm:h-[16.5rem] lg:h-[17rem] bg-white rounded-xl overflow-hidden border border-sage-700 hover:border-sage-800 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(43,56,43,0.14)] transition-shadow duration-300 flex flex-col"
            >
              <iframe
                title="Serene Haven Spa — 42 Pali Hill, Bandra West, Mumbai"
                src="https://www.google.com/maps?q=42+Pali+Hill,+Bandra+West,+Mumbai,+Maharashtra+400050&output=embed"
                className="w-full h-full border-0 flex-1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </motion.div>

            {/* Location & Direct Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="flex-1 flex flex-col justify-between bg-white rounded-xl p-6 border border-sage-700 hover:border-sage-800 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(43,56,43,0.14)] transition-shadow duration-300 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-sage-50 text-sage-700 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-2xl text-stone-900 font-medium">Visit & Connect</h2>
              </div>

              <div className="space-y-2.5 text-sm text-stone-600">
                <div className="p-2.5 sm:p-3 rounded-lg bg-spa-50/70 border border-stone-200/70">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block mb-0.5">
                    Sanctuary Address
                  </span>
                  <p className="text-stone-800 font-medium leading-snug">
                    42 Pali Hill, Bandra West<br />
                    Mumbai, Maharashtra 400050
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  <a
                    href="tel:+919820471630"
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-spa-50/70 border border-stone-200/70 hover:border-sage-700 hover:bg-sage-50/50 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-sage-600 flex-shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-400 block">
                          Concierge Phone
                        </span>
                        <span className="text-stone-800 font-medium group-hover:text-sage-700 transition-colors">
                          +91 98204 71630
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-sage-700 group-hover:translate-x-1 transition-all duration-300" />
                  </a>

                  <a
                    href="mailto:concierge@serenehavenspa.com"
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-spa-50/70 border border-stone-200/70 hover:border-sage-700 hover:bg-sage-50/50 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-sage-600 flex-shrink-0" />
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-400 block">
                          Direct Email
                        </span>
                        <span className="text-stone-800 font-medium group-hover:text-sage-700 transition-colors truncate block">
                          concierge@serenehavenspa.com
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-sage-700 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                  </a>
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-sage-700 text-spa-50 px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm hover:shadow-[0_10px_24px_-4px_rgba(61,84,61,0.45)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2 active:translate-y-0"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book An Appointment</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Compact Concierge Form + Google Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-xl p-6 sm:p-7 border border-sage-700 hover:border-sage-800 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(43,56,43,0.12)] transition-shadow duration-300"
            >
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-2 text-sage-700 text-xs uppercase tracking-widest font-semibold mb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Personal Concierge</span>
                    </div>
                    <h2 className="font-serif text-2xl text-stone-900 font-medium mb-4">
                      Send Us a Message
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Aarav Mehta"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-sage-700 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-700/30 focus:border-sage-800 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="aarav@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-sage-700 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-700/30 focus:border-sage-800 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="+91 98204 71630"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-sage-700 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-700/30 focus:border-sage-800 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                            Inquiry Topic
                          </label>
                          <select
                            value={form.subject}
                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-sage-700 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-700/30 focus:border-sage-800 font-medium transition-all"
                          >
                            <option value="Private Suite & Ritual Inquiry">Private Suite & Ritual Inquiry</option>
                            <option value="Couples & Group Retreats">Couples & Group Retreats</option>
                            <option value="Gift Cards & Memberships">Gift Cards & Memberships</option>
                            <option value="Accessibility & Special Requests">Accessibility & Special Requests</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                          Message *
                        </label>
                        <textarea
                          rows={2}
                          required
                          placeholder="Preferred dates, treatments, or questions..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-sage-700 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-700/30 focus:border-sage-800 resize-none transition-all"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-sage-700 hover:bg-sage-800 text-white px-7 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-[0_12px_26px_-4px_rgba(61,84,61,0.45)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-600/40 hover:ring-offset-2 active:translate-y-0"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message to Concierge</span>
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact-sent"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                      className="w-14 h-14 bg-sage-100 text-sage-700 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    <h3 className="font-serif text-2xl text-stone-900 font-medium mb-2">
                      Message Received
                    </h3>
                    <p className="text-stone-600 text-sm max-w-md mx-auto mb-6">
                      Thank you, <strong className="text-stone-900">{form.name}</strong>. Our concierge will reply to{' '}
                      <strong className="text-stone-900">{form.email}</strong> shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false);
                        setForm({ name: '', email: '', phone: '', subject: 'Private Suite & Ritual Inquiry', message: '' });
                      }}
                      className="bg-stone-900 text-spa-50 px-7 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold hover:bg-sage-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2 active:translate-y-0"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Sanctuary Hours Card aligned to bottom of Visit & Connect */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="flex-1 flex flex-col justify-start bg-white rounded-xl p-5 sm:p-6 border border-sage-700 hover:border-sage-800 shadow-sm hover:shadow-[0_18px_40px_-12px_rgba(43,56,43,0.14)] transition-shadow duration-300"
            >
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sage-50 text-sage-700 flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h2 className="font-serif text-2xl text-stone-900 font-medium">Sanctuary Hours</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage-700 bg-sage-50 px-3 py-1 rounded-lg border border-sage-200/70">
                  <span className="w-2 h-2 rounded-full bg-sage-600 animate-pulse" />
                  Open Daily
                </span>
              </div>

              <ul className="space-y-1.5 text-sm text-stone-600">
                <li className="flex justify-between py-1.5 border-b border-stone-100">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-stone-900">8:00 AM – 9:00 PM</span>
                </li>
                <li className="flex justify-between py-1.5 border-b border-stone-100">
                  <span>Saturday – Sunday</span>
                  <span className="font-semibold text-stone-900">8:30 AM – 9:30 PM</span>
                </li>
                <li className="flex justify-between pt-1.5 text-sage-700 font-medium">
                  <span>Thermal Pools</span>
                  <span>Until 10:00 PM</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
