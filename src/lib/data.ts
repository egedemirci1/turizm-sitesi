import { images } from "./images";
import type { NavItem, Room, Service } from "./types";

export const site = {
  name: "Lumeral Otel",
  tagline: "Antalya",
  fullName: "Lumeral Otel Antalya",
  description:
    "Akdeniz'in incisinde zarif konforu ve sürdürülebilir lüksü bir araya getiren beş yıldızlı konaklama deneyimi.",
  phone: "0 242 000 00 00",
  email: "info@lumeralotel.com",
  address:
    "Güzeloba Mahallesi, Lara Caddesi No: 142, 07230 Muratpaşa / Antalya",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31935.8!2d30.7133!3d36.8969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c39aaeddadadc1%3A0x95c69f762f4e9e4!2sAntalya!5e0!3m2!1str!2str!4v1",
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
    view: "Deniz manzarası",
    description:
      "Deniz manzaralı odamızda Akdeniz'in turkuaz sularını izleyin. İş ve sahil gezileri için ideal.",
    image: images.roomCity,
    amenities: ["King yatak", "Deniz manzarası", "Çalışma masası", "Smart TV"],
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    category: "Suite",
    size: "65 m²",
    view: "Panoramik deniz",
    description:
      "Ayrı oturma odası, jakuzi ve butler hizmetiyle üst düzey konaklama.",
    image: images.roomSuite,
    amenities: ["Jakuzi", "Butler", "Lounge erişimi", "Ücretsiz kahvaltı"],
  },
  {
    slug: "honeymoon-suite",
    name: "Honeymoon Suite",
    category: "Suite",
    size: "75 m²",
    view: "Panoramik deniz ve dağ manzarası",
    description:
      "Unutulmaz bir başlangıç için tasarlanan balayı süitimizde romantizm ve lüks bir arada. Panoramik manzaralı özel balkon, oda içi ve balkon jakuzisi, şampanya servisi ve size özel romantik konsept sizi bekliyor.",
    image: images.roomHoneymoon,
    amenities: [
      "King yatak",
      "Çift jakuzi",
      "Şampanya ikramı",
      "Özel balkon",
      "Romantik konsept",
    ],
  },
  {
    slug: "deluxe-pool-view",
    name: "Deluxe Pool View",
    category: "Deluxe",
    size: "38 m²",
    view: "Havuz manzarası",
    description:
      "Havuz ve palmiye bahçesine bakan özel balkonlu odamızda Akdeniz güneşinin keyfini çıkarın. Premium yatak takımı, rain shower ve gün batımı manzarası.",
    image: images.roomPoolView,
    amenities: ["King yatak", "Havuz manzarası", "Özel balkon", "Nespresso"],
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
    cuisine: "Türk & Akdeniz Mutfağı",
    description:
      "Usta şeflerimizin imzasını taşıyan menüde Akdeniz'in taze ürünleri, mevsimsel lezzetler ve şarap eşleştirmeleri.",
    image: images.restaurant,
  },
  {
    name: "Lumeral Bar",
    cuisine: "Kokteyl & Atıştırmalık",
    description:
      "Akşam saatlerinde deniz manzarası eşliğinde canlı müzik, özel kokteyller ve tapas.",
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
