// Encode photographs once during deployment. No runtime optimizer or API is required.
import { mkdir, readFile, readdir, stat, copyFile } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";

const pages = (await readdir("out", { recursive: true })).filter(p => p.endsWith(".html"));
const variants = new Set();
for (const page of pages) {
  const html = await readFile("out/" + page, "utf8");
  for (const url of html.match(/\/responsive\/images\/[\w./-]+\.\d+\.webp/g) || []) variants.add(url);
}
if (!variants.size) throw Error("Missing responsive images in the static export");
const originals = new Map();
let bytes = 0;
for (const url of [...variants].sort()) {
  const [, src, size] = url.match(/^\/responsive(\/images\/[\w./-]+)\.(\d+)\.webp$/);
  if (src.includes("..")) throw Error("Invalid image path");
  const source = "public" + src;
  const target = "out" + url;
  await mkdir(dirname(target), { recursive: true });
  let original = originals.get(source);
  if (!original) {
    const { width, height, orientation } = await sharp(source).metadata();
    original = { width: orientation >= 5 ? height : width, full: null };
    originals.set(source, original);
  }
  if (+size >= original.width && original.full) {
    await copyFile(original.full, target);
  } else {
    await sharp(source)
      .rotate()
      .resize({ width: +size, withoutEnlargement: true })
      .webp({ quality: src.endsWith("/logo.png") ? 88 : 79, effort: 4 })
      .toFile(target);
    if (+size >= original.width) original.full = target;
  }
  bytes += (await stat(target)).size;
}

const home = await readFile("out/index.html", "utf8");
const img = (home.match(/<img\b[^>]*>/gi) || []).find(tag => /fetchpriority="high"/i.test(tag) && tag.includes("/logo.png.")) || "";
if (!/fetchpriority="high"/i.test(img) || !img.includes("/responsive/images/logo.png.") ||
    !/loading="eager"/i.test(img) || !home.includes('aria-label="Open menu"') ||
    /<video\b/i.test(home) || !home.includes("https://book.peek.com/")) {
  throw Error("Home page check failed. Verify menu, video, logo priority and reservations before publishing.");
}
console.log("Exported", variants.size, "WebPs from", originals.size, "images,", bytes, "bytes total.");
