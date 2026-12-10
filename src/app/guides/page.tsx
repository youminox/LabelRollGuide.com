import Link from "next/link";
import type { Metadata } from "next";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Label Roll & Printer Compatibility Guides",
  description:
    "Complete directory of thermal label roll compatibility guides, barcode sizing charts, and printer buying comparisons.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const articles = getAllArticleIndex();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
        All Label Roll &amp; Printer Guides ({articles.length.toLocaleString("en-US")})
      </h1>
      <p className="mt-2 text-sm text-[#475569]">
        Browse our 10 specialized silos or jump straight into a printer compatibility or roll
        comparison guide.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f2a4a] transition hover:border-[#d97706] hover:text-[#d97706]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 90).map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="rounded-2xl border border-[#e2e8f0] bg-white p-4 transition hover:border-[#d97706]"
          >
            <span className="text-[11px] font-semibold uppercase text-[#d97706]">
              {art.type === "transactional" ? "Comparison" : "Technical Guide"}
            </span>
            <h2 className="mt-1 font-display text-base font-bold text-[#0f172a] line-clamp-2">
              {art.title}
            </h2>
            <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">{art.metaDescription}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
