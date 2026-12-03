import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ContactFooter from './components/ContactFooter';
import BookingModal from './components/BookingModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import TreatmentsPage from './pages/TreatmentsPage';
import PackagesPage from './pages/PackagesPage';
import GuestStoriesPage from './pages/GuestStoriesPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const location = useLocation();

  const handleOpenBooking = (item = null) => {
    setSelectedItem(item);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-spa-50 text-stone-800 font-sans flex flex-col selection:bg-sage-200 selection:text-sage-900">
      <ScrollToTop />

      {/* Top sticky/fixed navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onOpenBooking={() => handleOpenBooking()} />} />
            <Route path="/treatments" element={<TreatmentsPage onBookTreatment={(treatment) => handleOpenBooking(treatment)} />} />
            <Route path="/packages" element={<PackagesPage onSelectPackage={(pkg) => handleOpenBooking(pkg)} />} />
            <Route path="/guest-stories" element={<GuestStoriesPage onOpenBooking={() => handleOpenBooking()} />} />
            <Route path="/contact" element={<ContactPage onOpenBooking={() => handleOpenBooking()} />} />
            <Route path="*" element={<HomePage onOpenBooking={() => handleOpenBooking()} />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <ContactFooter onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Reservation Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={handleCloseBooking}
            preselectedItem={selectedItem}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
