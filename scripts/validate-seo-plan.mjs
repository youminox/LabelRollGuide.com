#!/usr/bin/env node
/**
 * Validates data/seo-plan.json:
 * - Exact counts: 1,500 transactional + 100 informational = 1,600
 * - 0 duplicate slugs, 0 duplicate primaryKeywords, 0 duplicate titles
 * - 0 semantic intent collisions (normalized stem check)
 * - Strict image rule: informational requiresImage===false & uniqueVisualBrief===null; transactional requiresImage===true
 * - Valid targetTransactionalSlug links
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const items = lines.map((l) => JSON.parse(l));

const errors = [];
const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const intentSigs = new Set();

const STOP = new Set(["best", "top", "buy", "review", "reviews", "guide", "for", "the", "a", "an", "and", "of", "in", "on", "to"]);

function normalizeIntent(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .sort()
    .join("|");
}

for (const it of items) {
  if (slugs.has(it.slug)) errors.push(`Duplicate slug: ${it.slug}`);
  slugs.add(it.slug);

  if (keywords.has(it.primaryKeyword)) errors.push(`Duplicate keyword: ${it.primaryKeyword}`);
  keywords.add(it.primaryKeyword);

  if (titles.has(it.title.toLowerCase())) errors.push(`Duplicate title: ${it.title}`);
  titles.add(it.title.toLowerCase());

  const sig = `${it.type}:${normalizeIntent(it.primaryKeyword)}`;
  if (intentSigs.has(sig)) errors.push(`Intent collision (${it.slug}): ${sig}`);
  intentSigs.add(sig);

  if (it.type === "informational") {
    if (it.requiresImage !== false) errors.push(`Informational has requiresImage !== false: ${it.slug}`);
    if (it.uniqueVisualBrief !== null) errors.push(`Informational has non-null uniqueVisualBrief: ${it.slug}`);
    if (it.minWords !== 850) errors.push(`Informational minWords !== 850: ${it.slug}`);
    if (/^(best|top)\s+/i.test(it.title)) errors.push(`Informational title starts with best/top: ${it.title}`);
  } else if (it.type === "transactional") {
    if (it.requiresImage !== true) errors.push(`Transactional has requiresImage !== true: ${it.slug}`);
    if (!it.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${it.slug}`);
    if (it.minWords !== 1100) errors.push(`Transactional minWords !== 1100: ${it.slug}`);
  } else {
    errors.push(`Unknown type: ${it.type}`);
  }
}

for (const it of items) {
  if (!slugs.has(it.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug (${it.targetTransactionalSlug}) on ${it.slug}`);
  }
}

const transCount = items.filter((i) => i.type === "transactional").length;
const infoCount = items.filter((i) => i.type === "informational").length;

if (transCount !== 1500) errors.push(`Expected 1500 transactional, got ${transCount}`);
if (infoCount !== 100) errors.push(`Expected 100 informational, got ${infoCount}`);
if (items.length !== 1600) errors.push(`Expected 1600 total, got ${items.length}`);

if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  errors.slice(0, 20).forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log(`SEO PLAN VALIDATED: 1,600 URLs (1,500 transactional + 100 informational), 0 duplicates, 0 intent collisions.`);
