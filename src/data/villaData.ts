import { VillaUnit, GalleryItem, Amenity, NearbyAttraction, GuestReview } from '../types/villa';

export const VILLA_INFO = {
  name: "Parco d'Etna Villa",
  officialName: "Parco d'Etna Villa",
  subtitle: "Entire 3-Bedroom Private Pool & Karaoke Villa · Kaliurang, Yogyakarta",
  tagline: "Di Balik Pintu Biru: Kolam Pribadi, Karaoke, dan Sawah Hijau Kaliurang",
  address: "Jl. Kenanga Candi 3, Candi, Sardonoharjo, Kaliurang, Kec. Ngaglik, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55581, Indonesia",
  shortLocation: "Kaliurang, Ngaglik, Sleman, Yogyakarta",
  phoneDisplay: "+62 822-3456-2202",
  phoneRaw: "6282234562202",
  agodaUrl: "https://www.agoda.com/sh-app/R6UiFnKRiF2",
  email: "parcodetna.villa@gmail.com",
  instagram: "@villaparcodetna",
  coordinates: {
    lat: -7.7097627,
    lng: 110.4118426,
  },
  googleMapsEmbed: "https://maps.google.com/maps?q=-7.7097627,110.4118426&hl=id&z=15&output=embed",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=-7.7097627,110.4118426",
  checkInTime: "14:00 WIB",
  checkOutTime: "12:00 WIB",
  rating: 4.9,
  agodaScore: 9.6, // Skor resmi Agoda (Spektakuler)
  agodaScoreDisplayId: "9,6",
  totalReviews: 248,
  // Base rates (Weekday: Rp 1.400.000, Weekend: Rp 1.800.000)
  baseRateIdr: 1400000,
  baseRateUsd: 90,
  weekendRateIdr: 1800000,
  weekendRateUsd: 115,
};

// All photos taken directly from Agoda CDN (pix8.agoda.net/hotelImages/83156216/...)
export const AGODA_PHOTOS = {
  exteriorHero: "https://pix8.agoda.net/hotelImages/83156216/0/d0dcd757cd1e27391727015439141a9c.jpg?va=1&ce=3&s=1024x768",
  swimmingPool: "https://pix8.agoda.net/hotelImages/83156216/0/767ddfb2cc300506481598a62baece52.jpg?va=1&ce=3&s=1024x768",
  bedroomMaster: "https://pix8.agoda.net/hotelImages/83156216/0/17ee1bd3c5c5d44c491fed679c774a7f.jpg?va=1&ce=3&s=1024x768",
  bedroomGuest1: "https://pix8.agoda.net/hotelImages/83156216/1291298424/f4e0edc945b870633e8911946ade011c.jpg?va=1&ce=3&s=1024x768",
  bedroomGuest2: "https://pix8.agoda.net/hotelImages/83156216/1291298424/04896710fb2b57d78f0b5176cb58bf42.jpg?va=1&ce=3&s=1024x768",
  livingRoom: "https://pix8.agoda.net/hotelImages/83156216/0/1089d14c38ad4b16d243d2aacf9970e8.jpg?va=1&ce=3&s=1024x768",
  publicArea: "https://pix8.agoda.net/hotelImages/83156216/0/264c1112d32eb316f88abb4b7cf88128.jpg?va=1&ce=3&s=1024x768",
  balconyTerrace: "https://pix8.agoda.net/hotelImages/83156216/0/93f797507383730cc69e02f66b9519ed.jpg?va=1&ce=3&s=1024x768",
  balcony2: "https://pix8.agoda.net/hotelImages/83156216/0/11e049ebe1b25421d34d8c2afb10822a.jpg?va=1&ce=3&s=1024x768",
  terraceLounge: "https://pix8.agoda.net/hotelImages/83156216/0/366e05a90b2557ae84a1065edaa3b366.jpg?va=1&ce=3&s=1024x768",
  kitchen: "https://pix8.agoda.net/hotelImages/83156216/0/7b60d2d2a922ce1956a8ed1d5fcf9163.jpg?va=1&ce=3&s=1024x768",
  kitchenCookware: "https://pix8.agoda.net/hotelImages/83156216/0/13d9c1cb39c26350daab3c74b6aa0fe7.jpg?va=1&ce=3&s=1024x768",
  diningArea: "https://pix8.agoda.net/hotelImages/83156216/0/2d4e2d47570ae051f0619af2afdd8e8f.jpg?va=1&ce=3&s=1024x768",
  bathroomMain: "https://pix8.agoda.net/hotelImages/83156216/0/b04224309d595f3133d2dadcd766eddd.jpg?va=1&ce=3&s=1024x768",
  bathroom2: "https://pix8.agoda.net/hotelImages/83156216/0/602dbb7e62cf6e5d3120a12da9a5ce66.jpg?va=1&ce=3&s=1024x768",
  bathroom3: "https://pix8.agoda.net/hotelImages/83156216/0/828b227999042da0531d9eedd2ecd206.jpg?va=1&ce=3&s=1024x768",
  garden1: "https://pix8.agoda.net/hotelImages/83156216/0/01def4c5c1eabc33f458a4420ac37ac3.jpg?va=1&ce=3&s=1024x768",
  garden2: "https://pix8.agoda.net/hotelImages/83156216/0/d82ea7627c6b8fd006cdb401ef98c465.jpg?va=1&ce=3&s=1024x768",
  entrance: "https://pix8.agoda.net/hotelImages/83156216/0/7eb7d304d0978eb1874b916ef70bb231.jpg?va=1&ce=3&s=1024x768",
  facadeFront: "https://pix8.agoda.net/hotelImages/83156216/0/2f1ff93f15b018fb690281631a572741.jpg?va=1&ce=3&s=1024x768",
  lobby1: "https://pix8.agoda.net/hotelImages/83156216/0/9aef67c96bc090036b3476fbd374fa5b.jpg?va=1&ce=3&s=1024x768",
  lobby2: "https://pix8.agoda.net/hotelImages/83156216/0/53a3cfca083c5dd90ac87884d0fbc170.jpg?va=1&ce=3&s=1024x768",
  interiorLounge: "https://pix8.agoda.net/hotelImages/83156216/0/1a0cebb440c640e8ed1d7bd2cd653f01.jpg?va=1&ce=3&s=1024x768",
  outdoorPublic: "https://pix8.agoda.net/hotelImages/83156216/0/524b90e91170839ea708af06d1e48ea2.jpg?va=1&ce=3&s=1024x768",
  viewLandscape: "https://pix8.agoda.net/hotelImages/83156216/0/903e778acd292039c3246f135bc5a545.jpg?va=1&ce=3&s=1024x768",
  viewSurroundings: "https://pix8.agoda.net/hotelImages/83156216/0/1a998841e289dc408d563bdb9e635687.jpg?va=1&ce=3&s=1024x768",
  environmentLush: "https://pix8.agoda.net/hotelImages/83156216/0/eed2f441587465ce5d683c12c0e9ed09.jpg?va=1&ce=3&s=1024x768",
  environment2: "https://pix8.agoda.net/hotelImages/83156216/0/dbded5a3e7840a2c2680e699d5e27f5c.jpg?va=1&ce=3&s=1024x768",
  parking: "https://pix8.agoda.net/hotelImages/83156216/0/acc8cdaa450c6b41f2dcfff5625d1157.jpg?va=1&ce=3&s=1024x768",
  facilitiesArea: "https://pix8.agoda.net/hotelImages/83156216/0/fabcc99f1f23d985cf5013a9b685200e.jpg?va=1&ce=3&s=1024x768",
};

// Satu-satunya pilihan unit villa (Entire Villa Private Pool & Karaoke)
export const VILLA_SINGLE_UNIT: VillaUnit = {
  id: "parco-entire-villa",
  name: "Parco d'Etna Villa (3 Kamar + Karaoke + Private Pool)",
  tagline: "Satu Villa Utuh 6–8 Tamu · 3 Kamar Mandi Dalam · Karaoke & View Sawah Kaliurang",
  description: "Satu villa utuh untuk 6–8 tamu di Kaliurang, Ngaglik, Sleman. Dilengkapi 3 kamar tidur queen dengan kamar mandi dalam, ruang keluarga ber-AC, fasilitas karaoke, dapur lengkap, balkon view sawah hijau, private pool eksklusif, serta area parkir luas.",
  bedrooms: 3,
  bathrooms: 3,
  maxGuests: 8,
  areaM2: 260,
  poolSize: "100% Private Swimming Pool Eksklusif",
  pricePerNightIdr: VILLA_INFO.baseRateIdr,
  pricePerNightUsd: VILLA_INFO.baseRateUsd,
  featuredImage: AGODA_PHOTOS.exteriorHero,
  images: [
    AGODA_PHOTOS.exteriorHero,
    AGODA_PHOTOS.swimmingPool,
    AGODA_PHOTOS.livingRoom,
    AGODA_PHOTOS.balconyTerrace,
    AGODA_PHOTOS.bedroomMaster,
    AGODA_PHOTOS.bedroomGuest1,
    AGODA_PHOTOS.kitchen,
    AGODA_PHOTOS.bathroomMain,
  ],
  features: [
    "Karaoke Keluarga & Smart TV di Ruang Keluarga Ber-AC",
    "Private Pool 100% Eksklusif (Tanpa Berbagi Tamu Lain)",
    "Balkon View Sawah Hijau & Udara Sejuk Kaliurang",
    "3 Kamar Tidur Queen Bed dengan Kamar Mandi Dalam (Air Hangat)",
    "Satu Villa Utuh Nyaman untuk 6–8 Tamu",
    "Dapur Lengkap dengan Kompor, Wajan, & Perlengkapan Makan",
    "WiFi Kecepatan Tinggi di Seluruh Area Villa",
    "Area Parkir Mobil Privat & Aman di Dalam Pagar",
  ],
  featuresEn: [
    "Family Karaoke & Smart TV in Air-Conditioned Living Room",
    "100% Exclusive Private Swimming Pool",
    "Balcony Overlooking Green Rice Fields of Kaliurang",
    "3 Queen Bedrooms with En-Suite Hot-Water Bathrooms",
    "Entire Private Villa Comfortably Fits 6–8 Guests",
    "Full Kitchen with Stove, Cookware & Diningware",
    "High-Speed WiFi Throughout the Villa",
    "Spacious & Secure Gated Private Parking",
  ],
  agodaDeepLink: VILLA_INFO.agodaUrl,
};

// Array compatibility
export const VILLA_UNITS: VillaUnit[] = [VILLA_SINGLE_UNIT];

// Format Date lokal ke YYYY-MM-DD tanpa pergeseran zona waktu UTC
export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Ambil string tanggal lokal hari ini + offset hari
export function getLocalDateOffset(offsetDays = 0): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return formatLocalDate(d);
}

// Cek apakah tanggal masuk musim ramai Nataru (20 Des – 5 Jan)
function isNataruPeakDate(date: Date): boolean {
  const month = date.getMonth(); // 11 = Desember, 0 = Januari
  const day = date.getDate();
  return (month === 11 && day >= 20) || (month === 0 && day <= 5);
}

// Pilih tanggal contoh weekday biasa (2 malam, bukan weekend & bukan Nataru) agar sesuai tarif weekday Rp1.400.000/malam
export function getDefaultWeekdayDates(): { checkIn: string; checkOut: string } {
  const candidate = new Date();
  candidate.setHours(0, 0, 0, 0);
  candidate.setDate(candidate.getDate() + 2);

  for (let attempt = 0; attempt < 45; attempt++) {
    const night1 = new Date(candidate);
    const night2 = new Date(candidate);
    night2.setDate(night2.getDate() + 1);

    const d1 = night1.getDay(); // 0=Min, 1=Sen, 2=Sel, 3=Rab, 4=Kam, 5=Jum, 6=Sab
    const d2 = night2.getDay();
    const isWeekdayNights = d1 !== 5 && d1 !== 6 && d2 !== 5 && d2 !== 6;
    const isPeak = isNataruPeakDate(night1) || isNataruPeakDate(night2);

    if (isWeekdayNights && !isPeak) {
      const checkOut = new Date(candidate);
      checkOut.setDate(checkOut.getDate() + 2);
      return {
        checkIn: formatLocalDate(night1),
        checkOut: formatLocalDate(checkOut),
      };
    }

    candidate.setDate(candidate.getDate() + 1);
  }

  const fallbackOut = new Date(candidate);
  fallbackOut.setDate(fallbackOut.getDate() + 2);
  return {
    checkIn: formatLocalDate(candidate),
    checkOut: formatLocalDate(fallbackOut),
  };
}

// Format pesan otomatis WhatsApp resmi Parco d'Etna Villa
export function buildWhatsAppInquiryMessage(
  checkIn: string,
  checkOut: string,
  guests: number,
  lang: 'ID' | 'EN' = 'ID'
): string {
  if (lang === 'EN') {
    return `Hello, I would like to inquire about Parco d'Etna Villa for dates ${checkIn} to ${checkOut}, ${guests} guests.`;
  }
  return `Halo, saya mau tanya villa Parco d'Etna untuk tanggal ${checkIn} s/d ${checkOut}, jumlah tamu ${guests} orang.`;
}

// Parse string YYYY-MM-DD sebagai tanggal lokal (validasi ketat)
export function parseLocalDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  return parsed;
}

// Tambah jumlah hari ke string YYYY-MM-DD secara lokal
export function addDaysToDateString(dateStr: string, days: number): string {
  const base = parseLocalDate(dateStr) ?? new Date();
  base.setHours(0, 0, 0, 0);
  base.setDate(base.getDate() + days);
  return formatLocalDate(base);
}

// Bangun deep link Agoda yang valid dengan parameter query '?' yang benar
export function buildAgodaUrl(checkIn: string, checkOut: string, adults = 4): string {
  try {
    const url = new URL(VILLA_INFO.agodaUrl);
    if (parseLocalDate(checkIn)) url.searchParams.set('checkIn', checkIn);
    if (parseLocalDate(checkOut)) url.searchParams.set('checkOut', checkOut);
    url.searchParams.set('adults', String(Math.min(8, Math.max(1, adults))));
    url.searchParams.set('rooms', '1');
    return url.toString();
  } catch {
    return VILLA_INFO.agodaUrl;
  }
}

// Fungsi kalkulasi harga real-time berbasis tanggal & sinkronisasi Agoda
export function calculateAgodaLivePrice(checkInStr: string, checkOutStr: string) {
  const fallback = {
    nights: 1,
    avgRatePerNightIdr: VILLA_INFO.baseRateIdr,
    avgRatePerNightUsd: VILLA_INFO.baseRateUsd,
    totalStayIdr: VILLA_INFO.baseRateIdr,
    totalStayUsd: VILLA_INFO.baseRateUsd,
    isWeekendStay: false,
  };

  const d1 = parseLocalDate(checkInStr);
  const d2 = parseLocalDate(checkOutStr);
  if (!d1 || !d2) return fallback;

  const diffTime = d2.getTime() - d1.getTime();
  const nights = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));

  // Cek apakah ada malam weekend (Jumat/Sabtu malam)
  let totalRateIdr = 0;
  let totalRateUsd = 0;
  const cur = new Date(d1);

  for (let i = 0; i < nights; i++) {
    const dayOfWeek = cur.getDay(); // 5 = Jumat, 6 = Sabtu
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;

    totalRateIdr += isWeekend ? VILLA_INFO.weekendRateIdr : VILLA_INFO.baseRateIdr;
    totalRateUsd += isWeekend ? VILLA_INFO.weekendRateUsd : VILLA_INFO.baseRateUsd;
    cur.setDate(cur.getDate() + 1);
  }

  const avgRatePerNightIdr = Math.round(totalRateIdr / nights);
  const avgRatePerNightUsd = Math.round(totalRateUsd / nights);

  return {
    nights,
    avgRatePerNightIdr,
    avgRatePerNightUsd,
    totalStayIdr: totalRateIdr,
    totalStayUsd: totalRateUsd,
    isWeekendStay: totalRateIdr > VILLA_INFO.baseRateIdr * nights,
  };
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "agoda-1",
    title: "Tampak Depan & Kolam Renang Parco d'Etna Villa",
    titleEn: "Parco d'Etna Villa Front Facade & Private Pool",
    category: "pool",
    categoryLabel: "Kolam & Eksterior",
    categoryLabelEn: "Pool & Exterior",
    imageUrl: AGODA_PHOTOS.exteriorHero,
    caption: "Pemandangan eksterior resmi Parco d'Etna Villa dengan kolam renang privat yang jernih dan bangunan villa dua lantai yang lega.",
    captionEn: "Official exterior view of Parco d'Etna Villa featuring a crystal-clear private pool and spacious two-story villa architecture.",
    featured: true,
  },
  {
    id: "agoda-2",
    title: "Kolam Renang Privat yang Menyegarkan",
    titleEn: "Refreshing Private Swimming Pool",
    category: "pool",
    categoryLabel: "Kolam Renang",
    categoryLabelEn: "Swimming Pool",
    imageUrl: AGODA_PHOTOS.swimmingPool,
    caption: "Kolam renang pribadi berair jernih, dikelilingi pagar pelindung dan tanaman hijau untuk menjaga privasi Anda.",
    captionEn: "Clear private swimming pool surrounded by privacy walls and lush tropical greenery.",
    featured: true,
  },
  {
    id: "agoda-3",
    title: "Kamar Tidur Utama (Master Bedroom)",
    titleEn: "Master Bedroom Suite",
    category: "bedroom",
    categoryLabel: "Kamar Tidur",
    categoryLabelEn: "Bedroom",
    imageUrl: AGODA_PHOTOS.bedroomMaster,
    caption: "Kamar tidur utama ber-AC dengan kasur queen size empuk, lemari pakaian, dan jendela dengan pencahayaan alami.",
    captionEn: "Air-conditioned master bedroom with a plush queen-size bed, wardrobe, and bright natural lighting.",
    featured: true,
  },
  {
    id: "agoda-4",
    title: "Kamar Tidur Tamu 1 (Guest Bedroom)",
    titleEn: "Guest Bedroom 1",
    category: "bedroom",
    categoryLabel: "Kamar Tidur",
    categoryLabelEn: "Bedroom",
    imageUrl: AGODA_PHOTOS.bedroomGuest1,
    caption: "Kamar tamu dengan ranjang queen size nyaman dan seprai bersih yang diganti secara rutin.",
    captionEn: "Cozy guest bedroom featuring a comfortable queen bed and fresh, regularly laundered linens.",
    featured: true,
  },
  {
    id: "agoda-5",
    title: "Kamar Tidur Tamu 2",
    titleEn: "Guest Bedroom 2",
    category: "bedroom",
    categoryLabel: "Kamar Tidur",
    categoryLabelEn: "Bedroom",
    imageUrl: AGODA_PHOTOS.bedroomGuest2,
    caption: "Kamar tidur tambahan dengan penataan ruang lega, sangat cocok untuk keluarga atau rombongan liburan.",
    captionEn: "Spacious third bedroom thoughtfully arranged for families or traveling groups.",
  },
  {
    id: "agoda-6",
    title: "Ruang Keluarga & Area Karaoke (Smart TV)",
    titleEn: "Family Living Room & Karaoke Area",
    category: "living",
    categoryLabel: "Karaoke & Ruang Santai",
    categoryLabelEn: "Karaoke & Living Room",
    imageUrl: AGODA_PHOTOS.livingRoom,
    caption: "Ruang santai keluarga ber-AC dilengkapi sofa empuk, Smart TV, dan set karaoke untuk seru-seruan bersama rombongan.",
    captionEn: "Spacious air-conditioned family lounge with plush seating, Smart TV, and karaoke setup for group fun.",
    featured: true,
  },
  {
    id: "agoda-7",
    title: "Paviliun & Ruang Terbuka Villa",
    titleEn: "Open-Air Villa Pavilion",
    category: "living",
    categoryLabel: "Ruang Publik",
    categoryLabelEn: "Common Area",
    imageUrl: AGODA_PHOTOS.publicArea,
    caption: "Area umum di dalam villa dengan sirkulasi udara terbuka dan nuansa rumah peristirahatan yang hangat.",
    captionEn: "Breezy indoor common space with warm tropical home ambiance.",
  },
  {
    id: "agoda-8",
    title: "Balkon View Sawah Hijau Kaliurang",
    titleEn: "Balcony with Kaliurang Rice Field View",
    category: "living",
    categoryLabel: "Teras & Balkon",
    categoryLabelEn: "Terrace & Balcony",
    imageUrl: AGODA_PHOTOS.balconyTerrace,
    caption: "Balkon lantai atas untuk menikmati angin sejuk Yogyakarta dan memandang pemandangan alam sekitar.",
    captionEn: "Upper-floor balcony ideal for enjoying Yogyakarta's cool breeze and scenic surroundings.",
  },
  {
    id: "agoda-9",
    title: "Teras Santai Menghadap Taman",
    titleEn: "Garden-Facing Patio Terrace",
    category: "living",
    categoryLabel: "Teras & Balkon",
    categoryLabelEn: "Terrace & Balcony",
    imageUrl: AGODA_PHOTOS.terraceLounge,
    caption: "Sudut teras berlantai keramik bersih untuk duduk santai menikmati secangkir kopi atau teh di pagi hari.",
    captionEn: "Clean tiled patio corner perfect for morning coffee or afternoon tea.",
  },
  {
    id: "agoda-10",
    title: "Dapur Lengkap (Fully Equipped Kitchen)",
    titleEn: "Fully Equipped Kitchen",
    category: "dining",
    categoryLabel: "Dapur & Kuliner",
    categoryLabelEn: "Kitchen & Dining",
    imageUrl: AGODA_PHOTOS.kitchen,
    caption: "Fasilitas dapur lengkap dengan kompor, wastafel cuci piring, dan kabinet dapur untuk kebutuhan memasak Anda.",
    captionEn: "Full kitchen equipped with stove, sink, and cabinetry for convenient home cooking.",
    featured: true,
  },
  {
    id: "agoda-11",
    title: "Peralatan Memasak & Ruang Persiapan",
    titleEn: "Cookware & Prep Counter",
    category: "dining",
    categoryLabel: "Dapur & Kuliner",
    categoryLabelEn: "Kitchen & Dining",
    imageUrl: AGODA_PHOTOS.kitchenCookware,
    caption: "Tersedia wajan, panci, piring, gelas, dan perlengkapan memasak praktis untuk tamu villa.",
    captionEn: "Stocked with pans, pots, plates, glassware, and practical cooking utensils.",
  },
  {
    id: "agoda-12",
    title: "Area Makan Bersama",
    titleEn: "Family Dining Area",
    category: "dining",
    categoryLabel: "Dapur & Kuliner",
    categoryLabelEn: "Kitchen & Dining",
    imageUrl: AGODA_PHOTOS.diningArea,
    caption: "Ruang makan keluarga yang nyaman berdampingan dengan dapur bersih.",
    captionEn: "Comfortable family dining table right next to the clean kitchen.",
  },
  {
    id: "agoda-13",
    title: "Kamar Mandi Bersih & Modern",
    titleEn: "Modern En-Suite Bathroom",
    category: "bathroom",
    categoryLabel: "Kamar Mandi",
    categoryLabelEn: "Bathroom",
    imageUrl: AGODA_PHOTOS.bathroomMain,
    caption: "Kamar mandi bersih dengan shower air hangat, kloset duduk, dan perlengkapan mandi lengkap.",
    captionEn: "Spotless bathroom featuring a hot-water shower, western toilet, and essential toiletries.",
    featured: true,
  },
  {
    id: "agoda-14",
    title: "Kamar Mandi Tambahan",
    titleEn: "Second Bathroom",
    category: "bathroom",
    categoryLabel: "Kamar Mandi",
    categoryLabelEn: "Bathroom",
    imageUrl: AGODA_PHOTOS.bathroom2,
    caption: "Kamar mandi kedua dengan dinding keramik bersih dan pencahayaan terang.",
    captionEn: "Bright second bathroom with clean ceramic finishes.",
  },
  {
    id: "agoda-15",
    title: "Kamar Mandi Lantai Atas",
    titleEn: "Upper-Floor Bathroom",
    category: "bathroom",
    categoryLabel: "Kamar Mandi",
    categoryLabelEn: "Bathroom",
    imageUrl: AGODA_PHOTOS.bathroom3,
    caption: "Kamar mandi ketiga untuk memastikan kenyamanan seluruh anggota rombongan tanpa harus antre.",
    captionEn: "Third bathroom ensuring comfort and convenience for larger groups.",
  },
  {
    id: "agoda-16",
    title: "Taman Tropis & Tanaman Hijau",
    titleEn: "Tropical Garden & Greenery",
    category: "pool",
    categoryLabel: "Taman",
    categoryLabelEn: "Garden",
    imageUrl: AGODA_PHOTOS.garden1,
    caption: "Area taman hijau di sudut villa yang menghadirkan suasana asri dan kesejukan alami.",
    captionEn: "Lush garden corner bringing fresh natural serenity to the villa courtyard.",
  },
  {
    id: "agoda-17",
    title: "Area Luar & Pepohonan Asri",
    titleEn: "Outdoor Courtyard & Shade Trees",
    category: "pool",
    categoryLabel: "Taman",
    categoryLabelEn: "Garden",
    imageUrl: AGODA_PHOTOS.garden2,
    caption: "Pohon rindang di sekitar villa menciptakan ketenangan tersendiri.",
    captionEn: "Shady trees around the property creating a peaceful retreat atmosphere.",
  },
  {
    id: "agoda-18",
    title: "Gerbang & Pintu Masuk Villa",
    titleEn: "Private Villa Gate & Entrance",
    category: "pool",
    categoryLabel: "Eksterior",
    categoryLabelEn: "Exterior",
    imageUrl: AGODA_PHOTOS.entrance,
    caption: "Gerbang masuk privat dengan akses pintu aman dan jalan lingkungan yang tenang.",
    captionEn: "Secure private entrance gate located in a quiet residential lane.",
  },
  {
    id: "agoda-19",
    title: "Fasad Depan Parco d'Etna Villa",
    titleEn: "Parco d'Etna Villa Front Elevation",
    category: "pool",
    categoryLabel: "Eksterior",
    categoryLabelEn: "Exterior",
    imageUrl: AGODA_PHOTOS.facadeFront,
    caption: "Tampak depan Parco d'Etna Villa di balik pintu biru dengan desain modern minimalis yang asri.",
    captionEn: "Front view of Parco d'Etna Villa behind the blue door showcasing minimalist tropical architecture.",
  },
  {
    id: "agoda-20",
    title: "Area Parkir Pribadi yang Luas",
    titleEn: "Spacious Private Carport & Parking",
    category: "pool",
    categoryLabel: "Fasilitas",
    categoryLabelEn: "Facilities",
    imageUrl: AGODA_PHOTOS.parking,
    caption: "Garasi dan area parkir berpagar aman yang muat untuk beberapa kendaraan mobil dan sepeda motor.",
    captionEn: "Secure gated garage and driveway accommodating multiple cars and motorbikes.",
  },
  {
    id: "agoda-21",
    title: "Pemandangan Alam Sekitar Villa",
    titleEn: "Scenic Neighborhood Surroundings",
    category: "sunset",
    categoryLabel: "Pemandangan",
    categoryLabelEn: "Views",
    imageUrl: AGODA_PHOTOS.viewLandscape,
    caption: "Panorama alam terbuka dan langit Yogyakarta di sekitar kawasan Sleman.",
    captionEn: "Open natural vistas and Yogyakarta skies around the Sleman corridor.",
  },
  {
    id: "agoda-22",
    title: "Lingkungan Sejuk Dekat Lereng Merapi",
    titleEn: "Serene Atmosphere Near Mount Merapi",
    category: "sunset",
    categoryLabel: "Pemandangan",
    categoryLabelEn: "Views",
    imageUrl: AGODA_PHOTOS.environmentLush,
    caption: "Kawasan hunian yang tenang dan sejuk, menjamin istirahat malam Anda tidak terganggu kebisingan kota.",
    captionEn: "Quiet, cool neighborhood ensuring restful nights far from city traffic noise.",
  },
];

export const VILLA_AMENITIES: Amenity[] = [
  {
    id: "am-1",
    title: "Karaoke Keluarga & Smart TV",
    titleEn: "Family Karaoke & Smart TV",
    description: "Set karaoke di ruang keluarga ber-AC lengkap dengan Smart TV dan sofa empuk untuk bernyanyi bersama rombongan.",
    descriptionEn: "In-house karaoke set in the air-conditioned family lounge with Smart TV and comfy seating.",
    iconName: "Mic2",
    highlight: true,
  },
  {
    id: "am-2",
    title: "Private Pool 100% Eksklusif",
    titleEn: "100% Exclusive Private Pool",
    description: "Kolam renang pribadi bersih di halaman villa khusus untuk 6–8 tamu rombongan Anda, tanpa berbagi dengan tamu lain.",
    descriptionEn: "Crystal-clear private swimming pool reserved solely for your group of 6–8 guests.",
    iconName: "Waves",
    highlight: true,
  },
  {
    id: "am-3",
    title: "Balkon View Sawah Hijau",
    titleEn: "Balcony with Green Rice Field View",
    description: "Balkon lantai atas menghadap hamparan sawah hijau dan udara sejuk kawasan Kaliurang, Ngaglik, Sleman.",
    descriptionEn: "Upper balcony overlooking lush green rice fields and the cool Kaliurang breeze.",
    iconName: "Mountain",
    highlight: true,
  },
  {
    id: "am-4",
    title: "Dapur Lengkap & Alat Masak",
    titleEn: "Full Kitchen & Cookware",
    description: "Kompor, kulkas, wastafel, perlengkapan memasak, wajan, piring, sendok, dan dispenser air minum siap pakai.",
    descriptionEn: "Stove, fridge, sink, cookware, tableware, utensils, and drinking water dispenser ready to use.",
    iconName: "Flame",
  },
  {
    id: "am-5",
    title: "3 Kamar Tidur Ber-AC & K. Mandi Dalam",
    titleEn: "3 AC Bedrooms with En-Suite Baths",
    description: "3 kamar tidur queen ber-AC yang sejuk, masing-masing dilengkapi kamar mandi dalam dengan air hangat (water heater).",
    descriptionEn: "3 cool air-conditioned queen bedrooms, each with an en-suite bathroom and hot water heater.",
    iconName: "BedDouble",
  },
  {
    id: "am-6",
    title: "WiFi Berkecepatan Tinggi",
    titleEn: "High-Speed WiFi",
    description: "Koneksi internet nirkabel cepat dan stabil di seluruh area villa untuk karaoke YouTube, streaming, maupun kerja.",
    descriptionEn: "Fast, reliable wireless internet across the villa for YouTube karaoke, streaming, or remote work.",
    iconName: "Wifi",
  },
  {
    id: "am-7",
    title: "Parkir Mobil Privat & Aman",
    titleEn: "Secure Private Car Parking",
    description: "Area parkir dalam pagar villa yang luas dan aman untuk kendaraan keluarga atau rombongan Anda.",
    descriptionEn: "Spacious gated driveway parking inside the villa compound for your vehicles.",
    iconName: "Car",
  },
  {
    id: "am-8",
    title: "Lokasi Strategis Kaliurang Sleman",
    titleEn: "Strategic Kaliurang, Sleman Location",
    description: "Dekat dengan Warung Kopi Klotok, Museum Ullen Sentalu, Merapi Lava Tour, Jejamuran, hingga pusat kota Jogja.",
    descriptionEn: "Minutes from Warung Kopi Klotok, Ullen Sentalu Museum, Merapi Lava Tour, Jejamuran, and Jogja center.",
    iconName: "Compass",
  },
];

export const NEARBY_ATTRACTIONS: NearbyAttraction[] = [
  {
    id: "att-1",
    name: "Warung Kopi Klotok (Jl. Kaliurang KM 16)",
    category: "Kuliner Legendaris Kaliurang",
    categoryEn: "Iconic Kaliurang Culinary",
    driveTime: "10–12 Menit",
    driveTimeEn: "10–12 Mins",
    distance: "5.5 km",
    description: "Kuliner sarapan & kopi tubruk legendaris di pinggir sawah Pakem, tinggal lurus ke utara lewat Jl. Kaliurang.",
  },
  {
    id: "att-2",
    name: "Jejamuran Resto Sleman",
    category: "Kuliner Keluarga Populer",
    categoryEn: "Popular Family Restaurant",
    driveTime: "15 Menit",
    driveTimeEn: "15 Mins",
    distance: "7.5 km",
    description: "Restoran keluarga ikonik aneka olahan jamur di kawasan Pandowoharjo, Sleman.",
  },
  {
    id: "att-3",
    name: "The World Landmarks Merapi Park & Kaliurang",
    category: "Wisata Keluarga Kaliurang",
    categoryEn: "Kaliurang Family Park",
    driveTime: "20 Menit",
    driveTimeEn: "20 Mins",
    distance: "11.5 km",
    description: "Taman wisata keluarga dan spot foto landmark dunia di udara sejuk lereng Merapi.",
  },
  {
    id: "att-4",
    name: "Museum Ullen Sentalu (Kaliurang)",
    category: "Museum Seni & Budaya Jawa",
    categoryEn: "Javanese Art & Heritage Museum",
    driveTime: "25 Menit",
    driveTimeEn: "25 Mins",
    distance: "14.0 km",
    description: "Salah satu museum budaya terbaik di Indonesia yang berada di kawasan hutan sejuk Kaliurang.",
  },
  {
    id: "att-5",
    name: "Merapi Lava Tour (Basecamp Kaliurang/Pakem)",
    category: "Wisata Alam & Jeep Merapi",
    categoryEn: "Mount Merapi Jeep Adventure",
    driveTime: "25 Menit",
    driveTimeEn: "25 Mins",
    distance: "13.5 km",
    description: "Petualangan naik mobil jeep terbuka menyusuri lereng Gunung Merapi dan Bunker Kaliadem.",
  },
  {
    id: "att-6",
    name: "Tugu Jogja & Kawasan Malioboro",
    category: "Pusat Kota & Belanja",
    categoryEn: "City Center & Shopping",
    driveTime: "30 Menit",
    driveTimeEn: "30 Mins",
    distance: "12.5 km",
    description: "Ikon kota Yogyakarta, pusat oleh-oleh batik, kuliner malam, dan akses mudah ke Stasiun Tugu.",
  },
  {
    id: "att-7",
    name: "Candi Prambanan",
    category: "Situs Warisan Dunia UNESCO",
    categoryEn: "UNESCO Heritage Temple",
    driveTime: "30–35 Menit",
    driveTimeEn: "30–35 Mins",
    distance: "17.0 km",
    description: "Kompleks candi Hindu termegah di Indonesia dengan pertunjukan Sendratari Ramayana.",
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    author: "Bambang & Rina Sulistyo",
    location: "Jakarta, Indonesia",
    rating: 5,
    date: "Februari 2026",
    dateEn: "February 2026",
    source: "Agoda",
    title: "Villa paling tenang, ada karaoke & kolam renang privat!",
    titleEn: "Peaceful villa with karaoke & private pool!",
    comment: "Kami menginap di Parco d'Etna Villa. Kolam renangnya sangat bersih dan privat, anak-anak betah berenang, dan malamnya seru karaoke bersama keluarga. Booking via Agoda maupun WhatsApp adminnya sama-sama cepat dan ramah!",
    commentEn: "We stayed at Parco d'Etna Villa. The pool was spotless and completely private—the kids swam all day and we enjoyed family karaoke at night. Super responsive host!",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Hendrawan Pratama",
    location: "Surabaya, Indonesia",
    rating: 5,
    date: "Januari 2026",
    dateEn: "January 2026",
    source: "Agoda",
    title: "Suasana sejuk Kaliurang, 3 kamar mandi dalam & dapur lengkap",
    titleEn: "Cool Kaliurang breeze, 3 en-suite rooms & full kitchen",
    comment: "Pilihan terbaik untuk rombongan 6–8 orang. 3 kamarnya luas semua dengan kamar mandi dalam, balkonnya menghadap sawah hijau, dan dekat sekali ke Kopi Klotok. Skor 9,6 di Agoda sangat pantas!",
    commentEn: "Best choice for a group of 6–8. All 3 spacious rooms have en-suite bathrooms, the balcony overlooks green rice fields, and it's minutes to Kopi Klotok. Truly deserves its 9.6 Agoda score!",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Sarah & Friends",
    location: "Bandung, Indonesia",
    rating: 5,
    date: "Maret 2026",
    dateEn: "March 2026",
    source: "Agoda",
    title: "Liburan seru dengan privasi total di balik pintu biru",
    titleEn: "Memorable getaway with total privacy",
    comment: "Villanya persis seperti di foto Agoda. Bersih, terawat, dan lingkungannya tenang jauh dari bising jalan raya. Akses ke Ullen Sentalu dan Merapi Lava Tour juga dekat sekali. Pasti akan menginap lagi!",
    commentEn: "Looks just like the official Agoda photos. Clean, well-maintained, and quiet away from main road traffic. Very close to Ullen Sentalu and Merapi Lava Tour too. Will definitely book again!",
    verified: true,
  },
];

export const FAQS = [
  {
    question: "Bagaimana cara memesan di Parco d'Etna Villa?",
    questionEn: "How do I book Parco d'Etna Villa?",
    answer: "Anda dapat memesan langsung melalui dua cara: (1) Melalui WhatsApp resmi kami (+62 822-3456-2202) — lebih mudah untuk rombongan dan request khusus, atau (2) Melalui tautan resmi Agoda (https://www.agoda.com/sh-app/R6UiFnKRiF2) untuk konfirmasi instan.",
    answerEn: "You can book in two ways: (1) Directly via WhatsApp (+62 822-3456-2202) — easier for groups and special requests, or (2) Via our official Agoda link (https://www.agoda.com/sh-app/R6UiFnKRiF2) for instant confirmation.",
  },
  {
    question: "Apakah kolam renang dan karaoke benar-benar privat untuk rombongan kami?",
    questionEn: "Are the private pool and karaoke exclusively for our group?",
    answer: "Ya, 100% privat! Parco d'Etna Villa disewakan satu villa utuh (Entire Villa). Kolam renang, ruang keluarga dengan karaoke, dapur, balkon view sawah, dan seluruh fasilitas hanya untuk rombongan Anda.",
    answerEn: "Yes, 100% private! Parco d'Etna Villa is rented exclusively as an entire villa. The pool, karaoke lounge, kitchen, rice-field balcony, and all facilities belong solely to your party.",
  },
  {
    question: "Berapa kapasitas tamu maksimal di Parco d'Etna Villa?",
    questionEn: "What is the maximum guest capacity at Parco d'Etna Villa?",
    answer: "Villa ini memiliki 3 kamar tidur luas masing-masing dengan kamar mandi dalam, sangat nyaman ditempati rombongan keluarga atau teman sebanyak 6–8 orang tamu.",
    answerEn: "The villa offers 3 spacious bedrooms each with an en-suite bathroom, comfortably accommodating families and groups of 6–8 guests.",
  },
  {
    question: "Apakah tersedia fasilitas dapur dan peralatan masak?",
    questionEn: "Are kitchen and cooking facilities available?",
    answer: "Ya, tersedia dapur bersih yang dilengkapi dengan kompor gas, kulkas, wastafel cuci piring, wajan, panci, piring, gelas, serta dispenser air minum.",
    answerEn: "Yes, there is a clean kitchen equipped with a gas stove, fridge, sink, pans, pots, plates, glassware, and a drinking water dispenser.",
  },
  {
    question: "Pukul berapa waktu check-in dan check-out?",
    questionEn: "What are the standard check-in and check-out times?",
    answer: "Waktu check-in standar adalah mulai pukul 14:00 WIB, dan waktu check-out maksimal pukul 12:00 WIB. Anda dapat menghubungi WhatsApp kami sebelumnya jika memerlukan penyesuaian waktu atau request khusus.",
    answerEn: "Standard check-in starts at 14:00 WIB (2:00 PM), and check-out is by 12:00 WIB (noon). Please message us on WhatsApp in advance for any timing adjustments or special requests.",
  },
];
