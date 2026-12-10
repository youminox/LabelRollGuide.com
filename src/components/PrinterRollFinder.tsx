"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PRINTER_SPECS } from "@/lib/printers";
import AmazonButton from "./AmazonButton";

export default function PrinterRollFinder() {
  const [selectedId, setSelectedId] = useState<string>(PRINTER_SPECS[0].id);
  const [monthlyLabels, setMonthlyLabels] = useState<number>(3000);
  const [customRollPrice, setCustomRollPrice] = useState<number>(PRINTER_SPECS[0].avgRollPriceUsd);
  const [customLabelsPerRoll, setCustomLabelsPerRoll] = useState<number>(
    PRINTER_SPECS[0].avgLabelsPerRoll
  );

  const printer = useMemo(
    () => PRINTER_SPECS.find((p) => p.id === selectedId) || PRINTER_SPECS[0],
    [selectedId]
  );

  function handlePrinterChange(newId: string) {
    setSelectedId(newId);
    const next = PRINTER_SPECS.find((p) => p.id === newId);
    if (next) {
      setCustomRollPrice(next.avgRollPriceUsd);
      setCustomLabelsPerRoll(next.avgLabelsPerRoll);
    }
  }

  const costPer1000 =
    customLabelsPerRoll > 0 ? (customRollPrice / customLabelsPerRoll) * 1000 : 0;
  const rollsPerMonth =
    customLabelsPerRoll > 0 ? Math.ceil(monthlyLabels / customLabelsPerRoll) : 0;
  const monthlySpend = (monthlyLabels / 1000) * costPer1000;
  const annualSpend = monthlySpend * 12;

  return (
    <section
      id="finder"
      className="rounded-3xl border border-[#cbd5e1] bg-white p-6 shadow-sm sm:p-8"
      aria-label="Printer Label Roll Finder and Cost Per 1,000 Calculator"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-5">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#fffbeb] px-3 py-1 text-xs font-semibold text-[#b45309]">
            Interactive Compatibility &amp; Cost Tool
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            Printer Label Roll Finder &amp; Cost-Per-1,000 Calculator
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Select your printer model to verify compatible roll cores, max outer diameter (OD),
            supported sizes, and true cost per 1,000 labels.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <label htmlFor="printer-select" className="block text-xs font-semibold uppercase tracking-wide text-[#475569]">
              1. Select Your Printer Model
            </label>
            <select
              id="printer-select"
              value={selectedId}
              onChange={(e) => handlePrinterChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2.5 text-sm font-medium text-[#0f172a] outline-none focus:border-[#0f2a4a]"
            >
              {PRINTER_SPECS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.model} ({p.dpi})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="monthly-labels" className="block text-xs font-semibold uppercase tracking-wide text-[#475569]">
              2. Monthly Label Volume: <span className="text-[#0f172a]">{monthlyLabels.toLocaleString("en-US")} labels/mo</span>
            </label>
            <input
              id="monthly-labels"
              type="range"
              min={250}
              max={50000}
              step={250}
              value={monthlyLabels}
              onChange={(e) => setMonthlyLabels(Number(e.target.value))}
              className="mt-2 w-full accent-[#d97706]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#64748b]">
              <span>250</span>
              <span>10,000</span>
              <span>25,000</span>
              <span>50,000</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="roll-price" className="block text-xs font-semibold text-[#475569]">
                Roll / Pack Price ($)
              </label>
              <input
                id="roll-price"
                type="number"
                min={1}
                step={0.5}
                value={customRollPrice}
                onChange={(e) => setCustomRollPrice(Math.max(0.5, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#cbd5e1] px-3 py-2 text-sm text-[#0f172a]"
              />
            </div>
            <div>
              <label htmlFor="labels-per-roll" className="block text-xs font-semibold text-[#475569]">
                Labels Per Roll / Pack
              </label>
              <input
                id="labels-per-roll"
                type="number"
                min={50}
                step={50}
                value={customLabelsPerRoll}
                onChange={(e) => setCustomLabelsPerRoll(Math.max(50, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#cbd5e1] px-3 py-2 text-sm text-[#0f172a]"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs leading-relaxed text-[#475569]">
            <strong className="text-[#0f172a]">Compatibility Note:</strong> {printer.notes}
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#0f172a]">
                {printer.model} Roll Specifications
              </h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  printer.proprietaryMedia
                    ? "bg-[#fef2f2] text-[#b91c1c]"
                    : "bg-[#ecfdf5] text-[#047857]"
                }`}
              >
                {printer.proprietaryMedia ? "Proprietary / Chipped Media" : "Open Third-Party Media"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-white p-3 shadow-xs">
                <p className="text-[11px] font-medium text-[#64748b]">Core Size</p>
                <p className="mt-0.5 text-sm font-bold text-[#0f172a]">
                  {printer.coreSizesIn.join(" / ")}
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-xs">
                <p className="text-[11px] font-medium text-[#64748b]">Max Roll OD</p>
                <p className="mt-0.5 text-sm font-bold text-[#0f172a]">
                  {printer.maxRollOdIn}&quot; max
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-xs">
                <p className="text-[11px] font-medium text-[#64748b]">Max Width</p>
                <p className="mt-0.5 text-sm font-bold text-[#0f172a]">
                  {printer.maxPrintWidthIn}&quot;
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-xs">
                <p className="text-[11px] font-medium text-[#64748b]">Fanfold Feed</p>
                <p className="mt-0.5 text-sm font-bold text-[#0f172a]">
                  {printer.fanfoldSupport ? "Supported" : "Roll Only"}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                Popular Compatible Label Sizes
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {printer.popularSizes.map((sz) => (
                  <span
                    key={sz}
                    className="rounded-lg border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-medium text-[#0f172a]"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-[#0f2a4a] p-4 text-white">
              <div>
                <p className="text-[11px] text-[#cbd5e1]">Cost / 1,000 Labels</p>
                <p className="mt-0.5 font-display text-xl font-bold text-[#fbbf24]">
                  ${costPer1000.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#cbd5e1]">Monthly Spend</p>
                <p className="mt-0.5 font-display text-xl font-bold">
                  ${monthlySpend.toFixed(2)}
                </p>
                <p className="text-[10px] text-[#94a3b8]">~{rollsPerMonth} rolls/mo</p>
              </div>
              <div>
                <p className="text-[11px] text-[#cbd5e1]">Annual Media Cost</p>
                <p className="mt-0.5 font-display text-xl font-bold">
                  ${annualSpend.toFixed(0)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
            <AmazonButton
              queryUS={printer.amazonQueryUS}
              queryES={printer.amazonQueryES}
              label={`Shop ${printer.brand} Compatible Rolls`}
            />
            <Link
              href={`/guides/`}
              className="text-xs font-semibold text-[#0f2a4a] underline underline-offset-4 hover:text-[#d97706]"
            >
              Browse Printer Compatibility Guides -&gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
