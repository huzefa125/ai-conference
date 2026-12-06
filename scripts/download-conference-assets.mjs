/**
 * Downloads every image and PDF referenced by the partner conference data (lib/data/{magnus,precision}/batch-*.json)
 * into public/conferences/<slug>/ and rewrites the JSON to the local paths, so the site never depends on
 * another server being up.
 *
 *   node scripts/download-conference-assets.mjs
 *
 * Safe to re-run: files already downloaded are skipped, and local paths are left as they are.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIRS = ["lib/data/magnus", "lib/data/precision"].map((d) => join(ROOT, d));
const PUBLIC = join(ROOT, "public");

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif", "image/svg+xml": ".svg", "image/avif": ".avif" };
const MAX_BYTES = 40 * 1024 * 1024;

const slugify = (s) => s.toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80) || "file";

/** Downloads one URL into public/conferences/<slug>/<folder>/ and returns the site path, or null on failure. */
async function download(url, slug, folder, kind) {
  if (!url || !/^https?:\/\//.test(url)) return url;
  const clean = new URL(url);
  const base = slugify(decodeURIComponent(clean.pathname.split("/").pop() || "file"));
  // A short hash keeps names unique when two URLs share a file name.
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 6);
  const dir = join(PUBLIC, "conferences", slug, folder);
  mkdirSync(dir, { recursive: true });
  const existing = readdirSync(dir).find((f) => f.startsWith(`${base}-${hash}.`));
  if (existing) return `/conferences/${slug}/${folder}/${existing}`;

  try {
    const res = await fetch(url, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (asset mirror)" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    let ext;
    if (kind === "pdf") {
      // A web page rather than a PDF (e.g. a past-conferences page): keep it as a plain link.
      if (type.startsWith("text/html")) return url;
      if (type !== "application/pdf" && type !== "application/octet-stream") throw new Error(`not a PDF (${type})`);
      ext = ".pdf";
    } else {
      ext = IMAGE_TYPES[type];
      if (!ext) throw new Error(`not an image (${type})`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > MAX_BYTES) throw new Error(`too large (${buf.length} bytes)`);
    if (kind === "pdf" && buf.subarray(0, 4).toString() !== "%PDF") throw new Error("file is not a PDF");
    const name = `${base}-${hash}${ext}`;
    writeFileSync(join(dir, name), buf);
    return `/conferences/${slug}/${folder}/${name}`;
  } catch (err) {
    console.warn(`  ! ${slug}: could not download ${url} (${err.message})`);
    return null;
  }
}

/** Runs tasks a few at a time so we don't hammer the source server. */
async function pool(tasks, size = 6) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < tasks.length) {
        const n = i++;
        out[n] = await tasks[n]();
      }
    }),
  );
  return out;
}

let ok = 0;
let failed = 0;
const files = DATA_DIRS.flatMap((dir) =>
  readdirSync(dir)
    .filter((f) => /^batch-\d+\.json$/.test(f))
    .sort()
    .map((f) => join(dir, f)),
);
for (const path of files) {
  const confs = JSON.parse(readFileSync(path, "utf8"));
  for (const c of confs) {
    console.log(`${c.slug}`);
    const jobs = [];
    const img = (obj, key, folder) => jobs.push(async () => {
      const local = await download(obj[key], c.slug, folder, "image");
      if (local === null) failed++;
      else if (local !== obj[key]) ok++;
      // On failure keep the original URL so a re-run can retry it (the run reports it as failed).
      obj[key] = local ?? obj[key];
    });
    const pdf = (obj, key) => jobs.push(async () => {
      const local = await download(obj[key], c.slug, "pdf", "pdf");
      if (local === null) failed++;
      else if (local !== obj[key]) ok++;
      obj[key] = local ?? obj[key];
    });

    img(c, "heroImage", "images");
    img(c, "logo", "images");
    for (const p of [...(c.speakers ?? []), ...(c.committee ?? [])]) img(p, "photo", "people");
    for (const g of c.gallery ?? []) img(g, "url", "gallery");
    for (const d of c.downloads ?? []) {
      img(d, "cover", "pdf");
      pdf(d, "url");
    }
    await pool(jobs);
  }
  writeFileSync(path, JSON.stringify(confs));
}
console.log(`Done: ${ok} files downloaded, ${failed} failed.${failed ? " Run again to retry the failed ones." : ""}`);
if (!existsSync(join(PUBLIC, "conferences"))) process.exit(1);
