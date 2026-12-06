/**
 * Reads each partner conference's logo (falling back to its hero photo) and writes its two main brand
 * colours to lib/data/{magnus,precision}/brand-colors.json. The site builds each conference's theme from them.
 * Colours already in a file (e.g. hand-tuned) are kept; delete an entry to re-extract it.
 *
 *   node scripts/extract-brand-colors.mjs
 *
 * Re-run after the logos change. Edit the JSON by hand to override a colour.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIRS = ["lib/data/magnus", "lib/data/precision"].map((d) => join(ROOT, d));

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
const hex = ([r, g, b]) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const hueDist = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

/** The colourful pixels of an image, grouped into buckets and ranked by how much of the image they cover. */
async function palette(file) {
  const { data, info } = await sharp(join(ROOT, "public", file)).resize(96, 96, { fit: "inside" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const buckets = new Map();
  for (let i = 0; i < data.length; i += info.channels) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a < 160) continue;
    const [h, s, l] = rgbToHsl(r, g, b);
    if (s < 0.3 || l < 0.12 || l > 0.88) continue; // skip greys, near-black and near-white
    const key = `${Math.round(h / 15)}-${Math.round(l * 5)}`;
    const e = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    e.n++; e.r += r; e.g += g; e.b += b;
    buckets.set(key, e);
  }
  return [...buckets.values()]
    .map((e) => {
      const rgb = [e.r / e.n, e.g / e.n, e.b / e.n];
      const [h, s, l] = rgbToHsl(...rgb);
      return { rgb, h, s, l, score: e.n * (0.5 + s) };
    })
    .sort((a, b) => b.score - a.score);
}

for (const DATA of DATA_DIRS) {
const out = {};
for (const file of readdirSync(DATA).filter((f) => /^batch-\d+\.json$/.test(f)).sort()) {
  for (const c of JSON.parse(readFileSync(join(DATA, file), "utf8"))) {
    let colours = [];
    // A logo shared by the whole organiser (e.g. companylogo) says nothing about this conference.
    for (const src of [/companylogo/i.test(c.logo ?? "") ? "" : c.logo, c.heroImage]) {
      if (!src || colours.length >= 2) continue;
      try {
        const p = await palette(src);
        if (!colours.length && p[0]) colours.push(p[0]);
        const second = p.find((x) => colours.every((y) => hueDist(x.h, y.h) > 35));
        if (colours.length === 1 && second) colours.push(second);
      } catch (err) {
        console.warn(`  ! ${c.slug}: ${src} (${err.message})`);
      }
    }
    out[c.slug] = { primary: colours[0] ? hex(colours[0].rgb) : "", accent: colours[1] ? hex(colours[1].rgb) : "" };
    console.log(c.slug.padEnd(32), out[c.slug].primary, out[c.slug].accent);
  }
}
// Hand-edited files keep their colours: only conferences missing from the file are added.
const target = join(DATA, "brand-colors.json");
let existing = {};
try {
  existing = JSON.parse(readFileSync(target, "utf8"));
} catch {
  // no file yet
}
writeFileSync(target, JSON.stringify({ ...out, ...existing }, null, 2) + "\n");
}
