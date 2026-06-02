import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/types";
import { site } from "@/lib/data";

export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="photo-frame group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
      <div className="relative aspect-[4/3]">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">
          {room.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-teal">{room.name}</h3>
        <p className="mt-1 text-sm text-muted">{room.size}</p>
        <p className="mt-1 text-sm font-medium text-teal">{room.view}</p>
        <p className="mt-3 line-clamp-2 text-sm text-muted">{room.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/odalar/${room.slug}`}
            className="rounded-sm border border-teal px-4 py-2 text-sm text-teal transition hover:bg-teal hover:text-white"
          >
            Oda Detayı
          </Link>
          <Link
            href={site.reservationUrl}
            className="rounded-sm bg-gold px-4 py-2 text-sm font-medium text-white transition hover:bg-gold-dark"
          >
            Rezervasyon
          </Link>
        </div>
      </div>
    </article>
  );
}
