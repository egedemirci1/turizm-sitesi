import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { spaFeatures } from "@/lib/data";

export const metadata = { title: "Spa & Sağlık" };

const treatments = [
  { name: "İsveç Masajı", duration: "50 dk", price: "₺2.800" },
  { name: "Aromaterapi", duration: "60 dk", price: "₺3.200" },
  { name: "Geleneksel Hamam", duration: "90 dk", price: "₺4.500" },
  { name: "Yüz Bakımı", duration: "45 dk", price: "₺2.400" },
];

export default function SpaPage() {
  return (
    <>
      <PageHero
        title="Spa & Sağlık"
        subtitle="Bedeniniz ve zihniniz için yenilenme"
        image={images.spa}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {spaFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className={`mb-20 grid items-center gap-10 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] photo-frame">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
              <div>
                <h2 className="font-serif text-3xl text-teal">{feature.title}</h2>
                <p className="mt-4 text-muted leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}

          <SectionHeading title="Tedavi Menüsü" />
          <div className="mt-10 overflow-hidden rounded-xl border border-cream bg-white">
            <table className="w-full text-left">
              <thead className="bg-teal text-white">
                <tr>
                  <th className="px-6 py-4 text-sm font-medium">Tedavi</th>
                  <th className="px-6 py-4 text-sm font-medium">Süre</th>
                  <th className="px-6 py-4 text-sm font-medium">Fiyat</th>
                </tr>
              </thead>
              <tbody>
                {treatments.map((t) => (
                  <tr key={t.name} className="border-t border-cream">
                    <td className="px-6 py-4 text-teal">{t.name}</td>
                    <td className="px-6 py-4 text-muted">{t.duration}</td>
                    <td className="px-6 py-4 font-medium text-gold">{t.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/iletisim"
              className="rounded-sm bg-teal px-8 py-3 text-white hover:bg-teal-light"
            >
              Randevu İçin İletişim
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
