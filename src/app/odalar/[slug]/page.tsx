import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getRoomBySlug, rooms, site } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  return { title: room?.name ?? "Oda" };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  return (
    <>
      <section className="relative flex min-h-[60vh] items-end px-4 pb-6 pt-28 md:px-8">
        <div className="photo-frame absolute inset-x-4 top-24 bottom-6 md:inset-x-8">
          <Image
            src={room.image}
            alt={room.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-teal/90 via-teal/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 text-white lg:px-8">
          <p className="text-sm uppercase tracking-widest text-gold">{room.category}</p>
          <h1 className="mt-2 font-serif text-4xl md:text-6xl">{room.name}</h1>
          <p className="mt-2 text-lg">
            {room.size} · {room.view}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-teal">Oda Hakkında</h2>
            <p className="mt-4 text-muted leading-relaxed">{room.description}</p>
            <h3 className="mt-10 font-serif text-xl text-teal">Olanaklar</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((item) => (
                <li key={item} className="flex items-center gap-2 text-muted">
                  <Check size={18} className="text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-sm bg-cream p-8">
            <p className="text-sm text-muted">Gecelik başlangıç fiyatı</p>
            <p className="mt-2 font-serif text-4xl text-teal">
              ₺4.500<span className="text-lg text-muted">+</span>
            </p>
            <Link
              href={site.reservationUrl}
              className="mt-6 block w-full rounded-sm bg-gold py-3 text-center font-medium text-white transition hover:bg-gold-dark"
            >
              Rezervasyon Yap
            </Link>
            <Link
              href="/odalar"
              className="mt-4 block text-center text-sm text-teal hover:underline"
            >
              ← Tüm odalar
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
