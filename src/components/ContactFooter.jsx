import React from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, Instagram, Facebook, Compass } from 'lucide-react';

export default function ContactFooter({ onOpenBooking }) {
  return (
    <footer id="contact" className="bg-stone-950 text-stone-300 pt-20 pb-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Upper Newsletter Card */}
        <div className="bg-gradient-to-r from-stone-900 to-stone-850 rounded-3xl p-8 sm:p-10 border border-stone-800 mb-14 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-spa-400 font-semibold block mb-1.5">
              Stay Connected
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
              Exclusive Deals & Seasonal Offers
            </h3>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="px-5 py-3 rounded-lg bg-stone-950/80 border border-stone-700 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-sage-500 w-full sm:w-72"
            />
            <button
              type="submit"
              className="bg-sage-600 hover:bg-sage-500 text-white px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(97,133,97,0.5)] hover:ring-2 hover:ring-sage-400/50 hover:ring-offset-2 hover:ring-offset-stone-900 active:translate-y-0 flex-shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* 4 Column Info Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-10 mb-16">
          
          {/* Col 1: Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-sage-400" />
              <span className="font-serif text-xl tracking-wide text-white font-medium">
                SERENE HAVEN
              </span>
            </div>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed mb-6">
              Luxury hydrotherapy, organic skin rituals, and restorative calm.
            </p>
            <div className="flex items-center gap-3 text-stone-400">
              <a href="#" className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:text-white hover:border-sage-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:text-white hover:border-sage-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:text-white hover:border-sage-500 transition-colors">
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Hours */}
          <div>
            <h4 className="font-serif text-white font-medium text-base mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-sage-400" />
              Sanctuary Hours
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <li className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="text-stone-200">8:00 AM – 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday – Sunday</span>
                <span className="text-stone-200">8:30 AM – 9:30 PM</span>
              </li>
              <li className="flex justify-between text-sage-400 pt-2 border-t border-stone-800/80">
                <span>Thermal Pools</span>
                <span>Open till 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Location & Concierge */}
          <div>
            <h4 className="font-serif text-white font-medium text-base mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sage-400" />
              Location & Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-stone-400">
              <p>
                42 Pali Hill, Bandra West<br />
                Mumbai, Maharashtra 400050
              </p>
              <div className="flex items-center gap-2 text-stone-300">
                <Phone className="w-3.5 h-3.5 text-sage-400" />
                <a href="tel:+919820471630" className="hover:text-white transition-colors">+91 98204 71630</a>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Mail className="w-3.5 h-3.5 text-sage-400" />
                <a href="mailto:concierge@serenehavenspa.com" className="hover:text-white transition-colors">concierge@serenehavenspa.com</a>
              </div>
            </div>
          </div>

          {/* Col 4: Quick Links & Booking */}
          <div>
            <h4 className="font-serif text-white font-medium text-base mb-4">
              Private Reservation
            </h4>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-4">
              Book 48 hours ahead for private suites.
            </p>
            <button
              onClick={() => onOpenBooking()}
              className="w-full bg-sage-700 hover:bg-sage-600 text-white py-3 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-[0_10px_24px_-4px_rgba(97,133,97,0.5)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-400/50 hover:ring-offset-2 hover:ring-offset-stone-950 active:translate-y-0"
            >
              Book An Appointment
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Serene Haven Spa & Wellness Sanctuary. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms of Sanctuary</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Accessibility</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
