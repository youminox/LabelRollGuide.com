import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates Affiliate Disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a]">
        Amazon Affiliate Disclosure
      </h1>
      <p className="mt-2 text-xs text-[#64748b]">Last updated: December 2026</p>

      <div className="prose prose-slate mt-6 max-w-none">
        <p>
          {SITE_DOMAIN} is a participant in the Amazon Services LLC Associates Program and the Amazon
          EU Associates Programme, affiliate advertising programs designed to provide a means for
          sites to earn advertising fees by advertising and linking to Amazon.com (tracking ID:{" "}
          <code>labelrollguide-20</code>) and Amazon.es (tracking ID:{" "}
          <code>labelrollguide-21</code>).
        </p>
        <p>
          <strong>As an Amazon Associate we earn from qualifying purchases.</strong> Clicking an
          Amazon link on {SITE_DOMAIN} does not increase the price you pay.
        </p>
        <p>
          This site is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong> ({LEGAL_OWNER.email}).
        </p>
      </div>
    </div>
  );
}
