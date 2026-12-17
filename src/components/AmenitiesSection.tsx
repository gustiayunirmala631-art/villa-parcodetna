import React from 'react';
import {
  Waves,
  CalendarCheck,
  Utensils,
  Wifi,
  UserCheck,
  Flame,
  Compass,
  Car,
  Sparkles,
  BedDouble,
  Tv,
  Mic2,
  Mountain,
  MessageCircle,
  Check,
} from 'lucide-react';
import { VILLA_AMENITIES, AGODA_PHOTOS, VILLA_INFO } from '../data/villaData';
import { ImageWithFallback } from './ImageWithFallback';

interface AmenitiesProps {
  lang: 'ID' | 'EN';
}

export const AmenitiesSection: React.FC<AmenitiesProps> = ({ lang }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mic2':
        return <Mic2 className="w-6 h-6 text-[#A68352]" />;
      case 'Waves':
        return <Waves className="w-6 h-6 text-[#A68352]" />;
      case 'Mountain':
        return <Mountain className="w-6 h-6 text-[#A68352]" />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-6 h-6 text-[#A68352]" />;
      case 'BedDouble':
        return <BedDouble className="w-6 h-6 text-[#A68352]" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-[#A68352]" />;
      case 'Wifi':
        return <Wifi className="w-6 h-6 text-[#A68352]" />;
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-[#A68352]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#A68352]" />;
      case 'Tv':
        return <Tv className="w-6 h-6 text-[#A68352]" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#A68352]" />;
      case 'Car':
        return <Car className="w-6 h-6 text-[#A68352]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#A68352]" />;
    }
  };

  const waKaraokeUrl = `https://wa.me/${VILLA_INFO.phoneRaw}?text=${encodeURIComponent(
    lang === 'ID'
      ? "Halo, saya mau tanya villa Parco d'Etna (fasilitas karaoke & private pool) untuk tanggal ... jumlah tamu ... orang."
      : "Hello, I would like to inquire about Parco d'Etna Villa (karaoke & private pool) for dates ... guests ..."
  )}`;

  return (
    <section id="amenities" className="py-20 bg-stone-100/50 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#A68352] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'ID' ? 'Kenyamanan Istimewa' : 'Villa Amenities'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-normal text-stone-950">
            {lang === 'ID' ? "Fasilitas Lengkap Parco d'Etna Villa" : "Complete Amenities at Parco d'Etna Villa"}
          </h2>
          <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
            {lang === 'ID'
              ? 'Mulai dari karaoke keluarga, private pool eksklusif, balkon view sawah hijau Kaliurang, hingga 3 kamar tidur dengan kamar mandi dalam dan dapur lengkap.'
              : 'From family karaoke, exclusive private pool, and green rice field balcony views to 3 en-suite AC bedrooms and a fully equipped kitchen.'}
          </p>
        </div>

        {/* Bento Grid of Amenities (Karaoke, Private Pool, Balkon View Sawah first) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VILLA_AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              className={`p-6 rounded-xl border transition-all ${
                amenity.highlight
                  ? 'bg-white border-[#E8D7BE] shadow-sm hover:shadow-md'
                  : 'bg-white/70 border-stone-200/90 hover:bg-white hover:shadow-sm'
              }`}
            >
              <div className="w-12 h-12 rounded-lg bg-stone-100 flex items-center justify-center mb-4 border border-stone-200/60">
                {getIcon(amenity.iconName)}
              </div>
              <h3 className="text-base font-semibold text-stone-900 mb-2">
                {lang === 'ID' ? amenity.title : (amenity.titleEn ?? amenity.title)}
              </h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                {lang === 'ID' ? amenity.description : (amenity.descriptionEn ?? amenity.description)}
              </p>
            </div>
          ))}
        </div>

        {/* Karaoke & Private Lounge Visual Showcase */}
        <div className="mt-12 bg-stone-900 text-white rounded-2xl overflow-hidden border border-stone-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Visual Photos: Karaoke Lounge & Balcony View */}
            <div className="lg:col-span-6 p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative rounded-xl overflow-hidden aspect-4/3 bg-stone-800 border border-white/10">
                <ImageWithFallback
                  src={AGODA_PHOTOS.livingRoom}
                  alt="Ruang Keluarga & Area Karaoke Parco d'Etna Villa"
                  fallbackTitle="Area Karaoke & Lounge"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  wrapperClassName="w-full h-full"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-stone-950/80 backdrop-blur-xs text-[#E8D7BE] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded flex items-center gap-1">
                  <Mic2 className="w-3 h-3" />
                  {lang === 'ID' ? 'Area Karaoke & Smart TV' : 'Karaoke & Smart TV'}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden aspect-4/3 bg-stone-800 border border-white/10">
                <ImageWithFallback
                  src={AGODA_PHOTOS.interiorLounge}
                  alt="Ruang Santai Rombongan Parco d'Etna Villa"
                  fallbackTitle="Ruang Santai Rombongan"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  wrapperClassName="w-full h-full"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-stone-950/80 backdrop-blur-xs text-[#E8D7BE] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded flex items-center gap-1">
                  <Tv className="w-3 h-3" />
                  {lang === 'ID' ? 'Ruang Keluarga Ber-AC' : 'AC Family Lounge'}
                </span>
              </div>
            </div>

            {/* Karaoke Copy & Direct WA CTA */}
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E8D7BE] font-semibold">
                <Mic2 className="w-3.5 h-3.5" />
                <span>{lang === 'ID' ? 'Hiburan Favorit Rombongan' : 'Group Favorite Entertainment'}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-normal text-white leading-snug">
                {lang === 'ID'
                  ? 'Seru-seruan Karaoke Privat Bersama Keluarga & Sahabat'
                  : 'Private Family Karaoke Right Inside the Villa'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                {lang === 'ID'
                  ? 'Tidak perlu keluar villa di malam hari — ruang keluarga ber-AC di Parco d’Etna Villa sudah dilengkapi Smart TV, koneksi WiFi cepat, dan perangkat karaoke siap pakai untuk 6–8 tamu.'
                  : 'No need to leave the villa at night — our air-conditioned living lounge comes equipped with a Smart TV, fast WiFi, and ready-to-sing karaoke set for 6–8 guests.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-stone-200">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ID' ? 'Smart TV + YouTube Karaoke' : 'Smart TV + YouTube Karaoke'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ID' ? 'Ruang Keluarga Lega & Ber-AC' : 'Spacious AC Living Area'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ID' ? 'Langsung Terhubung ke Private Pool' : 'Steps from the Private Pool'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ID' ? '100% Privat Khusus Rombongan' : '100% Private for Your Group'}</span>
                </div>
              </div>

              <div className="pt-2 space-y-1.5">
                <a
                  href={waKaraokeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wide transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{lang === 'ID' ? 'Tanya & Booking via WhatsApp' : 'Ask & Book via WhatsApp'}</span>
                </a>
                <p className="text-[11px] text-stone-400">
                  {lang === 'ID'
                    ? 'Booking langsung lebih mudah untuk rombongan dan request khusus.'
                    : 'Direct booking is easier for groups and special requests.'}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
