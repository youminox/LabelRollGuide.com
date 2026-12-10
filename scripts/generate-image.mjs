#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for LabelRollGuide.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `labelrollguide-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB, and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/labelrollguide-images";
const TOKEN = "lrg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing across a small warehouse packing station",
  "50mm shallow depth-of-field close-up on a thermal printer feeding a fresh label roll",
  "three-quarter wide angle showing a retail checkout counter with POS label dispenser",
  "diagonal candid shot from behind an e-commerce shipping desk with stacked cartons",
  "low-angle shot highlighting a heavy-duty external label roll stand and fanfold tray",
  "eye-level side-profile of a thermal transfer printer with open ribbon and media bay",
  "40mm clean office mailroom desk shot with neat file folders and barcode scanner",
  "tight 85mm detail of perforated label rolls, 1-inch cardboard cores, and shipping tape",
];

const LIGHTINGS = [
  "crisp neutral 5000K warehouse overhead LED lighting",
  "soft diffused natural window light in a modern e-commerce studio",
  "warm retail boutique recessed track lighting with clean highlights",
  "bright overcast daylight streaming onto a logistics packing bench",
  "balanced office desk task lamp lighting with soft natural shadows",
  "cool industrial bay lighting with sharp focus on label texture",
];

const SETTINGS = [
  "small e-commerce fulfillment warehouse with corrugated shipping boxes and packing tape",
  "modern retail store back-office counter with inventory shelves",
  "clean corporate mailroom desk with neatly stacked envelopes and file folders",
  "boutique jewelry and apparel prep table with barcode scanner and hang tags",
  "cold-storage receiving dock with metal shelving and pallet bins",
  "pharmacy and lab bench with organized sample containers and desktop printer",
];

const PALETTES = [
  "matte charcoal printer housing, crisp white thermal labels, kraft cardboard cartons",
  "slate navy metal roll stand, warm amber tape dispenser, clean ivory label stock",
  "brushed aluminum barcode scanner, deep forest green warehouse bins, white rolls",
  "light oak office desk, matte black thermal printer, subtle terracotta accents",
  "galvanized steel shelving, bright white poly mailers, charcoal grey desktop printer",
  "clean ceramic white counter, warm birch trays, matte black label dispenser",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 64; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 3) % SETTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  const idx = item.id;
  return {
    camera: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 4) % PALETTES.length],
    signature: `fallback-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 10; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 45) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = Math.max(36, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 35, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-transactional item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES && fs.statSync(outPath).size > 2000) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const used = loadUsedPrompts();
  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, photographed at a ${combo.setting}, ${combo.camera}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 6; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-lrg-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    const waitMs = (lastErr?.message || "").includes("Rate limit")
      ? 6000 * (retry + 1)
      : 2000 * (retry + 1);
    await new Promise((r) => setTimeout(r, waitMs));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const filtered = used.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const plan = loadPlan();
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  }
}
