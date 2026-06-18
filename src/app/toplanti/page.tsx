import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";

export const metadata = { title: "Toplantı & Etkinlik" };

const halls = [
  {
    name: "Aden Salon",
    capacity: "120 kişi",
    area: "180 m²",
    setup: "Tiyatro, sınıf, U düzeni",
  },
  {
    name: "Lumeral Boardroom",
    capacity: "24 kişi",
    area: "45 m²",
    setup: "Yönetim kurulu düzeni",
  },
  {
    name: "Garden Terrace",
    capacity: "80 kişi",
    area: "Açık alan",
    setup: "Kokteyl, gala",
  },
];

export default function ToplantiPage() {
  return (
    <>
      <PageHero
        title="Toplantı & Etkinlik"
        subtitle="Uyum içinde tanışın, karşılayın ve kutlayın"
        image={images.meeting}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Salonlarımız"
            description="Kurumsal toplantılardan lansmanlara kadar profesyonel altyapı, yüksek hızlı internet ve teknik destek ekibi."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {halls.map((hall) => (
              <article
                key={hall.name}
                className="rounded-sm bg-white p-8 shadow-md"
              >
                <h3 className="font-serif text-2xl text-teal">{hall.name}</h3>
                <dl className="mt-4 space-y-2 text-sm text-muted">
                  <div>
                    <dt className="inline font-medium text-teal">Kapasite: </dt>
                    <dd className="inline">{hall.capacity}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-teal">Alan: </dt>
                    <dd className="inline">{hall.area}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-teal">Düzen: </dt>
                    <dd className="inline">{hall.setup}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-16 relative aspect-[21/9] photo-frame">
            <Image
              src={images.meeting}
              alt="Toplantı salonu"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-muted">
            <li>✓ Projeksiyon & LED ekran</li>
            <li>✓ Simultane tercüme</li>
            <li>✓ Coffee break menüleri</li>
            <li>✓ Konaklama paketleri</li>
          </ul>
          <div className="mt-10 text-center">
            <Link
              href="/iletisim"
              className="rounded-sm bg-teal px-8 py-3 text-white hover:bg-teal-light"
            >
              Teklif Alın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
