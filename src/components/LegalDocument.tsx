import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LegalDocument as LegalDoc } from "@/lib/legal";
import { legalDocuments } from "@/lib/legal";
import { site } from "@/lib/data";

type Props = {
  document: LegalDoc;
};

export function LegalDocumentView({ document: doc }: Props) {
  return (
    <article className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="transition hover:text-teal">
            Ana Sayfa
          </Link>
          <ChevronRight size={14} className="text-gold" />
          <span className="text-teal">Yasal Metinler</span>
          <ChevronRight size={14} className="text-gold" />
          <span>{doc.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-cream bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Yasal Metinler
              </p>
              <ul className="mt-4 space-y-2">
                {legalDocuments.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/yasal/${item.slug}`}
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        item.slug === doc.slug
                          ? "bg-teal text-white"
                          : "text-muted hover:bg-cream hover:text-teal"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div>
            <header className="border-b border-cream pb-8">
              <h1 className="font-serif text-4xl font-light text-teal md:text-5xl">
                {doc.title}
              </h1>
              <p className="mt-4 max-w-2xl text-muted leading-relaxed">{doc.description}</p>
              <p className="mt-4 text-sm text-muted">
                Son güncelleme: <time>{doc.lastUpdated}</time>
              </p>
            </header>

            <div className="prose-legal mt-10 space-y-12">
              {doc.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="font-serif text-2xl text-teal">{section.title}</h2>
                  {section.content?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 text-muted leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-muted">
                      {section.list.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.subsections?.map((sub) => (
                    <div key={sub.title} className="mt-6 rounded-xl bg-cream/60 p-6">
                      <h3 className="font-medium text-teal">{sub.title}</h3>
                      {sub.content.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="mt-3 text-sm text-muted leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {sub.list && (
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                          {sub.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-16 rounded-2xl bg-teal p-8 text-white md:p-10">
              <h2 className="font-serif text-2xl">Sorularınız mı var?</h2>
              <p className="mt-3 text-white/85">
                Bu metinle ilgili talepleriniz için müşteri hizmetlerimizle iletişime
                geçebilirsiniz.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-lg bg-gold px-6 py-3 text-sm font-medium transition hover:bg-gold-dark"
                >
                  {site.email}
                </a>
                <Link
                  href="/iletisim"
                  className="rounded-lg border border-white/40 px-6 py-3 text-sm transition hover:border-white"
                >
                  İletişim Formu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
