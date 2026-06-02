/** Yerel görseller — public/images (scripts/download-images.mjs ile güncellenir) */
const img = (name: string) => `/images/${name}.webp`;

export const images = {
  hero: img("hero"),
  hotelExterior: img("hotel-exterior"),
  roomDeluxe: img("room-deluxe"),
  roomGarden: img("room-garden"),
  roomCity: img("room-city"),
  roomSuite: img("room-suite"),
  restaurant: img("restaurant"),
  bar: img("bar"),
  spa: img("spa"),
  fitness: img("fitness"),
  hamam: img("hamam"),
  wedding: img("wedding"),
  meeting: img("meeting"),
  sustainability: img("sustainability"),
  lobby: img("lobby"),
  breakfast: img("breakfast"),
  city: img("city"),
  gallery: [
    img("hero"),
    img("room-suite"),
    img("hamam"),
    img("restaurant"),
    img("meeting"),
    img("wedding"),
    img("room-garden"),
    img("lobby"),
  ],
} as const;
