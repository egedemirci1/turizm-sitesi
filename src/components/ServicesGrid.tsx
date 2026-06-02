import {
  Baby,
  Car,
  ConciergeBell,
  Flower2,
  Key,
  Map,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { services } from "@/lib/data";

const iconMap = {
  car: Car,
  key: Key,
  map: Map,
  flower: Flower2,
  zap: Zap,
  shopping: ShoppingBag,
  baby: Baby,
  concierge: ConciergeBell,
} as const;

export function ServicesGrid() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="text-center font-serif text-3xl text-teal md:text-4xl">
          Servisler & Hizmetler
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">
          Konaklama konforunuz için hizmetlerimiz
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? ConciergeBell;
            return (
              <li
                key={service.title}
                className="flex items-center gap-4 rounded-sm bg-white p-5 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                  <Icon size={22} />
                </span>
                <span className="text-sm font-medium text-teal">{service.title}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
