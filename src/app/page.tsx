import Image from "next/image";
import Link from "next/link";
import { AwardsBar } from "@/components/AwardsBar";
import { HeroContent } from "@/components/HeroContent";
import { HeroScrim } from "@/components/HeroScrim";
import { ImageGallery } from "@/components/ImageGallery";
import { Photo } from "@/components/Photo";
import { RoomCard } from "@/components/RoomCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesGrid } from "@/components/ServicesGrid";
import { images } from "@/lib/images";
import { rooms, site } from "@/lib/data";

export default function HomePage() {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <>
      <section className="relative flex min-h-screen items-center justify-center px-4 pb-6 pt-28 md:px-8">
        <div className="photo-frame absolute inset-x-4 top-24 bottom-6 md:inset-x-8">
          <Image
            src={images.hero}
            alt="Lumeral Otel Antalya — havuz ve deniz manzarası"
            fill
            priority
            className="object-cover saturate-[1.02]"
            sizes="100vw"
          />
          <HeroScrim />
        </div>
        <HeroContent className="mx-4 md:mx-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-light">
            Hoşgeldiniz
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-white md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-2 text-xl text-gold-light md:text-2xl">{site.tagline}</p>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/95">
            Zarif konforu ve sürdürülebilir lüksü bir araya getiren beş yıldızlı
            deneyim. Akdeniz&apos;in turkuaz sularına ve tarihi Kaleiçi&apos;ne yürüyüş
            mesafesinde.
          </p>
          <Link
            href={site.reservationUrl}
            className="mt-10 inline-block rounded-sm bg-gold px-10 py-4 text-lg font-medium text-white shadow-lg transition hover:bg-gold-dark"
          >
            Rezervasyon
          </Link>
        </HeroContent>
      </section>

      <AwardsBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            eyebrow="Keşfedin"
            title={`${site.fullName}'i keşfedin.`}
            description="İhtişamlı odalar, etkileyici Aden Spa, seçkin salonlar ve lüks restoranlarla unutulmaz bir konaklama. Manzaralı odalarda Akdeniz'e davet ediyoruz."
          />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <Photo
              wrapperClassName="aspect-[4/3] w-full"
              src={images.hotelExterior}
              alt="Otel dış görünüm"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div>
              <p className="text-muted leading-relaxed">
                {site.fullName}, Akdeniz kıyısında Kaleiçi ve Konyaaltı Plajı&apos;na
                yakın konumda modern mimari ile doğal güzellikleri buluşturuyor. Ödüllü
                mutfağımız,
                sürdürülebilirlik taahhüdümüz ve kişiselleştirilmiş hizmet anlayışımız
                ile misafirlerimize eşsiz bir deneyim sunuyoruz.
              </p>
              <Link
                href="/odalar"
                className="mt-6 inline-block text-gold underline-offset-4 hover:underline"
              >
                Odaları inceleyin →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading eyebrow="Konaklama" title="Odalar" />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/odalar"
              className="rounded-sm border border-teal px-8 py-3 text-teal transition hover:bg-teal hover:text-white"
            >
              Tüm Odalar
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Photo
              wrapperClassName="aspect-[4/3] w-full lg:order-2"
              src={images.restaurant}
              alt="Restoran"
              fill
              sizes="50vw"
            />
            <div className="lg:order-1">
              <SectionHeading
                align="left"
                eyebrow="Lezzet"
                title="Restoran & Bar"
                description="Antalya'nın eşsiz lezzetleriyle bir yolculuğa çıkın. Türk ve Akdeniz mutfağının en özel seçenekleri usta şeflerimizin dokunuşuyla."
              />
              <Link
                href="/restoran"
                className="mt-6 inline-block rounded-sm bg-teal px-6 py-3 text-white transition hover:bg-teal-light"
              >
                Keşfet
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-teal py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Photo
              wrapperClassName="aspect-[4/3] w-full"
              src={images.spa}
              alt="Spa"
              fill
              sizes="50vw"
            />
            <div className="flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl">Aden SPA</h2>
              <p className="mt-4 text-white/85 leading-relaxed">
                Farkındalık ve iç huzura kavuşacağınız duyusal bir yolculuk. Dinlenme,
                yenilenme ve mutlak huzuru keşfedin.
              </p>
              <Link
                href="/spa"
                className="mt-6 inline-block w-fit rounded-sm bg-gold px-6 py-3 font-medium transition hover:bg-gold-dark"
              >
                Keşfet
              </Link>
            </div>
            <div className="flex flex-col justify-center md:order-3">
              <h2 className="font-serif text-3xl md:text-4xl">Fitness Salonu</h2>
              <p className="mt-4 text-white/85 leading-relaxed">
                Tam donanımlı spor merkezimizde koşu bantları, ağırlık alanı ve yoga
                stüdyosu sizi bekliyor.
              </p>
            </div>
            <Photo
              wrapperClassName="aspect-[4/3] w-full md:order-4"
              src={images.fitness}
              alt="Fitness"
              fill
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <Link
              href="/toplanti"
              className="photo-frame group relative block aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <Image
                src={images.meeting}
                alt="Toplantı"
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-teal/90 to-transparent p-8">
                <h2 className="font-serif text-3xl text-white">Toplantı & Etkinlik</h2>
                <p className="mt-2 text-white/80">Uyum içinde tanışın ve kutlayın</p>
              </div>
            </Link>
            <Link
              href="/dugun"
              className="photo-frame group relative block aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <Image
                src={images.wedding}
                alt="Düğün"
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-teal/90 to-transparent p-8">
                <h2 className="font-serif text-3xl text-white">Özel Düğünler</h2>
                <p className="mt-2 text-white/80">Hayallerinizdeki gün için Lumeral</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <ServicesGrid />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Photo
              wrapperClassName="aspect-[4/3] w-full"
              src={images.sustainability}
              alt="Sürdürülebilirlik"
              fill
              sizes="50vw"
            />
            <div>
              <SectionHeading
                align="left"
                title="Sürdürülebilirlik"
                description="Sürdürülebilirlik yolculuğumuzda ekibimiz, iş ortaklarımız ve misafirlerimizle adımlarımızı hızlandırmak için çalışıyoruz."
              />
              <Link
                href="/surdurulebilirlik"
                className="mt-6 inline-block text-gold underline-offset-4 hover:underline"
              >
                Detaylı Bilgi →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionHeading
        title="Anlarımız"
        description="Lumeral'da yaşanan unutulmaz anlardan kareler"
      />
      <ImageGallery images={[...images.gallery]} />
    </>
  );
}
