import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { sustainabilityPoints } from "@/lib/data";

export const metadata = { title: "Sürdürülebilirlik" };

export default function SurdurulebilirlikPage() {
  return (
    <>
      <PageHero
        title="Sürdürülebilirlik"
        subtitle="Gelecek nesiller için sorumlu lüks"
        image={images.sustainability}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                title="Yeşil Taahhüdümüz"
                description="Sürdürülebilirlik yolculuğumuzda umut ve heyecanla adım attığımız bu yolda, tüm ekibimiz ve misafirlerimizle birlikte adımlarımızı hızlandırmak için çalışıyoruz."
              />
              <ul className="mt-8 space-y-4">
                {sustainabilityPoints.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 rounded-sm bg-cream px-4 py-3 text-teal"
                  >
                    <span className="text-gold">✦</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[3/4] photo-frame">
              <Image
                src={images.sustainabilityPool}
                alt="Havuz başı geri dönüşüm istasyonları"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {[
              { label: "Enerji tasarrufu", value: "%32" },
              { label: "Geri dönüşüm", value: "%78" },
              { label: "Yerel tedarik", value: "%65" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-sm bg-teal p-8 text-center text-white"
              >
                <p className="font-serif text-4xl text-gold">{stat.value}</p>
                <p className="mt-2 text-sm text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
