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
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
            <div className="border-b border-cream bg-teal px-6 py-5 text-white md:px-10">
              <h2 className="font-serif text-2xl">Rezervasyon Formu</h2>
              <p className="mt-1 text-sm text-white/80">
                Birkaç dakikada konaklama talebinizi iletin
              </p>
            </div>
            <div className="px-6 py-8 md:px-10 md:py-10">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
