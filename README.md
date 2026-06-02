# Lumera Otel Eskişehir

Lumera Otel Eskişehir için hazırlanmış Next.js frontend projesi.

## Özellikler

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Tam responsive navigasyon ve mobil menü
- Sayfalar: Ana sayfa, Odalar, Oda detay, Restoran, Spa, Düğün, Toplantı, Sürdürülebilirlik, İletişim, Rezervasyon
- Çalışan rezervasyon ve iletişim formları
- Görseller `public/images` altında yerel WebP dosyaları (Unsplash bağımlılığı yok)

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Görselleri yeniden indirme

Kaynak URL'lerden WebP olarak optimize edip `public/images` klasörüne yazar:

```bash
npm run images:sync
```

## Production build

```bash
npm run build
npm start
```
