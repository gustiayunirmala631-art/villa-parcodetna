import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AgodaIntegrationBanner } from './components/AgodaIntegrationBanner';
import { AboutSection } from './components/AboutSection';
import { VillaSuites } from './components/VillaSuites';
import { PhotoGallery } from './components/PhotoGallery';
import { AmenitiesSection } from './components/AmenitiesSection';
import { GoogleMapsSection } from './components/GoogleMapsSection';
import { WhatsAppBookingSection } from './components/WhatsAppBookingSection';
import { GuestReviews } from './components/GuestReviews';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { getLocalDateOffset, getDefaultWeekdayDates, addDaysToDateString } from './data/villaData';

export default function App() {
  const [currency, setCurrency] = useState<'IDR' | 'USD'>('IDR');
  const [lang, setLang] = useState<'ID' | 'EN'>('ID');

  // Shared booking state synchronized across Hero, VillaSuites, and WhatsAppBookingSection
  // Default dates always fall on normal weekdays (outside Nataru peak season)
  const todayStr = getLocalDateOffset(0);
  const [defaultDates] = useState(() => getDefaultWeekdayDates());
  const [checkIn, setCheckIn] = useState(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut);
  const [guests, setGuests] = useState(6);

  const handleCheckInChange = (val: string) => {
    if (!val) return;
    const safeIn = val < todayStr ? todayStr : val;
    setCheckIn(safeIn);
    if (checkOut <= safeIn) {
      setCheckOut(addDaysToDateString(safeIn, 1));
    }
  };

  const handleCheckOutChange = (val: string) => {
    if (!val) return;
    const minOut = addDaysToDateString(checkIn, 1);
    setCheckOut(val < minOut ? minOut : val);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans selection:bg-[#C2A374] selection:text-white overflow-x-hidden w-full">
      {/* Strict 3-Zone Navigation */}
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
      />

      <main>
        {/* Cinematic Hero with Search Bar */}
        <Hero
          lang={lang}
          currency={currency}
          checkIn={checkIn}
          checkOut={checkOut}
          todayStr={todayStr}
          guests={guests}
          onCheckInChange={handleCheckInChange}
          onCheckOutChange={handleCheckOutChange}
          onGuestsChange={setGuests}
        />

        {/* Dedicated Agoda Direct Integration & Trust Banner */}
        <AgodaIntegrationBanner lang={lang} />

        {/* About Parco d'Etna Villa */}
        <AboutSection lang={lang} />

        {/* Villa Units & Suites Showcase */}
        <VillaSuites
          lang={lang}
          currency={currency}
          checkIn={checkIn}
          checkOut={checkOut}
          todayStr={todayStr}
          guests={guests}
          onCheckInChange={handleCheckInChange}
          onCheckOutChange={handleCheckOutChange}
        />

        {/* Visual Photo Gallery with Filters and Lightbox */}
        <PhotoGallery lang={lang} />

        {/* Bespoke Amenities */}
        <AmenitiesSection lang={lang} />

        {/* Google Maps Location & Nearby Landmarks */}
        <GoogleMapsSection lang={lang} />

        {/* Direct WhatsApp Reservation Generator */}
        <WhatsAppBookingSection
          lang={lang}
          currency={currency}
          checkIn={checkIn}
          checkOut={checkOut}
          todayStr={todayStr}
          guests={guests}
          onCheckInChange={handleCheckInChange}
          onCheckOutChange={handleCheckOutChange}
          onGuestsChange={setGuests}
        />

        {/* Verified Guest Reviews */}
        <GuestReviews lang={lang} />

        {/* Frequently Asked Questions */}
        <FaqSection lang={lang} />
      </main>

      {/* Quiet Luxury Footer */}
      <Footer lang={lang} />

      {/* Back to Top Button */}
      <BackToTop lang={lang} />

      {/* Floating WhatsApp Quick Concierge */}
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
