import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { images } from "@/lib/images";
import { site } from "@/lib/data";

export const metadata = { title: "İletişim" };

export default function IletisimPage() {
  return (
    <>
      <PageHero title="İletişim" subtitle="Sorularınız için yanınızdayız" image={images.lobby} />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl text-teal">Bize Ulaşın</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <MapPin className="shrink-0 text-gold" />
                <span className="text-muted">{site.address}</span>
              </li>
              <li className="flex gap-4">
                <Phone className="shrink-0 text-gold" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-muted hover:text-teal">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Mail className="shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="text-muted hover:text-teal">
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="photo-frame mt-10 aspect-video bg-cream">
              <iframe
                title="Lumera Otel konum"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24476.5!2d30.52!3d39.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ1JzM2LjAiTiAzMMKwMzEnMTIuMCJF!5e0!3m2!1str!2str!4v1"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="rounded-sm bg-white p-8 shadow-md">
            <h2 className="font-serif text-2xl text-teal">Mesaj Gönderin</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
