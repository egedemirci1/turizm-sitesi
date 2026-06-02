import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-20 text-center">
      <h1 className="font-serif text-6xl text-teal">404</h1>
      <p className="mt-4 text-muted">Aradığınız sayfa bulunamadı.</p>
      <Link
        href="/"
        className="mt-8 rounded-sm bg-gold px-6 py-3 text-white hover:bg-gold-dark"
      >
        Ana Sayfaya Dön
      </Link>
    </section>
  );
}
