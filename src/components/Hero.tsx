import React from 'react';
import { Calendar, Users, MapPin, Search, MessageCircle, ExternalLink, ShieldCheck, Sparkles, Mic2 } from 'lucide-react';
import {
  VILLA_INFO,
  AGODA_PHOTOS,
  calculateAgodaLivePrice,
  addDaysToDateString,
  buildAgodaUrl,
  buildWhatsAppInquiryMessage,
} from '../data/villaData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  lang: 'ID' | 'EN';
  currency: 'IDR' | 'USD';
  checkIn: string;
  checkOut: string;
  todayStr: string;
  guests: number;
  onCheckInChange: (val: string) => void;
  onCheckOutChange: (val: string) => void;
  onGuestsChange: (n: number) => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  currency,
  checkIn,
  checkOut,
  todayStr,
  guests,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
}) => {
  // Live price calculation for selected dates
  const livePrice = calculateAgodaLivePrice(checkIn, checkOut);

  const totalDisplay =
    currency === 'IDR'
      ? `Rp ${livePrice.totalStayIdr.toLocaleString('id-ID')}`
      : `$${livePrice.totalStayUsd}`;

  const waMessage = buildWhatsAppInquiryMessage(checkIn, checkOut, guests, lang);
  const waUrl = `https://wa.me/${VILLA_INFO.phoneRaw}?text=${encodeURIComponent(waMessage)}`;

  // Agoda deep link with valid query parameters
  const agodaDateUrl = buildAgodaUrl(checkIn, checkOut, guests);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-stone-950">
      {/* Background Photography with Official Agoda Photo (Preloaded & Eager) */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          priority
          src={AGODA_PHOTOS.exteriorHero}
          alt="Parco d'Etna Villa Kaliurang Private Pool - Foto Asli Agoda"
          fallbackTitle="Parco d'Etna Villa"
          className="w-full h-full object-cover object-center hero-slow-zoom"
          wrapperClassName="w-full h-full"
        />
        {/* Measured Scrim for contrast: subtle dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/45 to-stone-950/60" />
      </div>

      {/* Top Monogram / Brand Icon */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-8 sm:pt-12">
        <div className="inline-flex flex-col items-center justify-center mb-4">
          <div className="w-14 h-14 rounded-full border border-[#E8D7BE]/40 flex items-center justify-center backdrop-blur-xs bg-stone-900/20 text-[#E8D7BE] mb-3 shadow-lg">
            <span className="font-serif-luxury text-2xl italic tracking-wider">PE</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E8D7BE] font-medium">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Parco d'Etna Villa · Kaliurang, Yogyakarta</span>
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif-luxury font-normal text-white tracking-wide text-balance leading-tight max-w-4xl mx-auto drop-shadow-md">
          {lang === 'ID'
            ? 'Di Balik Pintu Biru: Kolam Pribadi, Karaoke, dan Sawah Hijau Kaliurang'
            : 'Behind the Blue Door: Private Pool, Karaoke & Green Rice Fields of Kaliurang'}
        </h1>

        <p className="mt-4 text-xs sm:text-base text-stone-200/90 max-w-2xl mx-auto font-light leading-relaxed">
          {lang === 'ID'
            ? 'Satu villa utuh untuk 6–8 tamu: 3 kamar dengan kamar mandi dalam, ruang keluarga, dapur, karaoke, dan private pool. Booking langsung via WhatsApp atau Agoda.'
            : 'One entire villa for 6–8 guests: 3 en-suite bedrooms, living room, kitchen, karaoke, and private pool. Book directly via WhatsApp or Agoda.'}
        </p>

        {/* Trust markers & Quick Chat WhatsApp button */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 text-xs text-stone-200">
          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-stone-900/65 backdrop-blur-xs border border-white/10 text-[11px] sm:text-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E8D7BE]" />
            Official Agoda Partner
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-stone-900/65 backdrop-blur-xs border border-white/10 text-[11px] sm:text-xs">
            <span className="text-[#E8D7BE] font-bold">
              ★ {lang === 'ID' ? VILLA_INFO.agodaScoreDisplayId : VILLA_INFO.agodaScore}
            </span>
            {lang === 'ID' ? 'Agoda Score (Spektakuler)' : 'Agoda Score (Spectacular)'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-stone-900/65 backdrop-blur-xs border border-white/10 text-[11px] sm:text-xs">
            <Mic2 className="w-3.5 h-3.5 text-[#E8D7BE]" />
            Karaoke &amp; Private Pool
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors shadow-sm text-[11px] sm:text-xs"
            title={`WhatsApp ${VILLA_INFO.phoneDisplay}`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Chat WhatsApp' : 'Chat on WhatsApp'}</span>
          </a>
        </div>
      </div>

      {/* Booking Search Bar overlay */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full mt-8 sm:mt-12 mb-4">
        <div className="bg-stone-900/85 backdrop-blur-md border border-white/15 rounded-xl p-4 sm:p-6 shadow-2xl text-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            
            {/* Field 1: Destination & Property */}
            <div className="space-y-1.5 lg:col-span-3">
              <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-medium">
                {lang === 'ID' ? 'Unit Villa Eksklusif' : 'Exclusive Villa'}
              </label>
              <div className="flex items-center gap-2 border-b border-stone-600 pb-2 text-stone-100">
                <MapPin className="w-4 h-4 text-[#E8D7BE] shrink-0" />
                <div className="truncate">
                  <div className="text-xs font-semibold truncate">Parco d'Etna Villa</div>
                  <div className="text-[10px] text-stone-400">
                    {lang === 'ID' ? 'Kaliurang, Sleman (6–8 Tamu)' : 'Kaliurang, Sleman (6–8 Guests)'}
                  </div>
                </div>
              </div>
            </div>

            {/* Field 2: Dates (Check In / Out) */}
            <div className="space-y-1.5 lg:col-span-3">
              <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-medium">
                {lang === 'ID' ? 'Tanggal Menginap' : 'Stay Dates'}
                <span className="ml-1 text-[#E8D7BE] font-mono">
                  ({livePrice.nights} {lang === 'ID' ? 'Malam' : livePrice.nights > 1 ? 'Nights' : 'Night'})
                </span>
              </label>
              <div className="flex items-center gap-2 border-b border-stone-600 pb-1.5 text-stone-100">
                <Calendar className="w-4 h-4 text-[#E8D7BE] shrink-0" />
                <div className="flex items-center gap-1 text-xs sm:text-sm w-full">
                  <input
                    type="date"
                    value={checkIn}
                    min={todayStr}
                    onChange={(e) => onCheckInChange(e.target.value)}
                    className="bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none w-1/2 p-0 cursor-pointer min-w-0 [color-scheme:dark]"
                  />
                  <span className="text-stone-500 shrink-0">-</span>
                  <input
                    type="date"
                    value={checkOut}
                    min={addDaysToDateString(checkIn, 1)}
                    onChange={(e) => onCheckOutChange(e.target.value)}
                    className="bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none w-1/2 p-0 cursor-pointer min-w-0 [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* Field 3: Guests Selection */}
            <div className="space-y-1.5 lg:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-medium">
                {lang === 'ID' ? 'Jumlah Tamu' : 'Number of Guests'}
              </label>
              <div className="flex items-center gap-2 border-b border-stone-600 pb-1.5 text-stone-100">
                <Users className="w-4 h-4 text-[#E8D7BE] shrink-0" />
                <select
                  value={guests}
                  onChange={(e) => onGuestsChange(Number(e.target.value))}
                  className="bg-transparent border-none text-white text-xs sm:text-sm focus:outline-none w-full cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="bg-stone-900 text-stone-200">
                      {lang === 'ID' ? `${n} Orang (Maks. 8)` : `${n} ${n > 1 ? 'Guests' : 'Guest'} (Max 8)`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Field 4: Action Buttons (WhatsApp Primary + Agoda) */}
            <div className="lg:col-span-4 space-y-1.5 pt-1 sm:pt-0 sm:col-span-2">
              <div className="flex flex-col sm:flex-row gap-2">
                {/* Primary WhatsApp Inquiry */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-3.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 text-center whitespace-nowrap"
                  title={lang === 'ID' ? 'Tanya ketersediaan & booking langsung lewat WhatsApp' : 'Inquire & book directly via WhatsApp'}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{lang === 'ID' ? 'Tanya & Booking via WhatsApp' : 'Ask & Book via WhatsApp'}</span>
                </a>

                {/* Direct Agoda Booking */}
                <a
                  href={agodaDateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3.5 rounded-md bg-[#E8D7BE] hover:bg-[#F5E6D0] text-stone-950 font-semibold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 text-center group whitespace-nowrap shrink-0"
                >
                  <Search className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ID' ? 'Pesan Agoda' : 'Book Agoda'}</span>
                  <ExternalLink className="w-3 h-3 text-stone-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </a>
              </div>
              <p className="text-[11px] text-stone-300/90 text-center sm:text-left">
                {lang === 'ID'
                  ? 'Booking langsung lebih mudah untuk rombongan dan request khusus.'
                  : 'Direct booking is easier for groups and special requests.'}
              </p>
            </div>

          </div>

          {/* Transparent Rate Summary Bar */}
          <div className="mt-4 pt-3 border-t border-stone-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-stone-300 gap-2">
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-emerald-400 font-medium bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {lang === 'ID' ? 'Estimasi Tarif' : 'Estimated Rate'}
              </span>
              <span className="font-semibold text-white">
                {currency === 'IDR'
                  ? `Rp ${livePrice.avgRatePerNightIdr.toLocaleString('id-ID')} / ${lang === 'ID' ? 'malam' : 'night'}`
                  : `$${livePrice.avgRatePerNightUsd} / ${lang === 'ID' ? 'malam' : 'night'}`}
              </span>
              <span className="text-stone-400 text-[11px] sm:text-xs">
                ({lang === 'ID' ? `Total ${livePrice.nights} malam` : `Total ${livePrice.nights} ${livePrice.nights > 1 ? 'nights' : 'night'}`}: {totalDisplay})
              </span>
              {livePrice.isWeekendStay && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950/70 text-[#E8D7BE] border border-[#E8D7BE]/30">
                  {lang === 'ID' ? 'Termasuk Tarif Weekend' : 'Includes Weekend Rate'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Rate Highlights Below Booking Box */}
        <div className="mt-3 text-center space-y-1 px-2">
          <p className="text-xs sm:text-sm font-medium text-[#E8D7BE] tracking-wide drop-shadow">
            {currency === 'IDR'
              ? 'Weekday Rp1.400.000/malam · Weekend Rp1.800.000/malam'
              : `Weekday $${VILLA_INFO.baseRateUsd}/night · Weekend $${VILLA_INFO.weekendRateUsd}/night`}
          </p>
          <p className="text-[11px] sm:text-xs text-stone-300/90 font-light">
            {lang === 'ID'
              ? 'Sekitar Rp175–225 ribu per orang untuk 8 tamu.'
              : 'Around Rp175k–225k (~$11–14) per person for 8 guests.'}
          </p>
        </div>
      </div>
    </section>
  );
};
