import React, { useState } from 'react';
import { BedDouble, Bath, Users, Maximize, Waves, Check, ExternalLink, MessageCircle, Sparkles, Calendar, ShieldCheck, Zap } from 'lucide-react';
import {
  VILLA_SINGLE_UNIT,
  VILLA_INFO,
  calculateAgodaLivePrice,
  addDaysToDateString,
  buildAgodaUrl,
} from '../data/villaData';
import { ImageWithFallback } from './ImageWithFallback';

interface VillaSuitesProps {
  lang: 'ID' | 'EN';
  currency: 'IDR' | 'USD';
  checkIn: string;
  checkOut: string;
  todayStr: string;
  guests: number;
  onCheckInChange: (val: string) => void;
  onCheckOutChange: (val: string) => void;
}

export const VillaSuites: React.FC<VillaSuitesProps> = ({
  lang,
  currency,
  checkIn,
  checkOut,
  todayStr,
  guests,
  onCheckInChange,
  onCheckOutChange,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const livePrice = calculateAgodaLivePrice(checkIn, checkOut);
  const currentImg = VILLA_SINGLE_UNIT.images[activeImageIdx] || VILLA_SINGLE_UNIT.featuredImage;

  // Real-time deep link to Agoda with valid query params
  const agodaLiveUrl = buildAgodaUrl(checkIn, checkOut, guests);

  // WhatsApp inquiry prefilled with single unit, language-aware text, and live calculated stay price
  const totalDisplay =
    currency === 'IDR'
      ? `Rp ${livePrice.totalStayIdr.toLocaleString('id-ID')}`
      : `$${livePrice.totalStayUsd}`;

  const waInquiryText =
    lang === 'ID'
      ? `Halo Villa Parcodetna Yogyakarta,\nSaya ingin reservasi:\n*${VILLA_SINGLE_UNIT.name}*\n- Check-in: ${checkIn}\n- Check-out: ${checkOut} (${livePrice.nights} Malam)\n- Jumlah Tamu: ${guests} Orang\n- Estimasi Total: ${totalDisplay}\nMohon konfirmasi ketersediaan unit untuk tanggal tersebut. Terima kasih.`
      : `Hello Villa Parcodetna Yogyakarta,\nI would like to book:\n*${VILLA_SINGLE_UNIT.name}*\n- Check-in: ${checkIn}\n- Check-out: ${checkOut} (${livePrice.nights} ${livePrice.nights > 1 ? 'Nights' : 'Night'})\n- Guests: ${guests} ${guests > 1 ? 'Guests' : 'Guest'}\n- Estimated Total: ${totalDisplay}\nPlease confirm availability for these dates. Thank you.`;

  const waInquiryUrl = `https://wa.me/${VILLA_INFO.phoneRaw}?text=${encodeURIComponent(waInquiryText)}`;
  const featureList = lang === 'ID' ? VILLA_SINGLE_UNIT.features : (VILLA_SINGLE_UNIT.featuresEn ?? VILLA_SINGLE_UNIT.features);

  return (
    <section id="villas" className="py-20 bg-stone-100/70 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#A68352] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Unit Villa Eksklusif' : 'Exclusive Private Villa'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-normal text-stone-950">
            {lang === 'ID' ? 'Seluruh Bangunan Villa & Kolam Renang Privat' : 'Entire Private Pool Villa Sanctuary'}
          </h2>
          <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
            {lang === 'ID'
              ? 'Villa Parcodetna disewakan secara menyeluruh untuk menjamin 100% privasi Anda. Kolam renang pribadi, 3 kamar tidur queen, dapur lengkap, dan ruang santai hanya untuk rombongan Anda.'
              : 'Our entire estate is reserved exclusively for your party, featuring an unshared private pool, 3 spacious bedrooms, full kitchen, and serene garden.'}
          </p>
        </div>

        {/* Grand Single Villa Card */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Photo Showcase Column */}
            <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-16/10 bg-stone-900 shadow-inner">
                  <ImageWithFallback
                    src={currentImg}
                    alt={VILLA_SINGLE_UNIT.name}
                    fallbackTitle={VILLA_SINGLE_UNIT.name}
                    className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                    wrapperClassName="w-full h-full"
                  />
                  <div className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-xs text-[#E8D7BE] text-[11px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-[#E8D7BE]" />
                    <span>{lang === 'ID' ? VILLA_SINGLE_UNIT.poolSize : '100% Exclusive Private Pool'}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-stone-950/70 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded">
                    {lang === 'ID'
                      ? `Foto ${activeImageIdx + 1} dari ${VILLA_SINGLE_UNIT.images.length} (Resmi Agoda)`
                      : `Photo ${activeImageIdx + 1} of ${VILLA_SINGLE_UNIT.images.length} (Official Agoda)`}
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mt-3">
                  {VILLA_SINGLE_UNIT.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative rounded-lg overflow-hidden aspect-16/10 border-2 transition-all ${
                        activeImageIdx === idx
                          ? 'border-[#C2A374] scale-95 shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ImageWithFallback
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        wrapperClassName="w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 pt-6 mt-6 border-t border-stone-200/80 text-center">
                <div className="space-y-1 p-2 rounded-lg bg-stone-50/80 sm:bg-transparent">
                  <BedDouble className="w-4 h-4 mx-auto text-stone-600" />
                  <div className="text-[11px] text-stone-500 font-medium">{lang === 'ID' ? 'Kamar Tidur' : 'Bedrooms'}</div>
                  <div className="text-xs font-semibold text-stone-900">3 Queen Beds</div>
                </div>
                <div className="space-y-1 p-2 rounded-lg bg-stone-50/80 sm:bg-transparent">
                  <Bath className="w-4 h-4 mx-auto text-stone-600" />
                  <div className="text-[11px] text-stone-500 font-medium">{lang === 'ID' ? 'Kamar Mandi' : 'Bathrooms'}</div>
                  <div className="text-xs font-semibold text-stone-900">{lang === 'ID' ? '3 K. Mandi Air Hangat' : '3 Hot-Water Baths'}</div>
                </div>
                <div className="space-y-1 p-2 rounded-lg bg-stone-50/80 sm:bg-transparent">
                  <Users className="w-4 h-4 mx-auto text-stone-600" />
                  <div className="text-[11px] text-stone-500 font-medium">{lang === 'ID' ? 'Kapasitas' : 'Capacity'}</div>
                  <div className="text-xs font-semibold text-stone-900">{lang === 'ID' ? 'Hingga 8 Tamu' : 'Up to 8 Guests'}</div>
                </div>
                <div className="space-y-1 p-2 rounded-lg bg-stone-50/80 sm:bg-transparent">
                  <Maximize className="w-4 h-4 mx-auto text-stone-600" />
                  <div className="text-[11px] text-stone-500 font-medium">{lang === 'ID' ? 'Luas Properti' : 'Property Size'}</div>
                  <div className="text-xs font-semibold text-stone-900">{lang === 'ID' ? '260 m² (Seluruh Villa)' : '260 m² (Entire Villa)'}</div>
                </div>
              </div>
            </div>

            {/* Right Information & Real-time Agoda Sync Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-stone-50/50 border-t lg:border-t-0 lg:border-l border-stone-200/80">
              <div className="space-y-5">
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#A68352] font-bold">
                      Entire Villa
                    </span>
                    <span className="text-stone-300">·</span>
                    <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                      {lang === 'ID' ? '100% Privat' : '100% Private'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif-luxury font-normal text-stone-950">
                    {VILLA_SINGLE_UNIT.name}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    {lang === 'ID'
                      ? VILLA_SINGLE_UNIT.tagline
                      : 'Exclusive Entire Private Villa with Swimming Pool & 3 Bedrooms'}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                  {lang === 'ID'
                    ? VILLA_SINGLE_UNIT.description
                    : 'The entire private villa is reserved exclusively for your group (no other guests). Equipped with 3 queen bedrooms, crystal-clear private pool, spacious air-conditioned living room with smart TV, full kitchen, scenic balcony, and large private garage.'}
                </p>

                {/* Features List */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                    {lang === 'ID' ? 'Fasilitas Unggulan Villa:' : 'Key Villa Features:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-700">
                    {featureList.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TRANSPARENT RATE CALCULATOR WIDGET */}
                <div className="mt-4 p-4 rounded-xl bg-white border border-[#E8D7BE] shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-100">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                      <Zap className="w-4 h-4 text-emerald-600" />
                      <span>{lang === 'ID' ? 'Kalkulator Tarif Menginap' : 'Stay Rate Calculator'}</span>
                    </div>
                    <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      {currency === 'IDR'
                        ? 'Weekday 1,4jt · Weekend 1,8jt'
                        : `Weekday $${VILLA_INFO.baseRateUsd} · Weekend $${VILLA_INFO.weekendRateUsd}`}
                    </span>
                  </div>

                  {/* Interactive Date Picker for live price calculation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] uppercase text-stone-500 block mb-0.5">Check-In</label>
                      <div className="flex items-center gap-1 p-1.5 rounded border border-stone-200 bg-stone-50">
                        <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <input
                          type="date"
                          value={checkIn}
                          min={todayStr}
                          onChange={(e) => onCheckInChange(e.target.value)}
                          className="bg-transparent text-xs text-stone-800 w-full focus:outline-none min-w-0"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-stone-500 block mb-0.5">
                        Check-Out ({livePrice.nights} {lang === 'ID' ? 'Malam' : livePrice.nights > 1 ? 'Nights' : 'Night'})
                      </label>
                      <div className="flex items-center gap-1 p-1.5 rounded border border-stone-200 bg-stone-50">
                        <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <input
                          type="date"
                          min={addDaysToDateString(checkIn, 1)}
                          value={checkOut}
                          onChange={(e) => onCheckOutChange(e.target.value)}
                          className="bg-transparent text-xs text-stone-800 w-full focus:outline-none min-w-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pricing Output */}
                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-stone-500 block">
                        {lang === 'ID' ? 'Rata-rata per malam:' : 'Average per night:'}
                      </span>
                      <div className="text-xl font-bold font-serif-luxury text-stone-950">
                        {currency === 'IDR'
                          ? `Rp ${livePrice.avgRatePerNightIdr.toLocaleString('id-ID')}`
                          : `$${livePrice.avgRatePerNightUsd}`}
                        <span className="text-xs font-normal text-stone-500 font-sans ml-1">
                          / {lang === 'ID' ? 'malam' : 'night'}
                        </span>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-[10px] text-stone-500 block">
                        Total ({livePrice.nights} {lang === 'ID' ? 'malam' : livePrice.nights > 1 ? 'nights' : 'night'}):
                      </span>
                      <div className="text-base font-bold text-emerald-700 font-mono">
                        {currency === 'IDR'
                          ? `Rp ${livePrice.totalStayIdr.toLocaleString('id-ID')}`
                          : `$${livePrice.totalStayUsd}`}
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-stone-400 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      {livePrice.isWeekendStay
                        ? (lang === 'ID' ? '*Mencakup malam weekend (Jumat/Sabtu)' : '*Includes weekend nights (Fri/Sat)')
                        : (lang === 'ID' ? '*Tarif hari biasa (Minggu–Kamis)' : '*Standard weekday rate (Sun–Thu)')}
                    </span>
                    <span className="text-emerald-700 font-medium">{lang === 'ID' ? 'Garansi Harga Terbaik' : 'Best Price Guarantee'}</span>
                  </div>
                </div>

              </div>

              {/* CTAs */}
              <div className="mt-6 pt-4 border-t border-stone-200/80 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Agoda Direct Button with dynamic stay dates */}
                  <a
                    href={agodaLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-lg bg-[#E8D7BE] hover:bg-[#F3E5CE] text-stone-950 font-bold text-xs tracking-wider uppercase transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5 text-center"
                  >
                    <span>{lang === 'ID' ? 'Pesan di Agoda Sekarang' : 'Book on Agoda Now'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {/* WhatsApp Direct Button */}
                  <a
                    href={waInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-medium text-xs tracking-wider uppercase transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5 text-center"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{lang === 'ID' ? 'Reservasi via WhatsApp' : 'Book via WhatsApp'}</span>
                  </a>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    {lang === 'ID'
                      ? 'Konfirmasi instan dan aman melalui kemitraan resmi Agoda'
                      : 'Instant and secure confirmation via official Agoda partnership'}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
