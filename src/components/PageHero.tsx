import Image from "next/image";
import Link from "next/link";
import { HeroContent } from "@/components/HeroContent";
import { HeroScrim } from "@/components/HeroScrim";
import { site } from "@/lib/data";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  showCta?: boolean;
};

export function PageHero({
  title,
  subtitle,
  image,
  showCta = false,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[50vh] items-center justify-center px-4 pb-6 pt-28 md:px-8">
      <div className="photo-frame absolute inset-x-4 top-24 bottom-6 md:inset-x-8">
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover brightness-[0.92] saturate-[0.95]"
          sizes="100vw"
        />
        <HeroScrim />
      </div>
      <HeroContent className="mx-4 md:mx-8">
        <h1 className="font-serif text-4xl font-light text-white md:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-lg leading-relaxed text-white/95 md:text-xl">{subtitle}</p>
        )}
        {showCta && (
          <Link
            href={site.reservationUrl}
            className="mt-8 inline-block rounded-sm bg-gold px-8 py-3 font-medium text-white shadow-lg transition hover:bg-gold-dark"
          >
            Rezervasyon
          </Link>
        )}
      </HeroContent>
    </section>
  );
}
