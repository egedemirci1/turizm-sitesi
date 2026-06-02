import { images } from "./images";
import type { NavItem, Room, Service } from "./types";

export const site = {
  name: "Lumera Otel",
  tagline: "Eskişehir",
  fullName: "Lumera Otel Eskişehir",
  description:
    "Zarif konforu ve sürdürülebilir lüksü bir araya getiren beş yıldızlı konaklama deneyimi.",
  phone: "0 222 000 00 00",
  email: "info@lumeraotel.com",
  address:
    "Dede Mahallesi, Haktanır Sokak No:4 Bademlik, 26030 Odunpazarı / Eskişehir",
  reservationUrl: "/rezervasyon",
  social: {
    instagram: "https://www.instagram.com",
    whatsapp: "https://wa.me/905321456789",
    facebook: "https://www.facebook.com",
  },
} as const;

export const navigation: NavItem[] = [
  { label: "Odalar", href: "/odalar" },
  { label: "Restoran & Bar", href: "/restoran" },
  { label: "Spa & Sağlık", href: "/spa" },
  { label: "Düğün", href: "/dugun" },
  { label: "Toplantı & Etkinlik", href: "/toplanti" },
  { label: "Sürdürülebilirlik", href: "/surdurulebilirlik" },
  { label: "İletişim", href: "/iletisim" },
];

export const awards = [
  "TripAdvisor Travellers' Choice",
  "Yeşil Otel Sertifikası",
  "Güvenli Turizm",
  "İyi Tasarım Ödülü",
  "Green Globe",
  "LEED Gold",
];

export const rooms: Room[] = [
  {
    slug: "deluxe-twin-garden",
    name: "Deluxe Twin Garden",
    category: "Deluxe",
    size: "35 m²",
    view: "Çift bahçe manzarası",
    description:
      "Çift bahçe manzaralı odamızda gerçek bir rahatlama deneyimi yaşayın. Premium yatak takımı, çalışma alanı ve akıllı oda kontrolü.",
    image: images.roomGarden,
    amenities: ["King/Twin yatak", "Bahçe manzarası", "Rain shower", "Minibar"],
  },
  {
    slug: "deluxe-french-garden",
    name: "Deluxe French Garden",
    category: "Deluxe",
    size: "35 m²",
    view: "Bahçe manzarası",
    description:
      "Bahçe manzaralı odamızda huzur ve konfor bir arada. Fransız pencereleri ve özel oturma köşesi.",
    image: images.roomDeluxe,
    amenities: ["Queen yatak", "Bahçe balkonu", "Nespresso", "Bornoz seti"],
  },
  {
    slug: "deluxe-french-city",
    name: "Deluxe French City",
    category: "Deluxe",
    size: "35 m²",
    view: "Şehir manzarası",
    description:
      "Şehir manzaralı odamızda Eskişehir'in ışıklarını izleyin. İş ve şehir gezileri için ideal.",
    image: images.roomCity,
    amenities: ["King yatak", "Şehir manzarası", "Çalışma masası", "Smart TV"],
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    category: "Suite",
    size: "65 m²",
    view: "Panoramik şehir",
    description:
      "Ayrı oturma odası, jakuzi ve butler hizmetiyle üst düzey konaklama.",
    image: images.roomSuite,
    amenities: ["Jakuzi", "Butler", "Lounge erişimi", "Ücretsiz kahvaltı"],
  },
  {
    slug: "corner-suite",
    name: "Corner Suite",
    category: "Suite",
    size: "72 m²",
    view: "Köşe panoramik",
    description:
      "Geniş köşe süitimiz toplantı ve özel kutlamalar için mükemmel bir seçenek.",
    image: images.lobby,
    amenities: ["2 oda", "Yemek alanı", "VIP check-in", "Geç çıkış"],
  },
];

export const services: Service[] = [
  { title: "Transfer Hizmeti", icon: "car" },
  { title: "Araç Kiralama", icon: "key" },
  { title: "Tur Hizmeti", icon: "map" },
  { title: "Çiçek Siparişi", icon: "flower" },
  { title: "Elektrikli Şarj İstasyonu", icon: "zap" },
  { title: "Market", icon: "shopping" },
  { title: "MiniGO Çocuk Oyun Alanı", icon: "baby" },
  { title: "7/24 Concierge", icon: "concierge" },
];

export const restaurants = [
  {
    name: "Aden Restaurant",
    cuisine: "Türk & Dünya Mutfağı",
    description:
      "Usta şeflerimizin imzasını taşıyan menüde mevsimsel ürünler ve şarap eşleştirmeleri.",
    image: images.restaurant,
  },
  {
    name: "Lumera Bar",
    cuisine: "Kokteyl & Atıştırmalık",
    description:
      "Akşam saatlerinde canlı müzik eşliğinde özel kokteyller ve tapas.",
    image: images.bar,
  },
];

export const spaFeatures = [
  {
    title: "Aden SPA",
    description:
      "Farkındalık ve iç huzura kavuşacağınız duyusal bir yolculuk. Masaj, hamam ve aromaterapi ritüelleri.",
    image: images.spa,
  },
  {
    title: "Fitness Salonu",
    description:
      "Koşu bantları, kondisyon bisikletleri, ağırlık alanı ve yoga stüdyosu ile tam donanımlı spor merkezi.",
    image: images.fitness,
  },
  {
    title: "Geleneksel Hamam",
    description:
      "Osmanlı hamam kültürünü modern spa anlayışıyla buluşturan özel alanımız.",
    image: images.hamam,
  },
];

export const sustainabilityPoints = [
  "Enerji verimli aydınlatma ve ısıtma sistemleri",
  "Yerel üreticilerden sürdürülebilir tedarik",
  "Tek kullanımlık plastik azaltma programı",
  "Su tasarrufu ve gri su geri dönüşümü",
  "Çalışan ve topluluk odaklı sosyal sorumluluk",
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}
