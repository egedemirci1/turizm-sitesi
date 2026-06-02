import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { restaurants, site } from "@/lib/data";

export const metadata = { title: "Restoran & Bar" };

export default function RestoranPage() {
  return (
    <>
      <PageHero
        title="Restoran & Bar"
        subtitle="Eskişehir'in kalbinde bir lezzet yolculuğu"
        image={images.restaurant}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Lezzet Deneyimi"
            description="Özel günlerinizde, keyifli buluşmalarınızda ve iş yemeklerinizde en kaliteli malzemelerle hazırlanan lezzetler sizi bekliyor."
          />
          <div className="mt-16 space-y-20">
            {restaurants.map((r, i) => (
              <div
                key={r.name}
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] photo-frame">
                  <Image src={r.image} alt={r.name} fill className="object-cover" sizes="50vw" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-gold">
                    {r.cuisine}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-teal">{r.name}</h2>
                  <p className="mt-4 text-muted leading-relaxed">{r.description}</p>
                  <p className="mt-4 text-sm text-muted">
                    Kahvaltı: 07:00 – 10:30 · Akşam: 18:00 – 23:00
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 relative aspect-[21/9] photo-frame">
            <Image
              src={images.breakfast}
              alt="Kahvaltı"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <div className="mt-12 text-center">
            <Link
              href={site.reservationUrl}
              className="rounded-sm bg-gold px-8 py-3 font-medium text-white hover:bg-gold-dark"
            >
              Masa Rezervasyonu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
