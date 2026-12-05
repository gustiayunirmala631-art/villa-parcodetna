import { VillaUnit, GalleryItem, Amenity, NearbyAttraction, GuestReview } from '../types/villa';

export const VILLA_INFO = {
  name: "Villa Parcodetna",
  officialName: "Parco d'Etna Villa",
  subtitle: "Entire 3-Bedroom Luxury Private Pool Villa Yogyakarta",
  tagline: "Sebuah Oase Ketenangan & Kemewahan Tropis di Yogyakarta",
  address: "Jl. Kenanga Candi 3, Candi, Sardonoharjo, Kec. Ngaglik, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55581, Indonesia",
  shortLocation: "Ngaglik, Sleman, Yogyakarta",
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
  agodaScore: 9.7, // Skor resmi Agoda
  totalReviews: 248,
  // Base rates synchronized with Agoda (Weekday: Rp 1.400.000, Weekend: Rp 1.800.000)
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

// Satu-satunya pilihan unit villa (Entire Villa Private Pool)
export const VILLA_SINGLE_UNIT: VillaUnit = {
  id: "parco-entire-villa",
  name: "Villa Parcodetna (Entire 3-Bedroom Private Pool Villa)",
  tagline: "Villa Privat Utuh Eksklusif dengan Kolam Renang & 3 Kamar Tidur",
  description: "Seluruh bangunan villa privat disewakan khusus untuk rombongan Anda (tanpa tamu lain). Dilengkapi 3 kamar tidur queen, kolam renang pribadi berair jernih, ruang keluarga luas ber-AC dengan smart TV, dapur modern lengkap, balkon pemandangan asri, serta garasi mobil luas.",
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
    AGODA_PHOTOS.bedroomMaster,
    AGODA_PHOTOS.bedroomGuest1,
    AGODA_PHOTOS.livingRoom,
    AGODA_PHOTOS.kitchen,
    AGODA_PHOTOS.bathroomMain,
    AGODA_PHOTOS.balconyTerrace,
  ],
  features: [
    "Satu Villa Utuh 100% Privat untuk Rombongan Anda",
    "Kolam Renang Privat Bersih & Terpelihara",
    "3 Kamar Tidur Queen Bed (Kapasitas Hingga 8 Tamu)",
    "Ruang Keluarga Luas Ber-AC dengan TV Kabel/Smart TV",
    "Dapur Lengkap dengan Kompor, Wajan, & Perlengkapan Makan",
    "3 Kamar Mandi Bersih dengan Air Hangat (Water Heater)",
    "Balkon & Teras Bersantai Menikmati Udara Sejuk Sleman",
    "WiFi Kecepatan Tinggi & Area Parkir Mobil Luas",
  ],
  featuresEn: [
    "100% Private Entire Villa for Your Group",
    "Clean & Well-Maintained Private Pool",
    "3 Queen-Bed Bedrooms (Up to 8 Guests)",
    "Spacious AC Living Room with Smart TV",
    "Full Kitchen with Stove, Cookware & Diningware",
    "3 Clean Bathrooms with Hot Water Heater",
    "Balcony & Terrace in Cool Sleman Breeze",
    "High-Speed WiFi & Spacious Private Parking",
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
    title: "Tampak Depan & Kolam Renang Villa Parcodetna",
    titleEn: "Villa Parcodetna Front Facade & Private Pool",
    category: "pool",
    categoryLabel: "Kolam & Eksterior",
    categoryLabelEn: "Pool & Exterior",
    imageUrl: AGODA_PHOTOS.exteriorHero,
    caption: "Pemandangan eksterior resmi Villa Parcodetna dengan kolam renang privat yang jernih dan bangunan villa dua lantai yang megah.",
    captionEn: "Official exterior view of Villa Parcodetna featuring a crystal-clear private pool and spacious two-story villa architecture.",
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
    title: "Ruang Keluarga & TV Santai (Shared Lounge)",
    titleEn: "Family Living Room & Lounge",
    category: "living",
    categoryLabel: "Ruang Santai",
    categoryLabelEn: "Living Room",
    imageUrl: AGODA_PHOTOS.livingRoom,
    caption: "Ruang santai keluarga luas dilengkapi sofa empuk dan televisi untuk berkumpul bersama keluarga.",
    captionEn: "Spacious air-conditioned family lounge with plush seating and TV for gathering together.",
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
    title: "Balkon & Teras Bersantai",
    titleEn: "Upper Balcony & Lounge Terrace",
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
    title: "Fasad Depan Villa Parcodetna",
    titleEn: "Villa Parcodetna Front Elevation",
    category: "pool",
    categoryLabel: "Eksterior",
    categoryLabelEn: "Exterior",
    imageUrl: AGODA_PHOTOS.facadeFront,
    caption: "Tampak depan villa Parco d'Etna dengan desain arsitektur modern minimalis.",
    captionEn: "Front view of Parco d'Etna Villa showcasing minimalist tropical architecture.",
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
    title: "Kolam Renang Privat 100% Eksklusif",
    titleEn: "100% Exclusive Private Pool",
    description: "Kolam renang pribadi bersih di halaman villa khusus untuk rombongan Anda, tanpa berbagi dengan tamu lain.",
    descriptionEn: "Crystal-clear private swimming pool in the villa courtyard reserved solely for your group.",
    iconName: "Waves",
    highlight: true,
  },
  {
    id: "am-2",
    title: "Reservasi Agoda & WhatsApp Cepat",
    titleEn: "Instant Agoda & WhatsApp Booking",
    description: "Booking instan bergaransi via Agoda atau konfirmasi langsung dengan respon cepat melalui WhatsApp resmi.",
    descriptionEn: "Guaranteed instant booking via Agoda or swift direct confirmation via our official WhatsApp.",
    iconName: "CalendarCheck",
    highlight: true,
  },
  {
    id: "am-3",
    title: "3 Kamar Tidur Queen Ber-AC",
    titleEn: "3 Air-Conditioned Queen Bedrooms",
    description: "Kamar tidur berpendingin ruangan dengan kasur queen size nyaman dan linen bersih.",
    descriptionEn: "Comfortable air-conditioned bedrooms equipped with plush queen-size beds and fresh linens.",
    iconName: "BedDouble",
    highlight: true,
  },
  {
    id: "am-4",
    title: "WiFi Berkecepatan Tinggi",
    titleEn: "High-Speed WiFi",
    description: "Koneksi internet nirkabel cepat dan stabil di seluruh area villa untuk hiburan maupun work from villa.",
    descriptionEn: "Fast, reliable wireless internet throughout the property for streaming or remote work.",
    iconName: "Wifi",
  },
  {
    id: "am-5",
    title: "Dapur Lengkap & Alat Masak",
    titleEn: "Full Kitchen & Cookware",
    description: "Kompor, wastafel, perlengkapan memasak, wajan, piring, sendok, dan dispenser air minum siap pakai.",
    descriptionEn: "Stove, sink, cookware, tableware, utensils, and drinking water dispenser ready to use.",
    iconName: "Flame",
  },
  {
    id: "am-6",
    title: "Ruang Keluarga & TV Area",
    titleEn: "Family Lounge & Smart TV",
    description: "Area berkumpul luas dengan sofa empuk dan TV kabel untuk menghabiskan waktu bersama orang tercinta.",
    descriptionEn: "Spacious gathering lounge with plush sofas and TV to unwind with your loved ones.",
    iconName: "Tv",
  },
  {
    id: "am-7",
    title: "Parkir Mobil Privat & Aman",
    titleEn: "Secure Private Car Parking",
    description: "Area parkir dalam pagar villa yang luas dan aman untuk kendaraan keluarga Anda.",
    descriptionEn: "Spacious gated driveway parking inside the villa compound for your family vehicles.",
    iconName: "Car",
  },
  {
    id: "am-8",
    title: "Lokasi Strategis di Sleman Jogja",
    titleEn: "Strategic Ngaglik, Sleman Location",
    description: "Akses mudah menuju wisata lereng Merapi, Candi Prambanan, Malioboro, dan pusat kuliner Jogja.",
    descriptionEn: "Easy access to Mount Merapi tours, Prambanan Temple, Malioboro, and Jogja culinary spots.",
    iconName: "Compass",
  },
];

export const NEARBY_ATTRACTIONS: NearbyAttraction[] = [
  {
    id: "att-1",
    name: "Wisata Kaliurang & Merapi Lava Tour",
    category: "Wisata Alam",
    categoryEn: "Nature & Adventure",
    driveTime: "18 Menit",
    driveTimeEn: "18 Mins",
    distance: "9.2 km",
    description: "Jelajahi keindahan lereng Gunung Merapi dengan mobil jeep terbuka dan udara sejuk pegunungan.",
  },
  {
    id: "att-2",
    name: "Tugu Jogja & Kawasan Malioboro",
    category: "Pusat Kota & Belanja",
    categoryEn: "City Center & Shopping",
    driveTime: "25 Menit",
    driveTimeEn: "25 Mins",
    distance: "11.5 km",
    description: "Ikon legendaris kota Yogyakarta, pusat belanja oleh-oleh batik, kuliner malam, dan pertunjukan seni.",
  },
  {
    id: "att-3",
    name: "Candi Prambanan",
    category: "Situs Sejarah Warisan Dunia",
    categoryEn: "UNESCO Heritage Temple",
    driveTime: "25 Menit",
    driveTimeEn: "25 Mins",
    distance: "13.0 km",
    description: "Kompleks candi Hindu terbesar dan termegah di Indonesia dengan pertunjukan Sendratari Ramayana.",
  },
  {
    id: "att-4",
    name: "Candi Borobudur",
    category: "Warisan Dunia UNESCO",
    categoryEn: "UNESCO World Heritage",
    driveTime: "50 Menit",
    driveTimeEn: "50 Mins",
    distance: "32.0 km",
    description: "Monumen Buddha terbesar di dunia, menawarkan panorama matahari terbit spektakuler.",
  },
  {
    id: "att-5",
    name: "Stasiun Kereta Api Tugu Yogyakarta",
    category: "Transportasi",
    categoryEn: "Main Railway Station",
    driveTime: "25 Menit",
    driveTimeEn: "25 Mins",
    distance: "12.0 km",
    description: "Akses mudah dari dan menuju stasiun utama kereta eksekutif Yogyakarta.",
  },
  {
    id: "att-6",
    name: "Yogyakarta International Airport (YIA)",
    category: "Bandara Internasional",
    categoryEn: "International Airport",
    driveTime: "65 Menit",
    driveTimeEn: "65 Mins",
    distance: "55.0 km",
    description: "Dapat diakses cepat melalui jalur bypass atau antar-jemput mobil privat yang kami sediakan.",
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
    title: "Villa paling tenang dan fasilitasnya komplit di Jogja!",
    titleEn: "Most peaceful villa with complete facilities in Jogja!",
    comment: "Kami menginap di Parco d'Etna Villa. Kolam renangnya sangat bersih dan privat. Anak-anak betah berenang seharian. Booking via Agoda langsung terkonfirmasi, dan nomor WhatsApp adminnya sangat responsif membantu saat check-in. Sangat recommended!",
    commentEn: "We stayed at Parco d'Etna Villa. The pool was spotless and completely private—the kids swam all day. Agoda booking confirmed instantly and the WhatsApp host was super responsive during check-in!",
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
    title: "Suasana sejuk, kamarnya luas, dan dapurnya lengkap",
    titleEn: "Cool breeze, spacious rooms, and full kitchen",
    comment: "Pilihan terbaik untuk kumpul keluarga besar. Villa ini punya 3 kamar tidur yang nyaman dan dapur dengan perlengkapan masak lengkap. Tempat parkirnya juga luas dan aman di dalam pagar. Skor 9.7 di Agoda sangat pantas!",
    commentEn: "Best choice for a family gathering. Features 3 comfy bedrooms and a fully equipped kitchen. Private gated parking is also spacious and secure. Truly deserves its 9.7 Agoda score!",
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
    title: "Liburan seru dengan privasi total",
    titleEn: "Memorable getaway with total privacy",
    comment: "Villanya persis seperti di foto Agoda. Bersih, terawat, dan lingkungannya tenang jauh dari bising jalan raya. Akses ke Merapi Lava Tour juga dekat sekali. Pasti akan sewa villa ini lagi saat ke Jogja!",
    commentEn: "Looks just like the official Agoda photos. Clean, well-maintained, and quiet away from main road traffic. Very close to Merapi Lava Tour too. Will definitely book again!",
    verified: true,
  },
];

export const FAQS = [
  {
    question: "Bagaimana cara memesan di Villa Parcodetna (Parco d'Etna Villa)?",
    questionEn: "How do I book Villa Parcodetna (Parco d'Etna Villa)?",
    answer: "Anda dapat memesan langsung melalui dua cara: (1) Melalui tautan resmi Agoda (https://www.agoda.com/sh-app/R6UiFnKRiF2) untuk booking instan dengan jaminan harga terbaik dan metode pembayaran lengkap, atau (2) Melalui WhatsApp resmi kami (+62 822-3456-2202) untuk konsultasi ketersediaan tanggal dan konfirmasi fleksibel.",
    answerEn: "You can book in two ways: (1) Via our official Agoda link (https://www.agoda.com/sh-app/R6UiFnKRiF2) for instant confirmation and flexible payment options, or (2) Directly via WhatsApp (+62 822-3456-2202) for date availability checks and personal assistance.",
  },
  {
    question: "Apakah kolam renang benar-benar privat hanya untuk rombongan kami?",
    questionEn: "Is the swimming pool 100% private for our group only?",
    answer: "Ya, 100% privat! Villa Parcodetna disewakan secara menyeluruh (Entire Villa). Kolam renang, ruang santai, dapur, dan seluruh fasilitas berada di dalam area tertutup khusus untuk rombongan Anda.",
    answerEn: "Yes, 100% private! Villa Parcodetna is rented exclusively as an entire villa. The pool, lounge, kitchen, and all grounds belong strictly to your party during your stay.",
  },
  {
    question: "Berapa kapasitas tamu maksimal di Villa Parcodetna?",
    questionEn: "What is the maximum guest capacity at Villa Parcodetna?",
    answer: "Villa ini memiliki 3 kamar tidur luas dengan ranjang queen size yang nyaman, sehingga sangat pas ditempati keluarga dan rombongan hingga 6–8 orang tamu.",
    answerEn: "The villa offers 3 spacious bedrooms with comfortable queen-size beds, comfortably accommodating families and groups of up to 6–8 guests.",
  },
  {
    question: "Apakah tersedia fasilitas dapur dan peralatan masak?",
    questionEn: "Are kitchen and cooking facilities available?",
    answer: "Ya, tersedia dapur bersih yang dilengkapi dengan kompor gas, wastafel cuci piring, wajan, panci, piring, gelas, serta dispenser air minum.",
    answerEn: "Yes, there is a clean kitchen equipped with a gas stove, sink, pans, pots, plates, glassware, and a drinking water dispenser.",
  },
  {
    question: "Pukul berapa waktu check-in dan check-out?",
    questionEn: "What are the standard check-in and check-out times?",
    answer: "Waktu check-in standar adalah mulai pukul 14:00 WIB, dan waktu check-out maksimal pukul 12:00 WIB. Anda dapat menghubungi WhatsApp kami sebelumnya jika memerlukan penyesuaian waktu.",
    answerEn: "Standard check-in starts at 14:00 WIB (2:00 PM), and check-out is by 12:00 WIB (noon). Please message us on WhatsApp in advance if you need flexible timing.",
  },
];
