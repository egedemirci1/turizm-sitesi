/** Hero görselleri üzerinde metin okunabilirliği için hafif scrim */
export function HeroScrim() {
  return (
    <>
      <div className="absolute inset-0 bg-black/10" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(30,61,58,0.5)_0%,rgba(30,61,58,0.2)_50%,transparent_100%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-teal/35 via-transparent to-teal/45"
        aria-hidden
      />
    </>
  );
}
