import Link from "next/link";
import type { ArticleData, ArticleIndexEntry } from "@/lib/articles";
import { getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { getClusterCatalogItem } from "@/lib/amazon";
import AmazonProductCard from "./AmazonProductCard";
import AmazonButton from "./AmazonButton";

export default function ArticleLayout({
  article,
  relatedArticles,
}: {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}) {
  const cluster = getClusterById(article.cluster);
  const catalogFallback = getClusterCatalogItem(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional";

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster?.name || article.cluster,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: SITE_DOMAIN,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
    },
    ...(isTransactional && article.image
      ? { image: [`${SITE_URL}${article.image}`] }
      : {}),
  };

  const faqLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      {itemListLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0f2a4a]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${article.cluster}/`} className="hover:text-[#0f2a4a]">
          {cluster?.shortName || article.cluster}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-[#0f172a]">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[#e2e8f0] pb-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span
            className={`rounded-full px-3 py-1 font-semibold ${
              isTransactional
                ? "bg-[#fffbeb] text-[#b45309]"
                : "bg-[#e2e8f0] text-[#0f2a4a]"
            }`}
          >
            {isTransactional ? "Buyer's Comparison" : "Technical Guide"}
          </span>
          <span className="text-[#475569]">{article.readTime}</span>
          <span className="text-[#94a3b8]">•</span>
          <span className="text-[#475569]">Updated {article.updatedAt}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0f172a] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          {article.metaDescription}
        </p>
      </header>

      {/* Featured Snippet Direct Answer */}
      <section
        aria-label="Quick Answer"
        className="mt-6 rounded-2xl border-l-4 border-[#d97706] bg-white p-5 shadow-xs"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
          Quick Answer
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#0f172a] sm:text-base">
          {article.directAnswer}
        </p>
      </section>

      {/* STRICT RULE: Images rendered ONLY on transactional pages */}
      {isTransactional && article.image && (
        <figure className="my-8 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 960}
            height={article.imageHeight || 640}
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5 text-xs text-[#475569]">
            {article.imageAlt || article.title}
          </figcaption>
        </figure>
      )}

      {/* Comparison Table */}
      {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
        <section className="my-8 overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
          {article.comparisonTable.caption && (
            <h2 className="mb-3 font-display text-lg font-bold text-[#0f172a]">
              {article.comparisonTable.caption}
            </h2>
          )}
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#cbd5e1] bg-[#f1f5f9]">
                {article.comparisonTable.headers.map((h, i) => (
                  <th key={i} className="px-3.5 py-2.5 font-semibold text-[#0f172a]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {article.comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[#e2e8f0] last:border-b-0">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 text-[#334155]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Transactional Product Reviews */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="my-10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Top Compatible Picks Compared
          </h2>
          {article.products.map((prod, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  {prod.badge && (
                    <span className="inline-block rounded-full bg-[#0f2a4a] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {prod.badge}
                    </span>
                  )}
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0f172a]">
                    {idx + 1}. {prod.name}
                  </h3>
                </div>
                {prod.priceRange && (
                  <span className="rounded-lg bg-[#f1f5f9] px-3 py-1 text-xs font-bold text-[#0f172a]">
                    {prod.priceRange}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs font-semibold text-[#b45309]">
                Best For: {prod.bestFor}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">{prod.analysis}</p>

              <div className="mt-4 grid gap-4 border-t border-[#e2e8f0] pt-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase text-[#0f172a]">Key Specs</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#475569]">
                    {prod.keySpecs.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#047857]">Pros</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#334155]">
                    {prod.pros.map((s, i) => (
                      <li key={i}>+ {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#b91c1c]">Cons</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#334155]">
                    {prod.cons.map((s, i) => (
                      <li key={i}>- {s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  asinUS={prod.asinUS}
                  asinES={prod.asinES}
                  label="Check Current Price on Amazon"
                />
                <span className="text-[11px] text-[#64748b]">
                  Affiliate link (US: labelrollguide-20 / ES: labelrollguide-21)
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Editorial Sections */}
      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-display prose-headings:text-[#0f172a]">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="mb-8">
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul>
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {article.buyersGuide && (
          <section className="mb-8">
            <h2>{article.buyersGuide.heading}</h2>
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </section>
        )}
      </div>

      {/* Contextual Amazon Affiliate Card on ALL pages */}
      <AmazonProductCard
        product={catalogFallback}
        contextNote={`Recommended Amazon supplies for ${article.amazonProductFocus}.`}
      />

      {/* Internal Silo Link to Mother Transactional Guide (for informational) */}
      {!isTransactional && article.targetTransactionalSlug && (
        <div className="my-8 rounded-2xl border border-[#0f2a4a]/20 bg-[#f1f5f9] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f2a4a]">
            Ready to Order Compatible Rolls?
          </p>
          <p className="mt-1 text-sm text-[#334155]">
            Compare verified rolls, core diameters, and cost per 1,000 labels in our main buyer&apos;s
            comparison for this topic.
          </p>
          <Link
            href={`/${article.targetTransactionalSlug}/`}
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#0f2a4a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#091d36]"
          >
            View Full Product Comparison -&gt;
          </Link>
        </div>
      )}

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="my-10 rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 space-y-5">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-[#e2e8f0] pb-4 last:border-b-0 last:pb-0">
                <h3 className="font-display text-base font-bold text-[#0f172a]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Cluster Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-12 border-t border-[#e2e8f0] pt-8">
          <h2 className="font-display text-xl font-bold text-[#0f172a]">
            More in {cluster?.shortName || article.cluster}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-xl border border-[#e2e8f0] bg-white p-4 transition hover:border-[#d97706] hover:shadow-xs"
              >
                <span className="text-[11px] font-semibold uppercase text-[#d97706]">
                  {rel.type === "transactional" ? "Comparison" : "Guide"}
                </span>
                <p className="mt-1 font-display text-sm font-bold text-[#0f172a] line-clamp-2">
                  {rel.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
