import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const outDir = path.join(publicDir, "images");

const mappings = [
  { match: /bir_oday.*Deluxe_Deluxe/i, out: "room-garden" },
  { match: /Deluxe_Deluxe_Pool_View/i, out: "room-pool-view" },
  { match: /Deluxe_French_City/i, out: "room-city" },
  { match: /Deluxe_French_Garden/i, out: "room-deluxe" },
  { match: /Executive_Suite/i, out: "room-suite" },
  { match: /balayi-odasi/i, out: "room-honeymoon" },
];

for (const file of fs.readdirSync(publicDir)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  if (/otel-kapi/i.test(file)) continue;

  const mapping = mappings.find(({ match }) => match.test(file));
  if (!mapping) {
    console.warn(`Atlandı (eşleşme yok): ${file}`);
    continue;
  }

  const input = path.join(publicDir, file);
  const output = path.join(outDir, `${mapping.out}.webp`);
  const meta = await sharp(input).metadata();

  await sharp(input)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(output);

  const size = fs.statSync(output).size;
  console.log(
    `${file} → images/${mapping.out}.webp (${meta.width}x${meta.height} → ${Math.round(size / 1024)} KB)`
  );

  fs.unlinkSync(input);
}
