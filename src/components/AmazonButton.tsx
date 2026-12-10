"use client";

import { useEffect, useState } from "react";
import { buildAmazonUrl, detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  variant = "primary",
  className = "",
}: {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);

  const base =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-lg bg-[#d97706] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b45309]"
      : "inline-flex items-center justify-center gap-2 rounded-lg border border-[#0f2a4a] bg-white px-4 py-2 text-sm font-semibold text-[#0f2a4a] transition hover:bg-[#f1f5f9]";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`${base} ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden="true">-&gt;</span>
    </a>
  );
}
