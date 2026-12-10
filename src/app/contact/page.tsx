import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_DOMAIN} and publisher ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a]">Contact {SITE_DOMAIN}</h1>

      <div className="mt-6 rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
        <p className="text-sm leading-relaxed text-[#334155]">
          Have a question about thermal printer roll compatibility, want to report a spec update, or
          need to reach the publisher regarding {SITE_DOMAIN}?
        </p>
        <dl className="mt-5 space-y-3 text-sm">
          <div>
            <dt className="font-semibold text-[#0f172a]">Owner / Publisher</dt>
            <dd className="text-[#475569]">{LEGAL_OWNER.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0f172a]">Location</dt>
            <dd className="text-[#475569]">{LEGAL_OWNER.location}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0f172a]">Email</dt>
            <dd>
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-semibold text-[#d97706] underline underline-offset-4"
              >
                {LEGAL_OWNER.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
