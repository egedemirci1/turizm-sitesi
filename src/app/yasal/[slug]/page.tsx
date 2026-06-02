import { notFound } from "next/navigation";
import { LegalDocumentView } from "@/components/LegalDocument";
import { getLegalDocument, legalDocuments } from "@/lib/legal";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return legalDocuments.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return { title: "Yasal Metin" };
  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) notFound();

  return (
    <>
      <div className="border-b border-cream bg-cream/50 pt-28 pb-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Yasal Bilgilendirme
          </p>
        </div>
      </div>
      <LegalDocumentView document={doc} />
    </>
  );
}
