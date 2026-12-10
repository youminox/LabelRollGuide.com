"use client";

import AmazonButton from "./AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  contextNote,
}: {
  product: AmazonProductRecommendation;
  contextNote?: string;
}) {
  return (
    <aside
      aria-label="Recommended label supplies on Amazon"
      className="my-8 rounded-2xl border border-[#cbd5e1] bg-gradient-to-br from-white via-[#f8fafc] to-[#fffbeb] p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#0f2a4a] px-3 py-1 text-xs font-semibold tracking-wide text-white">
          {product.badge}
        </span>
        <span className="text-xs font-medium text-[#475569]">
          Amazon Verified Supplies (US &amp; ES)
        </span>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-[#0f172a]">
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
        {contextNote || product.subtitle}
      </p>

      <ul className="mt-4 grid gap-2 text-sm text-[#0f172a] sm:grid-cols-1">
        {product.features.map((feat, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-0.5 font-bold text-[#d97706]">✓</span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f0] pt-4">
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
        />
        <span className="text-[11px] text-[#64748b]">
          As an Amazon Associate we earn from qualifying purchases.
        </span>
      </div>
    </aside>
  );
}
