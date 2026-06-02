import { ReservationForm } from "@/components/ReservationForm";
import { PageHero } from "@/components/PageHero";
import { images } from "@/lib/images";

export const metadata = { title: "Rezervasyon" };

export default function RezervasyonPage() {
  return (
    <>
      <PageHero
        title="Online Rezervasyon"
        subtitle="Konaklama talebinizi birkaç adımda iletin"
        image={images.roomDeluxe}
      />
      <section className="py-20">
        <div className="mx-auto max-w-3xl rounded-sm bg-white px-4 py-10 shadow-lg lg:px-12">
          <ReservationForm />
        </div>
      </section>
    </>
  );
}
