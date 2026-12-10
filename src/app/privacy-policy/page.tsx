import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last updated: December 2026</p>

      <div className="prose prose-slate mt-6 max-w-none">
        <p>
          {SITE_DOMAIN} (&quot;we&quot;, &quot;our&quot;, or &quot;the Site&quot;) is owned and
          operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For any privacy inquiry, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We do not require account registration to browse guides or use our Printer Label Roll
          Finder. When you use our AI Label Advisor chat widget, we store an anonymous visitor
          identifier, session messages, and page URL in order to provide compatibility answers and
          improve support quality.
        </p>

        <h2>2. Cookies, Analytics &amp; Advertising</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense (Auto Ads) to display relevant advertisements and
          participates in the Amazon Services LLC Associates Program. Google and third-party
          vendors may use cookies to serve ads based on prior visits to this website or other
          websites. You may opt out of personalized advertising by visiting Google Ads Settings.
        </p>

        <h2>3. Affiliate Links</h2>
        <p>
          Outbound links to Amazon (amazon.com and amazon.es) include affiliate tracking tags (
          <code>labelrollguide-20</code> and <code>labelrollguide-21</code>). Clicking these links
          may set a referral cookie managed directly by Amazon.
        </p>

        <h2>4. Your Rights</h2>
        <p>
          You may request access to or deletion of any chat or contact information you submitted by
          emailing <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}
