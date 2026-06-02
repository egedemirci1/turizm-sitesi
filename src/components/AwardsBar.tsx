import { awards } from "@/lib/data";

export function AwardsBar() {
  return (
    <section className="border-y border-cream bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 lg:gap-12">
        {awards.map((award) => (
          <span
            key={award}
            className="text-center text-xs font-semibold uppercase tracking-wider text-teal/70 md:text-sm"
          >
            {award}
          </span>
        ))}
      </div>
    </section>
  );
}
