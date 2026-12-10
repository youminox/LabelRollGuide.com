import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(def.id, 200);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0f2a4a]">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-[#0f172a]">{def.name}</span>
      </nav>

      <header className="rounded-3xl bg-[#0f2a4a] p-8 text-white">
        <span className="text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
          Category Silo
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{def.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#cbd5e1]">{def.description}</p>
      </header>

      {informational.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Technical Guides ({informational.length})
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-5 transition hover:border-[#0f2a4a]"
              >
                <span className="text-[11px] font-semibold uppercase text-[#0f2a4a]">
                  Technical Guide
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                  {art.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-[#0f172a]">
          Product Comparisons &amp; Roll Reviews ({transactional.length})
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="group overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white transition hover:border-[#d97706]"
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
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <span className="text-[11px] font-semibold uppercase text-[#d97706]">
                  Buyer&apos;s Guide
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#0f172a] line-clamp-2">
                  {art.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
