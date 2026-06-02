import { PageHero } from "@/components/PageHero";
import { RoomCard } from "@/components/RoomCard";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { rooms } from "@/lib/data";

export const metadata = {
  title: "Odalar",
};

export default function OdalarPage() {
  return (
    <>
      <PageHero
        title="Odalar & Süitler"
        subtitle="Her detayı düşünülmüş konfor ve zarafet"
        image={images.roomDeluxe}
        showCta
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Konforun Her Detayı"
            description="Deluxe odalardan executive süitlere kadar geniş yelpazemizde size en uygun konaklamayı seçin."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
