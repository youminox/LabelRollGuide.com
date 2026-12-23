import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#cbd5e1] bg-[#0f172a] text-[#e2e8f0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-lg font-bold text-white">{SITE_DOMAIN}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#94a3b8]">
            Independent compatibility guides, core &amp; diameter specs, and cost-per-1,000 label
            calculators for retail stores, offices, and small warehouses.
          </p>
          <p className="mt-4 text-xs text-[#94a3b8]">
            This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline underline-offset-2 transition hover:text-[#f59e0b]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p className="mt-1 text-xs text-[#94a3b8]">
            Contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
            Top Label Categories
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            {CLUSTERS.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}/`} className="transition hover:text-white">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
            Hardware &amp; Supplies
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            {CLUSTERS.slice(5).map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}/`} className="transition hover:text-white">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
            Legal &amp; Disclosures
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/privacy-policy/" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service/" className="transition hover:text-white">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/affiliate-disclosure/" className="transition hover:text-white">
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/legal-notice/" className="transition hover:text-white">
                Legal Notice
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="transition hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1e293b] py-5 text-center text-[11px] text-[#94a3b8]">
        <div className="mx-auto max-w-6xl px-4">
          © {new Date().getFullYear()} {SITE_DOMAIN}. As an Amazon Associate, we earn from
          qualifying purchases.
        </div>
      </div>
    </footer>
  );
}
