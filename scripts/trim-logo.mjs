import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const source = path.join(root, "public", "logo.png");
const outputs = [
  path.join(root, "public", "logo.png"),
  path.join(root, "src", "app", "icon.png"),
];

/** Siyah arka planda altın logonun sınırlarını bul */
async function findContentBounds(inputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const luminanceThreshold = 35;

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum > luminanceThreshold) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  if (maxX < minX) {
    throw new Error("Logo içeriği bulunamadı");
  }

  return { minX, minY, maxX, maxY, width, height };
}

const before = await sharp(source).metadata();
const bounds = await findContentBounds(source);

const padX = 4;
const padY = 4;

const left = Math.max(0, bounds.minX - padX);
const top = Math.max(0, bounds.minY - padY);
const cropWidth = Math.min(
  bounds.width - left,
  bounds.maxX - bounds.minX + 1 + padX * 2
);
const cropHeight = Math.min(
  bounds.height - top,
  bounds.maxY - bounds.minY + 1 + padY * 2
);

const cropped = await sharp(source)
  .extract({ left, top, width: cropWidth, height: cropHeight })
  .png({ compressionLevel: 9 })
  .toBuffer();

const after = await sharp(cropped).metadata();

for (const out of outputs) {
  await sharp(cropped).toFile(out);
}

const metaPath = path.join(root, "src", "lib", "logo-meta.json");
fs.writeFileSync(
  metaPath,
  JSON.stringify({ width: after.width, height: after.height }, null, 2)
);

console.log(
  `Önce: ${before.width}x${before.height} → Sonra: ${after.width}x${after.height}`
);
console.log(`Güncellendi: ${outputs.join(", ")}`);
