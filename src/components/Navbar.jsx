import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sparkles, Menu, X, Phone, Calendar } from 'lucide-react';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Treatments', to: '/treatments' },
    { name: 'Ritual Packages', to: '/packages' },
    { name: 'Guest Stories', to: '/guest-stories' },
    { name: 'Contact & Hours', to: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav shadow-sm border-b border-stone-200/60 py-3.5'
          : 'glass-nav py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-sage-500/10 flex items-center justify-center text-sage-700 group-hover:bg-sage-500/20 transition-colors">
            <Sparkles className="w-5 h-5 text-sage-600" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl tracking-wide text-stone-900 font-medium">
              SERENE HAVEN
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-spa-600 font-medium -mt-1">
              Luxury Spa & Wellness
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors tracking-wide underline-offset-8 decoration-sage-600 ${
                  isActive
                    ? 'text-sage-600 underline font-semibold'
                    : 'text-stone-600 hover:text-sage-600 hover:underline'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden md:flex flex-col items-start justify-center">
          <a
            href="tel:+919820471630"
            className="flex items-center gap-1.5 text-[11px] text-stone-900 hover:text-sage-700 transition-colors font-semibold mb-1 tracking-wide pl-1"
          >
            <Phone className="w-3 h-3 text-sage-700" />
            <span>+91 98204 71630</span>
          </a>
          <button
            onClick={() => onOpenBooking()}
            className="flex items-center gap-2 bg-stone-900 text-spa-50 px-5 py-2 rounded-lg text-xs uppercase tracking-widest font-semibold hover:bg-sage-700 transition-all duration-300 ease-out shadow-sm hover:shadow-[0_10px_24px_-4px_rgba(61,84,61,0.45)] hover:-translate-y-0.5 hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-2 active:translate-y-0 whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="whitespace-nowrap">Book A Ritual</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => onOpenBooking()}
            className="sm:inline-flex hidden bg-stone-900 text-spa-50 px-3.5 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold hover:bg-sage-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-1 whitespace-nowrap"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-800 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-spa-50/98 backdrop-blur-md border-b border-stone-200 px-6 py-6 transition-all duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base font-serif transition-colors py-1 ${
                    isActive ? 'text-sage-600 font-semibold' : 'text-stone-800 hover:text-sage-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-stone-200 flex flex-col items-start gap-1.5">
              <a
                href="tel:+919820471630"
                className="flex items-center gap-1.5 text-[11px] text-stone-900 hover:text-sage-700 transition-colors font-semibold py-1 pl-1"
              >
                <Phone className="w-3 h-3 text-sage-700" />
                <span>Call Concierge: +91 98204 71630</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-stone-900 text-spa-50 py-3 rounded-lg text-xs uppercase tracking-widest font-semibold text-center hover:bg-sage-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-sage-600/35 hover:ring-offset-1 whitespace-nowrap"
              >
                Reserve Your Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
