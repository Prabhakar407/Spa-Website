import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, CheckCircle2, Sparkles } from 'lucide-react';
import { treatments, packages } from '../data/spaData';

const timeSlots = [
  '09:00 AM', '10:30 AM', '12:00 PM', 
  '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
];

export default function BookingModal({ isOpen, onClose, preselectedItem }) {
  const [formData, setFormData] = useState({
    treatment: preselectedItem?.name || treatments[0].name,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '10:30 AM',
    guests: '1 Guest',
    fullName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Update selected item if changed externally
  React.useEffect(() => {
    if (preselectedItem?.name) {
      setFormData(prev => ({ ...prev, treatment: preselectedItem.name }));
    }
  }, [preselectedItem]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 z-10 border border-stone-200 overflow-hidden my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-sage-700 text-xs uppercase tracking-widest font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sanctuary Reservation</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 mb-2">
              Reserve Your Ritual
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm mb-6">
              Select your treatment, date, and time.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Treatment selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Select Experience or Package
                </label>
                <select
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500 font-medium"
                >
                  <optgroup label="Single Rituals">
                    {treatments.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name} ({t.duration} – {t.price})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Signature Packages">
                    {packages.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.duration} – {p.price})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Date & Guest Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500 font-medium"
                  >
                    <option value="1 Guest">1 Guest (Single suite)</option>
                    <option value="2 Guests">2 Guests (Couples suite)</option>
                    <option value="3 Guests">3 Guests (Private party)</option>
                    <option value="4+ Guests">4+ Guests (Group retreat)</option>
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Available Time Slot
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setFormData({ ...formData, time: slot })}
                      className={`py-2 px-1 text-xs rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                        formData.time === slot
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98204 71630"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="maya@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-spa-50/50 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-500"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-lg bg-sage-700 hover:bg-sage-800 text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-[0_12px_26px_-4px_rgba(61,84,61,0.45)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-600/40 hover:ring-offset-2 active:translate-y-0"
                >
                  Confirm Reservation Request
                </button>
                <p className="text-[11px] text-stone-500 text-center mt-2">
                  Complimentary 24h cancellation. No upfront payment required.
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-sage-100 text-sage-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 mb-2">
              Ritual Confirmed
            </h3>
            <p className="text-stone-600 text-sm max-w-md mx-auto mb-6">
              Thank you, <strong className="text-stone-800">{formData.fullName}</strong>. We have reserved your appointment for{' '}
              <strong className="text-stone-800">{formData.treatment}</strong> on{' '}
              <strong className="text-stone-800">{formData.date}</strong> at{' '}
              <strong className="text-stone-800">{formData.time}</strong>.
            </p>
            <div className="bg-spa-50 rounded-2xl p-4 text-xs text-stone-600 text-left max-w-sm mx-auto space-y-1 mb-8 border border-stone-200">
              <div><strong>Confirmation Code:</strong> SH-89241</div>
              <div><strong>Guests:</strong> {formData.guests}</div>
              <div><strong>Concierge Note:</strong> Complimentary herbal tea ceremony begins 20 mins prior to service.</div>
            </div>
            <button
              onClick={handleReset}
              className="bg-stone-900 text-spa-50 px-8 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold hover:bg-sage-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2 active:translate-y-0"
            >
              Return To Sanctuary
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
