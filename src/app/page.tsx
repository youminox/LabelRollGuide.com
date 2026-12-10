import Link from "next/link";
import PrinterRollFinder from "@/components/PrinterRollFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CATALOG } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  const featuredTransactional = allArticles
    .filter((a) => a.type === "transactional" && a.image)
    .slice(0, 6);
  const featuredInfo = allArticles.filter((a) => a.type === "informational").slice(0, 4);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: SITE_URL,
    description:
      "Thermal label roll compatibility database and cost-per-1,000 calculator for stores, offices, and small warehouses.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />

      {/* Hero Section */}
      <section className="rounded-3xl bg-[#0f2a4a] px-6 py-12 text-white shadow-lg sm:px-10 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#fbbf24]">
            For Retail Stores, Offices &amp; Small Warehouses
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
            Buy Label Rolls That Actually Fit Your Printer — At the Lowest Cost Per 1,000
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
            Stop guessing core sizes, outer diameters, and adhesive types. Select your printer model
            below to compare compatible label dimensions, roll OD limits, thermal transfer ribbons,
            and real cost per 1,000 prints.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#finder"
              className="rounded-xl bg-[#d97706] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b45309]"
            >
              Launch Printer Roll Finder -&gt;
            </a>
            <Link
              href="/guides/"
              className="rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Browse All Compatibility Guides
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold text-[#fbbf24]" data-counter="1600" data-suffix="+">
              1,600+
            </p>
            <p className="text-xs text-[#cbd5e1]">Compatibility &amp; Buying Guides</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white" data-counter="15" data-suffix="+">
              15+
            </p>
            <p className="text-xs text-[#cbd5e1]">Major Printer Families</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white" data-counter="10">
              10
            </p>
            <p className="text-xs text-[#cbd5e1]">Specialized Label Silos</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#fbbf24]" data-counter="45" data-suffix="%">
              45%
            </p>
            <p className="text-xs text-[#cbd5e1]">Avg. Savings vs OEM Rolls</p>
          </div>
        </div>
      </section>

      {/* Interactive Finder */}
      <div className="mt-12" data-reveal>
        <PrinterRollFinder />
      </div>

      {/* Featured Transactional Guides WITH Photos */}
      <section className="mt-16" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#d97706]">
              Verified Product Comparisons
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              Featured Label Roll &amp; Printer Buying Guides
            </h2>
          </div>
          <Link
            href="/guides/"
            className="text-sm font-semibold text-[#0f2a4a] underline underline-offset-4 hover:text-[#d97706]"
          >
            View All Guides -&gt;
          </Link>
        </div>

        {featuredTransactional.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#d97706] hover:shadow-md"
              >
                {art.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f1f5f9]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image}
                      alt={art.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#d97706]">
                    Buyer&apos;s Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0f172a] group-hover:text-[#0f2a4a] line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] line-clamp-2">
                    {art.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#cbd5e1] bg-white p-8 text-center text-sm text-[#475569]">
            Transactional guides with verified product photography are being published here.
          </div>
        )}
      </section>

      {/* Technical Comparison Story */}
      <section className="mt-16 grid gap-6 rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-2" data-reveal>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0f2a4a]">
            Consumables Engineering
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a]">
            Direct Thermal vs. Thermal Transfer vs. Fanfold
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            Picking the wrong roll chemistry wastes money twice: direct thermal labels fade in
            warehouse heat or sunlight within 6–12 months, while 3-inch core industrial rolls will
            not physically fit inside a 1-inch core desktop printer bay without an external stand.
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#0f172a]">
            <li>
              <strong>1&quot; Core Rolls (5&quot; Max OD):</strong> Standard for Zebra ZD421, GK420d,
              LP2844, TSC DA210, and Bixolon desktop printers.
            </li>
            <li>
              <strong>Fanfold Stacks:</strong> Lowest cost per 1,000 labels for Rollo, Munbyn, and
              external-feed shipping stations.
            </li>
            <li>
              <strong>3&quot; Core Rolls + Ribbon:</strong> Built for Zebra ZT231/ZT411 and permanent
              warehouse rack, chemical, or freezer barcodes.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <AmazonProductCard product={CATALOG.THERMAL_4X6_FANFOLD} />
        </div>
      </section>

      {/* 10 Topic Silos */}
      <section className="mt-16" data-reveal>
        <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
          Browse by Label &amp; Printer Category
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Every category is organized by printer compatibility, exact label dimensions, and use case.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-white p-4 transition hover:border-[#0f2a4a] hover:shadow-xs"
            >
              <div>
                <h3 className="font-display text-base font-bold text-[#0f172a]">{c.shortName}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] line-clamp-3">
                  {c.description}
                </p>
              </div>
              <span className="mt-3 text-xs font-semibold text-[#d97706]">
                Explore Silo -&gt;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Technical Guides (No Images) */}
      {featuredInfo.length > 0 && (
        <section className="mt-16" data-reveal>
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Technical How-To &amp; Sizing Guides
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {featuredInfo.map((info) => (
              <Link
                key={info.slug}
                href={`/${info.slug}/`}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-5 transition hover:border-[#0f2a4a]"
              >
                <span className="text-[11px] font-semibold uppercase text-[#0f2a4a]">
                  Technical Guide
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#0f172a]">
                  {info.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">
                  {info.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
