import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { site } from "@/lib/data";

export const metadata = { title: "Düğün" };

const packages = [
  {
    name: "Silver",
    guests: "50–100",
    features: ["Salon kirası", "Standart menü", "Ses sistemi"],
  },
  {
    name: "Gold",
    guests: "100–200",
    features: ["Premium dekor", "Canlı müzik", "Fotoğraf köşesi", "VIP suite"],
  },
  {
    name: "Platinum",
    guests: "200+",
    features: ["Tam gün organizasyon", "Özel şef menüsü", "Gece konaklama", "Concierge"],
  },
];

export default function DugunPage() {
  return (
    <>
      <PageHero
        title="Özel Düğünler için Lumeral"
        subtitle="Hayatınızdaki en özel günü birlikte kutlayalım"
        image={images.wedding}
        showCta
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Düğün Paketleri"
            description="Düğün, hayatınızdaki en özel anların başlangıcıdır. Hayallerinizdeki düğünü gerçeğe dönüştürmek için deneyimli ekibimiz ve esnek salonlarımız hazır."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-sm border border-cream bg-white p-8 shadow-sm"
              >
                <h3 className="font-serif text-2xl text-teal">{pkg.name}</h3>
                <p className="mt-2 text-sm text-gold">{pkg.guests} misafir</p>
                <ul className="mt-6 space-y-2 text-sm text-muted">
                  {pkg.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[4/3] photo-frame">
              <Image src={images.wedding} alt="Düğün salonu" fill className="object-cover" sizes="50vw" />
            </div>
            <div className="relative aspect-[4/3] photo-frame">
              <Image src={images.weddingDetail} alt="Düğün organizasyonu" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/iletisim"
              className="rounded-sm bg-gold px-8 py-3 font-medium text-white hover:bg-gold-dark"
            >
              Detaylı Bilgi Alın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
