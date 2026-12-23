// Image optimization pass run automatically before every build (prebuild).
// Walks public/images/**, skips files under 250 KB, otherwise resizes to a
// max width of 1600px and recompresses: JPEG via mozjpeg q82, PNG kept as a
// palette PNG when it has an alpha channel, otherwise flattened to JPEG.
//
// Then, for every photo:
// - removes the metadata (GPS position of the client's home, date, phone model);
// - writes lighter WebP versions in several widths to public/images/_web/, listed in
//   app/lib/images.json, so each screen downloads the smallest one that fits
//   (see app/components/Photo.tsx). Both are regenerated at every build.
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "images");
const MIN_SIZE_BYTES = 250 * 1024; // skip anything smaller than 250 KB
const MAX_WIDTH = 1600;

const WEB_DIR = path.join(IMAGES_DIR, "_web");
const MANIFEST = path.join(ROOT, "app", "lib", "images.json");
const WIDTHS = [200, 400, 640, 900, 1200, 1600];

const EXTS = new Set([".jpg", ".jpeg", ".png"]);

async function walk(dir) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (full === WEB_DIR) continue;
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

async function optimize(file) {
  const stat = await fs.stat(file);
  // Bannière d'accueil (hero-*) : gardée en pleine qualité, déjà optimisée à la main.
  if (path.basename(file).startsWith("hero")) {
    return { file, skipped: true };
  }
  if (stat.size < MIN_SIZE_BYTES) {
    return { file, skipped: true };
  }

  const ext = path.extname(file).toLowerCase();
  const input = await fs.readFile(file);
  const image = sharp(input);
  const meta = await image.metadata();

  const pipeline = image.rotate();
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  let output;
  let outFile = file;
  const hasAlpha = Boolean(meta.hasAlpha);

  if (ext === ".png") {
    if (hasAlpha) {
      output = await pipeline.png({ palette: true, quality: 82 }).toBuffer();
    } else {
      // No transparency: JPEG is much smaller.
      output = await pipeline
        .flatten({ background: "#ffffff" })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();
      outFile = file.replace(/\.png$/i, ".jpg");
    }
  } else {
    output = await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  }

  // Only write if we actually shrank the file.
  if (output.length < stat.size || outFile !== file) {
    await fs.writeFile(outFile, output);
    if (outFile !== file) {
      await fs.unlink(file);
    }
    return {
      file,
      outFile,
      before: stat.size,
      after: output.length,
    };
  }
  return { file, skipped: true, reason: "no-gain" };
}

// Position GPS, date, appareil : rien de tout cela ne doit être publié.
async function stripMetadata(file) {
  if (!/\.jpe?g$/i.test(file)) return false;
  const input = await fs.readFile(file);
  const meta = await sharp(input).metadata();
  if (!meta.exif && !meta.xmp && !meta.iptc) return false;
  await fs.writeFile(file, await sharp(input).rotate().jpeg({ quality: 88, mozjpeg: true }).toBuffer());
  return true;
}

async function makeVersions(file) {
  const input = await fs.readFile(file);
  // Dimensions réelles, une fois la photo remise à l'endroit.
  const { data, info } = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
  const isHero = path.basename(file).startsWith("hero");
  const max = Math.min(info.width, isHero ? 2200 : 1600);
  const widths = [...WIDTHS.filter((w) => w < max * 0.9), max];
  const rel = path.relative(IMAGES_DIR, file).split(path.sep).join("/");
  await fs.mkdir(path.dirname(path.join(WEB_DIR, rel)), { recursive: true });
  for (const w of widths) {
    await sharp(data)
      .resize({ width: w })
      .webp({ quality: isHero ? 82 : 76 })
      .toFile(path.join(WEB_DIR, `${rel}-${w}.webp`));
  }
  return [`/images/${rel}`, { w: info.width, h: info.height, widths }];
}

async function main() {
  const files = await walk(IMAGES_DIR);
  if (files.length === 0) {
    console.log("[optimize-images] No images found under public/images — skipping.");
    return;
  }

  let optimized = 0;
  let savedBytes = 0;
  for (const file of files) {
    try {
      const result = await optimize(file);
      const rel = path.relative(ROOT, file);
      if (result.skipped) {
        console.log(`[optimize-images] skip  ${rel}`);
      } else {
        optimized += 1;
        savedBytes += result.before - result.after;
        const saved = ((1 - result.after / result.before) * 100).toFixed(0);
        console.log(
          `[optimize-images] done  ${rel}  ${(result.before / 1024).toFixed(0)}KB -> ${(result.after / 1024).toFixed(0)}KB (-${saved}%)`,
        );
      }
    } catch (err) {
      console.warn(`[optimize-images] error ${file}: ${err.message}`);
    }
  }

  console.log(
    `[optimize-images] ${optimized} optimized, ${(savedBytes / 1024).toFixed(0)}KB saved.`,
  );

  // Versions légères : quelques photos à la fois pour ne pas saturer la mémoire.
  await fs.rm(WEB_DIR, { recursive: true, force: true });
  const queue = await walk(IMAGES_DIR);
  const entries = [];
  let stripped = 0;
  const worker = async () => {
    for (let file = queue.pop(); file; file = queue.pop()) {
      try {
        if (await stripMetadata(file)) stripped += 1;
        entries.push(await makeVersions(file));
      } catch (err) {
        console.warn(`[optimize-images] error ${file}: ${err.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  entries.sort(([a], [b]) => (a < b ? -1 : 1));
  await fs.writeFile(MANIFEST, JSON.stringify(Object.fromEntries(entries)) + "\n");
  console.log(
    `[optimize-images] ${entries.length} photos en versions légères, ${stripped} sans métadonnées.`,
  );
}

main().catch((err) => {
  console.error("[optimize-images] fatal:", err);
  process.exit(0); // never block the build
});
