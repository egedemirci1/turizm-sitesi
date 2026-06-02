import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "images");

/** name → { url, maxWidth } */
const assets = [
  {
    name: "hero",
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85",
    maxWidth: 1920,
  },
  {
    name: "hotel-exterior",
    url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "room-deluxe",
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85",
    maxWidth: 900,
  },
  {
    name: "room-garden",
    url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&q=85",
    maxWidth: 900,
  },
  {
    name: "room-city",
    url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&q=85",
    maxWidth: 900,
  },
  {
    name: "room-suite",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=85",
    maxWidth: 900,
  },
  {
    name: "restaurant",
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "bar",
    url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "spa",
    url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "fitness",
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "hamam",
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "wedding",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "meeting",
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "sustainability",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "lobby",
    url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "breakfast",
    url: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=85",
    maxWidth: 1200,
  },
  {
    name: "city",
    url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=85",
    maxWidth: 1200,
  },
];

fs.mkdirSync(outDir, { recursive: true });

async function processAsset({ name, url, maxWidth }) {
  const outPath = path.join(outDir, `${name}.webp`);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${name}: HTTP ${res.status}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buffer).metadata();
  await sharp(buffer)
    .resize(maxWidth, null, {
      withoutEnlargement: true,
      fit: "inside",
    })
    .webp({ quality: 82, effort: 4 })
    .toFile(outPath);
  const stat = fs.statSync(outPath);
  console.log(
    `✓ ${name}.webp (${meta.width}x${meta.height} → max ${maxWidth}, ${(stat.size / 1024).toFixed(0)} KB)`
  );
}

console.log(`Saving to ${outDir}\n`);
for (const asset of assets) {
  await processAsset(asset);
}
console.log("\nDone.");
