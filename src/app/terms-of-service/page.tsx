import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a]">Terms of Service</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last updated: December 2026</p>

      <div className="prose prose-slate mt-6 max-w-none">
        <p>
          By accessing {SITE_DOMAIN}, operated by <strong>{LEGAL_OWNER.name}</strong> (
          {LEGAL_OWNER.location}, email: {LEGAL_OWNER.email}), you agree to these Terms of Service.
        </p>

        <h2>1. Informational &amp; Compatibility Purpose</h2>
        <p>
          All printer roll specifications, outer diameter limits, core sizes, and cost-per-1,000
          estimates on {SITE_DOMAIN} are provided for informational and purchasing guidance. Always
          verify your exact printer revision and label sensor settings before ordering bulk
          consumables.
        </p>

        <h2>2. Intellectual Property</h2>
        <p>
          Original editorial guides, comparison tables, and calculator tools are the property of{" "}
          {LEGAL_OWNER.name}. Printer and brand names (such as Zebra, Rollo, Brother, Dymo, Munbyn,
          TSC, and Honeywell) belong to their respective trademark owners and are referenced strictly
          for compatibility identification.
        </p>

        <h2>3. External Merchants</h2>
        <p>
          Product pricing, stock availability, and fulfillment are handled solely by third-party
          merchants such as Amazon.com and Amazon.es.
        </p>
      </div>
    </div>
  );
}
