/**
 * Shrinks oversized partner-conference images in public/conferences in place: anything wider or taller
 * than 1800px is resized, and large files are recompressed. File names and formats stay the same, so no
 * paths change. Safe to re-run (already small files are skipped).
 *
 *   node scripts/optimize-conference-images.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "conferences");
const MAX = 1800;
const MIN_BYTES = 400 * 1024;

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

let before = 0;
let after = 0;
for (const file of walk(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;
  const size = statSync(file).size;
  if (size < MIN_BYTES) continue;
  const input = readFileSync(file);
  let img = sharp(input).rotate().resize(MAX, MAX, { fit: "inside", withoutEnlargement: true });
  img = ext === ".png" ? img.png({ compressionLevel: 9, palette: true, quality: 85 }) : ext === ".webp" ? img.webp({ quality: 80 }) : img.jpeg({ quality: 80, mozjpeg: true });
  const out = await img.toBuffer();
  if (out.length < size) {
    writeFileSync(file, out);
    before += size;
    after += out.length;
  }
}
console.log(`Shrunk images from ${(before / 1048576).toFixed(1)} MB to ${(after / 1048576).toFixed(1)} MB.`);
