import React, { useState, useEffect } from 'react';
import { ExternalLink, MessageCircle, MapPin, Mail, Instagram, ShieldCheck, X } from 'lucide-react';
import { VILLA_INFO } from '../data/villaData';

interface FooterProps {
  lang: 'ID' | 'EN';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (!legalModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [legalModal]);

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif-luxury text-2xl tracking-[0.18em] font-normal uppercase text-white">
                Parco d'Etna Villa
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-md">
              {lang === 'ID'
                ? 'Villa privat mewah dengan kolam renang pribadi di kawasan asri Yogyakarta. Dikelola dengan keramahan istimewa untuk momen liburan keluarga, romantis, dan retret ketenangan.'
                : 'A bespoke private sanctuary featuring secluded swimming pools and tranquil surroundings in Yogyakarta, Indonesia.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={VILLA_INFO.agodaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-stone-900 border border-[#E8D7BE]/30 text-[#E8D7BE] hover:bg-stone-800 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Agoda Certified Partner</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>

              <a
                href={`https://wa.me/${VILLA_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-950/80 border border-emerald-700/40 text-emerald-300 hover:bg-emerald-900/80 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WA: {VILLA_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#E8D7BE] font-semibold">
              {lang === 'ID' ? 'Navigasi Cepat' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs font-light text-stone-400">
              <li><a href="#hero" className="hover:text-white transition-colors">{lang === 'ID' ? 'Beranda' : 'Home'}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{lang === 'ID' ? "Tentang Parco d'Etna Villa" : "About Parco d'Etna Villa"}</a></li>
              <li><a href="#villas" className="hover:text-white transition-colors">{lang === 'ID' ? 'Pilihan Villa & Suite' : 'The Private Villa'}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">{lang === 'ID' ? 'Galeri Foto Eksklusif' : 'Exclusive Photo Gallery'}</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">{lang === 'ID' ? 'Fasilitas & Layanan Butler' : 'Amenities & Butler'}</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">{lang === 'ID' ? 'Peta Google & Akses Wisata' : 'Google Maps & Nearby'}</a></li>
              <li><a href="#reservation" className="hover:text-white transition-colors">{lang === 'ID' ? 'Formulir Booking WhatsApp' : 'WhatsApp Booking Form'}</a></li>
            </ul>
          </div>

          {/* Contact & Agoda Direct */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#E8D7BE] font-semibold">
              {lang === 'ID' ? 'Hubungi Kami & Pemesanan' : 'Contact & Reservations'}
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#A68352] shrink-0 mt-0.5" />
                <span>{VILLA_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: <strong className="text-white font-mono">{VILLA_INFO.phoneDisplay}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <a href={`mailto:${VILLA_INFO.email}`} className="hover:text-white transition-colors">
                  {VILLA_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{VILLA_INFO.instagram}</span>
              </div>
            </div>

            <div className="pt-3 space-y-2">
              <a
                href={VILLA_INFO.agodaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-lg bg-[#E8D7BE] hover:bg-[#F3E5CE] text-stone-950 font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 text-center"
              >
                <span>{lang === 'ID' ? 'Halaman Pemesanan Agoda' : 'Official Agoda Page'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Quiet Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-3 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Parco d'Etna Villa · Kaliurang, Yogyakarta.{' '}
            {lang === 'ID' ? 'Seluruh hak cipta dilindungi undang-undang.' : 'All rights reserved.'}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-stone-300 transition-colors"
            >
              {lang === 'ID' ? 'Privasi Tamu' : 'Guest Privacy'}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-stone-300 transition-colors"
            >
              {lang === 'ID' ? 'Syarat & Ketentuan' : 'Terms & Conditions'}
            </button>
            <span>·</span>
            <a href={VILLA_INFO.agodaUrl} target="_blank" rel="noopener noreferrer" className="hover:text-stone-300 transition-colors">
              Agoda Partner Page
            </a>
          </div>
        </div>

      </div>

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-smooth"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-stone-900 border border-stone-700 rounded-2xl max-w-lg w-full p-6 text-stone-200 shadow-2xl space-y-4 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="text-lg font-serif-luxury text-white">
                {legalModal === 'privacy'
                  ? (lang === 'ID' ? 'Kebijakan Privasi Tamu' : 'Guest Privacy Policy')
                  : (lang === 'ID' ? 'Syarat & Ketentuan Menginap' : 'Stay Terms & Conditions')}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="text-xs sm:text-sm text-stone-300 space-y-2.5 leading-relaxed font-light">
                <p>
                  {lang === 'ID'
                    ? "Parco d'Etna Villa menghargai dan menjaga kerahasiaan data pribadi seluruh tamu. Data pemesanan yang dikirim melalui formulir WhatsApp hanya digunakan untuk konfirmasi ketersediaan dan persiapan masa inap Anda."
                    : "Parco d'Etna Villa respects and protects the privacy of every guest. Reservation details sent via WhatsApp are used solely for availability confirmation and preparing your stay."}
                </p>
                <p>
                  {lang === 'ID'
                    ? 'Seluruh area villa termasuk kolam renang bersifat 100% privat dan hanya diakses oleh rombongan Anda selama periode menginap.'
                    : 'The entire villa grounds including the swimming pool are 100% private and exclusively accessible to your party during your stay.'}
                </p>
              </div>
            ) : (
              <ul className="text-xs sm:text-sm text-stone-300 space-y-2 leading-relaxed font-light list-disc pl-5">
                <li>
                  {lang === 'ID'
                    ? `Waktu Check-in mulai pukul ${VILLA_INFO.checkInTime} dan Check-out maksimal pukul ${VILLA_INFO.checkOutTime}.`
                    : `Standard Check-in starts at ${VILLA_INFO.checkInTime} and Check-out is by ${VILLA_INFO.checkOutTime}.`}
                </li>
                <li>
                  {lang === 'ID'
                    ? 'Kapasitas maksimal villa adalah 8 orang tamu untuk menjaga kenyamanan bersama.'
                    : 'Maximum villa occupancy is 8 guests for everyone’s comfort.'}
                </li>
                <li>
                  {lang === 'ID'
                    ? 'Pemesanan resmi dapat dilakukan melalui tautan resmi Agoda atau konfirmasi langsung melalui WhatsApp admin.'
                    : 'Official reservations may be made through our verified Agoda listing or confirmed directly via official WhatsApp.'}
                </li>
                <li>
                  {lang === 'ID'
                    ? 'Mohon menjaga ketenangan lingkungan setelah pukul 22:00 WIB dan menjaga kebersihan fasilitas villa.'
                    : 'Please observe quiet neighborhood hours after 10:00 PM and care for the villa facilities.'}
                </li>
              </ul>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-lg bg-[#E8D7BE] hover:bg-[#F3E5CE] text-stone-950 font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                {lang === 'ID' ? 'Tutup' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
