import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  targetTransactionalSlug: string;
  wordCount: number;
  image?: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  const slugs = getAllArticleSlugs();
  const list: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (!a) continue;
    list.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      targetTransactionalSlug: a.targetTransactionalSlug,
      wordCount: a.wordCount,
      image: a.type === "transactional" ? a.image || null : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  return list;
}

export function getArticlesByCluster(cluster: string, limit = 120): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.cluster === cluster)
    .slice(0, limit);
}

export function countArticleWords(article: ArticleData): number {
  const chunks: string[] = [article.title, article.directAnswer];
  for (const s of article.sections || []) {
    chunks.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
  }
  if (article.comparisonTable) {
    chunks.push(
      article.comparisonTable.caption || "",
      ...article.comparisonTable.headers,
      ...article.comparisonTable.rows.flat()
    );
  }
  for (const p of article.products || []) {
    chunks.push(p.name, p.bestFor, p.analysis, ...p.keySpecs, ...p.pros, ...p.cons);
  }
  if (article.buyersGuide) {
    chunks.push(article.buyersGuide.heading, ...article.buyersGuide.paragraphs);
  }
  for (const f of article.faqs || []) {
    chunks.push(f.question, f.answer);
  }
  const text = chunks.join(" ").replace(/\s+/g, " ").trim();
  return text ? text.split(" ").length : 0;
}
