import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Legal Owner & Publisher",
  description:
    "Publisher credentials, legal ownership notice, and operational background of Carlos Eden Lingan Borja (Charlie Lingan), founder of LabelRollGuide.com.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of LabelRollGuide.com",
    description:
      "Official ownership disclosure and editorial governance behind LabelRollGuide.com's thermal printer compatibility database and label cost guides.",
  },
};

export default function OwnerProfilePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profile`,
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja — Official Owner of LabelRollGuide.com",
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Thermal Label Printer Compatibility & Media Specifications",
        "Warehouse & E-Commerce Consumable Unit Economics",
        "Independent Technical Publishing",
        "Brand Development & Digital Operations",
      ],
    },
  };

  const brandCredentials = [
    {
      brand: "You Minox",
      category: "Digital Media & Tools",
      summary:
        "Digital venture building specification-led web guides, structured comparison databases, and practical unit-cost tools for specialized buyers.",
    },
    {
      brand: "Venzzio",
      category: "Commercial Brand Building",
      summary:
        "Consumer brand operation shaped by clear product differentiation, packaging detail, and dependable buyer communication.",
    },
    {
      brand: "Proflimsa",
      category: "Industrial & Supply Operations",
      summary:
        "Commercial supply and operational management background emphasizing reliable consumables, technical specs, and repeatable cost discipline.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0f2a4a]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#0f172a]">Owner &amp; Publisher</span>
      </nav>

      {/* Variant 3: Dark Navy Technical Spec Masthead */}
      <header className="overflow-hidden rounded-3xl border border-[#1e293b] bg-[#0f2a4a] text-white shadow-sm">
        <div className="p-8 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#fbbf24]">
            Verified Site Ownership · LabelRollGuide.com
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Carlos Eden Lingan Borja — Publisher &amp; Founder of LabelRollGuide.com
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
            Transparent publisher identification for fulfillment managers, small-business shippers,
            and retail teams who rely on LabelRollGuide.com to verify roll diameters, core sizes,
            and cost per 1,000 labels before purchasing thermal supplies.
          </p>
        </div>

        <dl className="grid border-t border-white/10 bg-[#091d36] sm:grid-cols-4">
          <div className="border-b border-white/10 px-6 py-4 sm:border-r sm:border-b-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              Legal Owner
            </dt>
            <dd className="mt-1 text-sm font-bold text-white">CARLOS EDEN LINGAN BORJA</dd>
          </div>
          <div className="border-b border-white/10 px-6 py-4 sm:border-r sm:border-b-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              Public Name
            </dt>
            <dd className="mt-1 text-sm font-bold text-white">Charlie Lingan</dd>
          </div>
          <div className="border-b border-white/10 px-6 py-4 sm:border-r sm:border-b-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              Domicile
            </dt>
            <dd className="mt-1 text-sm font-bold text-white">{LEGAL_OWNER.location}</dd>
          </div>
          <div className="px-6 py-4">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              Direct Desk
            </dt>
            <dd className="mt-1 text-sm font-bold text-[#fbbf24]">info@charlielingan.com</dd>
          </div>
        </dl>
      </header>

      {/* Variant 3: Horizontal Business Trajectory Band First */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#d97706]">
              Publisher Track Record · LabelRollGuide.com
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#0f172a] sm:text-3xl">
              Entrepreneurial Ventures Supporting LabelRollGuide.com Operations
            </h2>
          </div>
          <span className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569]">
            Digital Entrepreneurship &amp; Brand Trajectory
          </span>
        </div>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          Charlie Lingan is a digital entrepreneur and builder of established commercial brands.
          His track record across online publishing, consumer positioning, and industrial supply
          discipline shapes the practical, numbers-first approach behind LabelRollGuide.com.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {brandCredentials.map((item) => (
            <div
              key={item.brand}
              className="rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs"
            >
              <span className="inline-block rounded-md bg-[#fffbeb] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#d97706]">
                {item.category}
              </span>
              <h3 className="font-display mt-3 text-xl font-bold text-[#0f172a]">{item.brand}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Variant 3: Dual Narrative Panels (Identity + Thermal Label Mission) */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-xs">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Publisher Accountability &amp; Compliance Standards on LabelRollGuide.com
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
            <p>
              <strong className="text-[#0f172a]">LabelRollGuide.com</strong> is wholly owned,
              founded, and editorially directed by{" "}
              <strong className="text-[#0f172a]">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . He holds full legal and editorial responsibility for every printer specification
              table, media compatibility chart, affiliate disclosure, and cost comparison published
              on this website.
            </p>
            <p>
              Maintaining an explicit, verifiable ownership record reflects strict adherence to{" "}
              <strong className="text-[#0f172a]">Google E-E-A-T</strong> quality expectations,{" "}
              <strong className="text-[#0f172a]">Google AdSense</strong> publisher guidelines, and
              the <strong className="text-[#0f172a]">Amazon Associates Operating Agreement</strong>.
              Whether a warehouse buyer checks Zebra ZD421 roll clearance or clicks an Amazon
              consumables link, accountability remains clear and transparent.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-xs">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Why LabelRollGuide.com Maps Thermal Roll Specs, Core Sizes &amp; Cost per 1,000 Labels
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
            <p>
              Ordering the wrong thermal label stock wastes hours and budget: a 3-inch industrial
              core will not mount inside a desktop Zebra or Munbyn housing, an oversized 6-inch
              outer diameter jams compact printers, and direct thermal vs. thermal transfer ribbon
              mismatches leave blanks or faded FNSKU barcodes.
            </p>
            <p>
              LabelRollGuide.com exists to eliminate compatibility guesswork for Zebra, Rollo,
              Brother QL, Dymo, Munbyn, and warehouse printers. By documenting verified label
              dimensions, core diameters (1&quot;, 1.5&quot;, and 3&quot;), max roll OD, adhesive
              ratings, and real cost per 1,000 labels across roll vs. fanfold packs, the site helps
              e-commerce sellers, offices, and warehouses buy once and lower recurring shipping
              costs.
            </p>
          </div>
        </section>
      </div>

      {/* Variant 3: Bottom Reference & Direct Contact Strip */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[#e2e8f0] bg-[#f1f5f9] p-7">
          <h2 className="font-display text-xl font-bold text-[#0f172a]">
            Founder Portfolio Beyond LabelRollGuide.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
            For additional background on the publisher&apos;s broader digital publishing ecosystem,
            commercial brand milestones, and ongoing web projects beyond LabelRollGuide.com, visit{" "}
            <a
              href="https://charlielingan.com"
              className="font-semibold text-[#0f2a4a] underline decoration-[#d97706] decoration-2 underline-offset-4 hover:text-[#d97706]"
            >
              charlielingan.com
            </a>{" "}
            as the official personal and professional reference site.
          </p>
        </section>

        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-xs">
          <h2 className="font-display text-xl font-bold text-[#0f172a]">
            Direct Email Desk for LabelRollGuide.com Spec Updates &amp; Inquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            Spotted a printer revision change, need to flag a core-size or max-OD update, or want
            to reach the publisher with a reader question or commercial proposal? Write directly
            to:
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3.5">
            <a
              href="mailto:info@charlielingan.com"
              className="text-base font-bold text-[#d97706] underline underline-offset-4 hover:text-[#0f2a4a]"
            >
              info@charlielingan.com
            </a>
            <div className="flex gap-4 text-xs font-medium text-[#475569]">
              <Link href="/legal-notice/" className="hover:text-[#0f2a4a]">
                Legal Notice
              </Link>
              <Link href="/affiliate-disclosure/" className="hover:text-[#0f2a4a]">
                Affiliate Disclosure
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
