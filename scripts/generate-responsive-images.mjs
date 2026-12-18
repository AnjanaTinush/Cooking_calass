import { createHash } from "node:crypto";
import { readdir, readFile, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const widths = [96, 192, 320, 480, 640, 800, 1000, 1280, 1600];
const publicDir = path.resolve("public");
const responsiveDir = path.join(publicDir, "images", "responsive");

async function imageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory() && file !== responsiveDir) {
      files.push(...await imageFiles(file));
    } else if (entry.isFile() && entry.name.endsWith(".webp")) {
      files.push(file);
    }
  }
  return files;
}

await mkdir(responsiveDir, { recursive: true });
const sources = [...await imageFiles(path.join(publicDir, "images")), path.join(publicDir, "logo.webp")].sort();
const manifest = {};

for (const source of sources) {
  const original = await readFile(source);
  const { width } = await sharp(original).metadata();
  if (!width) throw new Error(`Image has no intrinsic width: ${source}`);
  const hash = createHash("sha256").update(original).update("webp-quality-76-v1").digest("hex").slice(0, 12);
  const url = `/${path.relative(publicDir, source).split(path.sep).join("/")}`;
  const variantWidths = widths.filter((size) => size < width);
  manifest[url] = { width, hash, variantWidths };

  for (const size of variantWidths) {
    const destination = path.join(responsiveDir, `${hash}-${size}.webp`);
    if (await stat(destination).then(() => true, () => false)) continue;
    await sharp(original).resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 76, effort: 5 }).toFile(destination);
  }
}

await writeFile("src/data/responsive-images.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Prepared responsive WebP variants for ${sources.length} images.`);
