import React, { useState } from 'react';
import { MessageCircle, Send, Calendar, Users, CheckCircle2, PhoneCall } from 'lucide-react';
import {
  VILLA_INFO,
  VILLA_SINGLE_UNIT,
  calculateAgodaLivePrice,
  addDaysToDateString,
} from '../data/villaData';

interface WhatsAppProps {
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

export const WhatsAppBookingSection: React.FC<WhatsAppProps> = ({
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
  const maxGuests = VILLA_SINGLE_UNIT.maxGuests;

  const [guestName, setGuestName] = useState('');
  const [children, setChildren] = useState(0);
  const [specialNotes, setSpecialNotes] = useState('');

  // Derive adults & clamped children cleanly from shared guests count
  const safeChildren = Math.min(children, Math.max(0, guests - 1));
  const adults = Math.max(1, guests - safeChildren);

  const handleAdultsChange = (newAdults: number) => {
    const nextChildren = Math.min(safeChildren, Math.max(0, maxGuests - newAdults));
    setChildren(nextChildren);
    onGuestsChange(Math.min(maxGuests, newAdults + nextChildren));
  };

  const handleChildrenChange = (newChildren: number) => {
    setChildren(newChildren);
    onGuestsChange(Math.min(maxGuests, adults + newChildren));
  };

  const maxAllowedChildren = Math.min(4, Math.max(0, maxGuests - adults));

  // Calculate nights and live price
  const livePrice = calculateAgodaLivePrice(checkIn, checkOut);

  // Generate formatted WhatsApp message in active language
  const generateMessage = () => {
    const totalPriceStr =
      currency === 'IDR'
        ? `Rp ${livePrice.totalStayIdr.toLocaleString('id-ID')}`
        : `$${livePrice.totalStayUsd}`;
    const totalGuestsCount = adults + safeChildren;

    if (lang === 'EN') {
      const nameLine = guestName.trim() ? `\n- Name: ${guestName.trim()}` : '';
      const notesText = specialNotes.trim() ? `\n- Special Request: ${specialNotes.trim()}` : '';
      return `Hello, I would like to inquire about Parco d'Etna Villa for dates ${checkIn} to ${checkOut} (${livePrice.nights} ${livePrice.nights > 1 ? 'nights' : 'night'}), ${totalGuestsCount} guests (${adults} ${adults > 1 ? 'adults' : 'adult'}${safeChildren > 0 ? `, ${safeChildren} ${safeChildren > 1 ? 'children' : 'child'}` : ''}).` +
        nameLine +
        `\n- Estimated Total: ${totalPriceStr}` +
        notesText +
        `\n\nCould you please confirm availability? Thank you!`;
    }

    const nameLine = guestName.trim() ? `\n- Nama: ${guestName.trim()}` : '';
    const notesText = specialNotes.trim() ? `\n- Catatan / Request Khusus: ${specialNotes.trim()}` : '';
    return `Halo, saya mau tanya villa Parco d'Etna untuk tanggal ${checkIn} s/d ${checkOut} (${livePrice.nights} malam), jumlah tamu ${totalGuestsCount} orang (${adults} dewasa${safeChildren > 0 ? `, ${safeChildren} anak` : ''}).` +
      nameLine +
      `\n- Estimasi Total: ${totalPriceStr}` +
      notesText +
      `\n\nMohon info ketersediaan dan detail bookingnya. Terima kasih!`;
  };

  const messageText = generateMessage();
  const waUrl = `https://wa.me/${VILLA_INFO.phoneRaw}?text=${encodeURIComponent(messageText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="reservation" className="py-20 bg-stone-100/60 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-emerald-800 font-semibold">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'ID' ? 'Reservasi Langsung WhatsApp' : 'Direct WhatsApp Reservation'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-normal text-stone-950">
            {lang === 'ID' ? "Tanya & Booking Cepat Parco d'Etna Villa" : "Quick Inquiry & Booking — Parco d'Etna Villa"}
          </h2>
          <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
            {lang === 'ID'
              ? `Booking langsung lebih mudah untuk rombongan dan request khusus. Kirim detail menginap Anda ke WhatsApp resmi ${VILLA_INFO.phoneDisplay}.`
              : `Direct booking is easier for groups and special requests. Send your stay details directly to our official WhatsApp at ${VILLA_INFO.phoneDisplay}.`}
          </p>
        </div>

        {/* Two-Column Form & Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form (Tanpa Permintaan Tambahan) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Unit Info Box (Single Option) */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A68352] font-bold block">
                    {lang === 'ID' ? 'Pilihan Unit Villa' : 'Selected Villa Unit'}
                  </span>
                  <div className="text-xs font-semibold text-stone-900 mt-0.5">
                    {VILLA_SINGLE_UNIT.name}
                  </div>
                  <div className="text-[11px] text-stone-500">
                    {lang === 'ID'
                      ? 'Satu Villa Utuh · 3 Kamar Tidur · Kolam Renang Privat (Max 8 Tamu)'
                      : 'Entire Villa · 3 Bedrooms · Private Pool (Max 8 Guests)'}
                  </div>
                </div>
                <span className="self-start sm:self-auto text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 shrink-0">
                  {lang === 'ID' ? '100% Privat' : '100% Private'}
                </span>
              </div>

              {/* Guest Name */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                  {lang === 'ID' ? 'Nama Lengkap Pemesan' : 'Guest Full Name'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'ID' ? 'Contoh: Rina Rahmawati' : 'Example: John Doe'}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C2A374] focus:border-transparent"
                />
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                    {lang === 'ID' ? 'Tanggal Check-in' : 'Check-in Date'}
                  </label>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 bg-white">
                    <Calendar className="w-4 h-4 text-stone-500 shrink-0" />
                    <input
                      type="date"
                      value={checkIn}
                      min={todayStr}
                      onChange={(e) => onCheckInChange(e.target.value)}
                      className="w-full text-sm text-stone-900 focus:outline-none bg-transparent min-w-0"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                    {lang === 'ID'
                      ? `Tanggal Check-out (${livePrice.nights} Malam)`
                      : `Check-out Date (${livePrice.nights} ${livePrice.nights > 1 ? 'Nights' : 'Night'})`}
                  </label>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 bg-white">
                    <Calendar className="w-4 h-4 text-stone-500 shrink-0" />
                    <input
                      type="date"
                      min={addDaysToDateString(checkIn, 1)}
                      value={checkOut}
                      onChange={(e) => onCheckOutChange(e.target.value)}
                      className="w-full text-sm text-stone-900 focus:outline-none bg-transparent min-w-0"
                    />
                  </div>
                </div>
              </div>

              {/* Guests Count */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                      {lang === 'ID' ? 'Dewasa (Adults)' : 'Adults'}
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 bg-white">
                      <Users className="w-4 h-4 text-stone-500 shrink-0" />
                      <select
                        value={adults}
                        onChange={(e) => handleAdultsChange(Number(e.target.value))}
                        className="w-full text-sm text-stone-900 focus:outline-none bg-transparent"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {lang === 'ID' ? `${num} Orang` : `${num} ${num > 1 ? 'Adults' : 'Adult'}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                      {lang === 'ID' ? 'Anak-anak (Children)' : 'Children'}
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 bg-white">
                      <Users className="w-4 h-4 text-stone-500 shrink-0" />
                      <select
                        value={safeChildren}
                        onChange={(e) => handleChildrenChange(Number(e.target.value))}
                        className="w-full text-sm text-stone-900 focus:outline-none bg-transparent"
                      >
                        {Array.from({ length: maxAllowedChildren + 1 }, (_, i) => i).map((num) => (
                          <option key={num} value={num}>
                            {lang === 'ID' ? `${num} Anak` : `${num} ${num === 1 ? 'Child' : 'Children'}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-stone-500">
                  {lang === 'ID'
                    ? `Total tamu: ${adults + safeChildren} dari kapasitas maksimal ${maxGuests} tamu.`
                    : `Total guests: ${adults + safeChildren} of maximum ${maxGuests} guests capacity.`}
                </p>
              </div>

              {/* Special Notes / Catatan Tambahan (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-1.5">
                  {lang === 'ID' ? 'Catatan Tambahan (Opsional)' : 'Additional Notes (Optional)'}
                </label>
                <textarea
                  rows={2}
                  placeholder={lang === 'ID' ? 'Misal: Perkiraan waktu tiba pukul 15:00 WIB...' : 'E.g., Estimated arrival at 3:00 PM...'}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C2A374] focus:border-transparent resize-none"
                />
              </div>

              {/* Submit CTA Button */}
              <div className="space-y-2">
                <button
                  type="submit"
                  className="w-full py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span className="truncate">
                    {lang === 'ID' ? 'Tanya & Booking via WhatsApp' : 'Ask & Book via WhatsApp'}
                  </span>
                  <Send className="w-4 h-4 ml-1 shrink-0" />
                </button>
                <p className="text-[11px] text-stone-500 text-center">
                  {lang === 'ID'
                    ? 'Booking langsung lebih mudah untuk rombongan dan request khusus.'
                    : 'Direct booking is easier for groups and special requests.'}
                </p>
              </div>

            </form>
          </div>

          {/* Right Column: Live WhatsApp Message Preview & Quick Contact */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Message Preview Box */}
            <div className="bg-emerald-950 text-white rounded-2xl border border-emerald-800/80 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    {lang === 'ID' ? 'Pratinjau Format Pesan WhatsApp' : 'WhatsApp Message Preview'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400">
                  {VILLA_INFO.phoneDisplay}
                </span>
              </div>

              {/* WhatsApp Chat Bubble */}
              <div className="bg-emerald-900/60 rounded-xl p-4 border border-emerald-800/60 font-sans text-xs text-emerald-100 whitespace-pre-wrap leading-relaxed shadow-inner">
                {messageText}
              </div>

              <div className="pt-2 text-[11px] text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'ID'
                    ? 'Format pesan di atas akan langsung terbuka di WhatsApp Anda.'
                    : 'The message above will open directly in your WhatsApp app.'}
                </span>
              </div>
            </div>

            {/* Quick Call / Chat Card */}
            <div className="bg-white rounded-2xl border border-stone-200/90 p-6 shadow-sm space-y-4">
              <span className="text-[11px] uppercase tracking-wider text-[#A68352] font-semibold block">
                {lang === 'ID' ? 'Pertanyaan Cepat Tanpa Form' : 'Quick Inquiry Without Form'}
              </span>
              
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                {lang === 'ID'
                  ? 'Ingin langsung bertanya tentang promosi khusus bulan ini atau reservasi menit-terakhir (last-minute booking)? Tim kami siap membalas pesan Anda.'
                  : 'Want to ask about this month’s special promos or last-minute availability? Our team is ready to assist you promptly.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={`https://wa.me/${VILLA_INFO.phoneRaw}?text=${encodeURIComponent(
                    lang === 'ID'
                      ? "Halo, saya mau tanya villa Parco d'Etna untuk tanggal ... jumlah tamu ... orang."
                      : "Hello, I would like to inquire about Parco d'Etna Villa for dates ... guests ..."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>{lang === 'ID' ? 'Chat WhatsApp' : 'Chat WhatsApp'}</span>
                </a>

                <a
                  href={`tel:${VILLA_INFO.phoneRaw}`}
                  className="py-3 px-4 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-xs font-semibold tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-stone-700" />
                  <span>{lang === 'ID' ? 'Telepon' : 'Call'}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
