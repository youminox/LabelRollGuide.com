"use client";

import Link from "next/link";
import { useState } from "react";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-[#f8fafc]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f2a4a] font-display text-base font-bold text-white">
            LR
          </span>
          <div>
            <span className="block font-display text-lg font-bold tracking-tight text-[#0f172a]">
              LabelRollGuide<span className="text-[#d97706]">.com</span>
            </span>
            <span className="block text-[11px] font-medium text-[#475569]">
              Printer Roll Compatibility &amp; Cost Per 1,000
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#0f172a] md:flex">
          <Link href="/#finder" className="transition hover:text-[#d97706]">
            Roll Finder
          </Link>
          <Link href="/guides/" className="transition hover:text-[#d97706]">
            All Guides
          </Link>
          <Link href="/category/printer-roll-compatibility/" className="transition hover:text-[#d97706]">
            By Printer
          </Link>
          <Link href="/category/shipping-ecommerce-labels/" className="transition hover:text-[#d97706]">
            4x6 Shipping
          </Link>
          <Link href="/category/barcode-inventory-labels/" className="transition hover:text-[#d97706]">
            Barcodes
          </Link>
          <button
            type="button"
            onClick={() => openChat("Which label roll size fits my thermal printer?")}
            className="rounded-lg bg-[#0f2a4a] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#091d36]"
          >
            Ask AI Advisor
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-lg border border-[#cbd5e1] px-3 py-1.5 text-sm font-semibold text-[#0f172a] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e2e8f0] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/#finder" onClick={() => setMenuOpen(false)}>
              Roll Finder &amp; Cost Calculator
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)}>
              All Compatibility Guides
            </Link>
            <Link href="/category/printer-roll-compatibility/" onClick={() => setMenuOpen(false)}>
              By Printer Model
            </Link>
            <Link href="/category/shipping-ecommerce-labels/" onClick={() => setMenuOpen(false)}>
              4x6 Shipping &amp; Fanfold
            </Link>
            <Link href="/category/barcode-inventory-labels/" onClick={() => setMenuOpen(false)}>
              Barcode &amp; Inventory Labels
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat("Which label roll fits my printer?");
              }}
              className="mt-1 rounded-lg bg-[#0f2a4a] px-3.5 py-2 text-left text-xs font-semibold text-white"
            >
              Ask AI Label Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
