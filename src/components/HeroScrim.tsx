/** Hero görselleri üzerinde metin okunabilirliği için katmanlı scrim */
export function HeroScrim() {
  return (
    <>
      {/* Görseli hafif koyulaştır */}
      <div className="absolute inset-0 bg-black/25" aria-hidden />
      {/* Metin bölgesinde radyal koyu alan */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_42%,rgba(30,61,58,0.92)_0%,rgba(30,61,58,0.55)_48%,rgba(0,0,0,0.35)_100%)]"
        aria-hidden
      />
      {/* Üst ve alt kenar geçişleri */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-teal/80 via-transparent to-teal/90"
        aria-hidden
      />
    </>
  );
}
