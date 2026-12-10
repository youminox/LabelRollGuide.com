#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (compact NDJSON: 1 line per item)
 * Exact counts: 1,500 transactional + 100 informational = 1,600 URLs
 * Zero cannibalization: deterministic unique combinations per cluster.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 95);
}

const items = [];
const seenSlugs = new Set();
const seenKeywords = new Set();
const seenTitles = new Set();

function pushItem(entry) {
  const slug = slugify(entry.slug);
  const kw = entry.primaryKeyword.trim().toLowerCase();
  const title = entry.title.trim();

  if (seenSlugs.has(slug)) throw new Error(`Duplicate slug: ${slug}`);
  if (seenKeywords.has(kw)) throw new Error(`Duplicate primaryKeyword: ${kw}`);
  if (seenTitles.has(title.toLowerCase())) throw new Error(`Duplicate title: ${title}`);

  seenSlugs.add(slug);
  seenKeywords.add(kw);
  seenTitles.add(title.toLowerCase());

  items.push({
    id: items.length + 1,
    ...entry,
    slug,
    primaryKeyword: kw,
    title,
    status: "pending",
  });
}

function addTransactionalBatch({ cluster, specs, visualTemplate }) {
  for (const s of specs) {
    pushItem({
      type: "transactional",
      cluster,
      slug: s.slug,
      primaryKeyword: s.primaryKeyword,
      searchIntentSummary: s.searchIntentSummary,
      title: s.title,
      targetTransactionalSlug: s.slug,
      amazonProductFocus: s.amazonProductFocus,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: visualTemplate(s),
    });
  }
}

function addInformationalBatch({ cluster, specs }) {
  for (const s of specs) {
    pushItem({
      type: "informational",
      cluster,
      slug: s.slug,
      primaryKeyword: s.primaryKeyword,
      searchIntentSummary: s.searchIntentSummary,
      title: s.title,
      targetTransactionalSlug: s.targetTransactionalSlug,
      amazonProductFocus: s.amazonProductFocus,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 1. printer-roll-compatibility (320 transactional / 15 informational)
// ============================================================================
const PRINTERS_32 = [
  "Zebra ZD421", "Zebra GK420d", "Zebra ZD621", "Zebra LP2844", "Zebra ZP450",
  "Zebra ZT231", "Zebra ZT411", "Zebra GC420d", "Zebra ZD220", "Zebra GX430t",
  "Rollo X1038", "Rollo Wireless", "Brother QL-800", "Brother QL-820NWB", "Brother QL-1110NWB",
  "Brother QL-700", "Dymo LabelWriter 450", "Dymo LabelWriter 4XL", "Dymo LabelWriter 550",
  "Dymo LabelWriter 5XL", "Munbyn ITPP941", "Munbyn RW402B", "Bixolon XD3-40d",
  "Bixolon SLP-DX420", "TSC DA210", "TSC TE200", "Honeywell PC42d", "Honeywell PD45",
  "Godex DT4x", "Phomemo 241BT", "Nelko PL70e", "Jadens JD-168BT",
];

const COMPAT_FORMATS_10 = [
  { key: "4x6 shipping", label: "4x6 Thermal Shipping Labels", focus: "4x6 direct thermal rolls" },
  { key: "2x1 barcode", label: "2x1 Barcode Sticker Rolls", focus: "2x1 thermal barcode labels" },
  { key: "2.25x1.25 upc", label: "2.25x1.25 UPC & FNSKU Rolls", focus: "2.25x1.25 FNSKU labels" },
  { key: "3x2 warehouse", label: "3x2 Warehouse Inventory Rolls", focus: "3x2 inventory labels" },
  { key: "4x2 shelf", label: "4x2 Shelf & Bin Labels", focus: "4x2 shelf edge labels" },
  { key: "1.5x1 small", label: "1.5x1 Small SKU Labels", focus: "1.5x1 SKU thermal rolls" },
  { key: "3x1 address", label: "3x1 Return Address & File Labels", focus: "3x1 address thermal labels" },
  { key: "2x2 circle", label: "2-Inch Circle Thermal Labels", focus: "2-inch round thermal stickers" },
  { key: "4x6 fanfold", label: "4x6 Fanfold Label Stacks", focus: "4x6 fanfold thermal stacks" },
  { key: "waterproof bopp", label: "Waterproof Synthetic Label Rolls", focus: "waterproof BOPP thermal rolls" },
];

const c1Trans = [];
for (const printer of PRINTERS_32) {
  for (const fmt of COMPAT_FORMATS_10) {
    const pSlug = slugify(printer);
    const fSlug = slugify(fmt.key);
    c1Trans.push({
      slug: `best-${fSlug}-labels-${pSlug}`,
      primaryKeyword: `best ${fmt.key} labels for ${printer.toLowerCase()}`,
      searchIntentSummary: `Commercial comparison of ${fmt.label} compatible with ${printer} core and OD limits.`,
      title: `Best ${fmt.label} for ${printer}: Core, OD & Cost Per 1,000`,
      amazonProductFocus: `${printer} ${fmt.focus}`,
      printer,
      fmt: fmt.label,
    });
  }
}
addTransactionalBatch({
  cluster: "printer-roll-compatibility",
  specs: c1Trans,
  visualTemplate: (s) => `Close-up commercial photo of ${s.printer} loaded with ${s.fmt} on a clean warehouse packing bench`,
});

const c1Info = [
  "how-to-measure-label-roll-core-and-outer-diameter",
  "zebra-1-inch-vs-3-inch-core-label-roll-differences",
  "dymo-550-rfid-chip-compatibility-explained",
  "brother-dk-drop-in-spool-vs-standard-thermal-rolls",
  "rollo-external-feed-max-roll-size-and-fanfold-guide",
  "how-to-calibrate-gap-and-black-mark-sensors-zebra",
  "203-dpi-vs-300-dpi-label-roll-sharpness-for-small-barcodes",
  "why-3-inch-core-rolls-jam-desktop-label-printers",
  "direct-thermal-vs-thermal-transfer-printer-roll-compatibility",
  "how-to-avoid-core-memory-curl-in-desktop-label-printers",
  "perforated-vs-non-perforated-label-rolls-for-high-speed-printing",
  "coated-side-in-vs-coated-side-out-label-winding-direction",
  "how-to-calculate-cost-per-1000-labels-for-any-printer",
  "munbyn-and-jadens-roll-compatibility-checklist",
  "desktop-vs-industrial-printer-media-bay-limits",
].map((slug, idx) => ({
  slug,
  primaryKeyword: slug.replace(/-/g, " "),
  searchIntentSummary: `Educational guide explaining ${slug.replace(/-/g, " ")} for office and warehouse printers.`,
  title: slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" "),
  targetTransactionalSlug: c1Trans[idx % c1Trans.length].slug,
  amazonProductFocus: "compatible thermal label rolls and printer calibration tools",
}));
addInformationalBatch({ cluster: "printer-roll-compatibility", specs: c1Info });

// ============================================================================
// 2. barcode-inventory-labels (220 transactional / 14 informational)
// ============================================================================
const BARCODE_SIZES = [
  "1x0.5 inch", "1.25x1 inch", "1.5x0.75 inch", "1.5x1 inch", "2x1 inch",
  "2.25x1.25 inch", "2.5x1.5 inch", "3x1 inch", "3x2 inch", "4x1 inch", "4x2 inch",
];
const BARCODE_APPS = [
  "Amazon FNSKU", "Retail UPC", "Warehouse SKU", "Pallet Rack", "Poly Bag",
  "Corrugated Carton", "Cold Storage", "Electronics Asset", "Pharmacy Bottle", "Parts Bin",
  "Apparel Polybag", "Book & Media", "Cosmetic Tube", "Hardware Jar", "E-commerce Return",
  "Lot & Batch", "Expiration Date", "Serial Number", "Case Pack", "Cross-Dock",
];

const c2Trans = [];
for (const sz of BARCODE_SIZES) {
  for (const app of BARCODE_APPS) {
    c2Trans.push({
      slug: `best-${slugify(sz)}-${slugify(app)}-barcode-labels`,
      primaryKeyword: `best ${sz} ${app.toLowerCase()} barcode labels`,
      searchIntentSummary: `Buyer guide comparing ${sz} thermal barcode rolls engineered for ${app} scanning.`,
      title: `Best ${sz} ${app} Barcode Labels: Adhesive & Scan Grade`,
      amazonProductFocus: `${sz} ${app} thermal barcode label rolls`,
    });
  }
}
addTransactionalBatch({
  cluster: "barcode-inventory-labels",
  specs: c2Trans,
  visualTemplate: (s) => `Realistic photo of ${s.amazonProductFocus} applied to inventory boxes beside a handheld barcode scanner`,
});

const c2Info = Array.from({ length: 14 }, (_, i) => {
  const topics = [
    ["how-to-choose-amazon-fnsku-label-size", "How to Choose the Right Amazon FNSKU Label Size"],
    ["code-128-vs-upc-a-barcode-label-minimum-width", "Code 128 vs UPC-A Barcode Label Minimum Width"],
    ["why-thermal-barcodes-fail-scanner-tests", "Why Thermal Barcodes Fail Handheld Scanner Tests"],
    ["permanent-vs-removable-adhesive-for-warehouse-bins", "Permanent vs Removable Adhesive for Warehouse Bins"],
    ["quiet-zone-requirements-for-203-dpi-barcode-rolls", "Quiet Zone Requirements for 203 DPI Barcode Rolls"],
    ["how-many-2x1-barcode-labels-fit-on-a-1-inch-core", "How Many 2x1 Barcode Labels Fit on a 1-Inch Core Roll"],
    ["direct-thermal-barcode-fade-time-in-warehouses", "Direct Thermal Barcode Fade Time in Warehouses"],
    ["best-adhesive-for-textured-corrugated-cartons", "Choosing Label Adhesive for Textured Corrugated Cartons"],
    ["poly-bag-suffocation-warning-and-sku-label-placement", "Poly Bag SKU Label Placement and Adhesive Guide"],
    ["300-dpi-vs-203-dpi-for-high-density-qr-codes", "300 DPI vs 203 DPI for High-Density QR Code Labels"],
    ["cold-chain-condensation-and-barcode-label-peeling", "Preventing Cold Chain Condensation and Barcode Peeling"],
    ["how-to-verify-ansi-barcode-print-contrast", "How to Verify ANSI Barcode Print Contrast on Thermal Rolls"],
    ["matte-vs-glossy-bopp-for-overhead-laser-scanners", "Matte vs Glossy BOPP Labels for Overhead Laser Scanners"],
    ["calculating-annual-sku-label-cost-per-1000-units", "Calculating Annual SKU Label Cost Per 1,000 Units"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational inventory barcode guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c2Trans[i * 10].slug,
    amazonProductFocus: "2x1 and 2.25x1.25 thermal barcode label rolls",
  };
});
addInformationalBatch({ cluster: "barcode-inventory-labels", specs: c2Info });

// ============================================================================
// 3. shipping-ecommerce-labels (180 transactional / 12 informational)
// ============================================================================
const SHIP_FORMATS = [
  "4x6 Roll 250-Pack", "4x6 Roll 500-Pack", "4x6 Roll 1000-Pack", "4x6 Fanfold 1000-Pack",
  "4x6 Fanfold 2000-Pack", "4x6 Fanfold 4000-Pack", "4x6 Bulk Case 6000-Pack", "4x6 Bulk Case 10000-Pack",
  "4x6 Waterproof", "4x6 Perforated", "4x6 Removable", "4x6 Heavy-Duty Poly",
  "4x8 Large Freight", "4x6 Eco BPA-Free", "4x6 Color-Coded",
];
const SHIP_CHANNELS = [
  "USPS Priority", "UPS Ground", "FedEx Express", "DHL International", "Amazon FBA",
  "Shopify Fulfillment", "Etsy Small Shop", "eBay High Volume", "Walmart WFS", "3PL Warehouse",
  "Cold Weather Shipping", "High-Humidity Freight",
];
const c3Trans = [];
for (const sf of SHIP_FORMATS) {
  for (const ch of SHIP_CHANNELS) {
    c3Trans.push({
      slug: `best-${slugify(sf)}-shipping-labels-${slugify(ch)}`,
      primaryKeyword: `best ${sf.toLowerCase()} shipping labels for ${ch.toLowerCase()}`,
      searchIntentSummary: `Commercial review of ${sf} thermal shipping labels optimized for ${ch} workflows.`,
      title: `Best ${sf} Shipping Labels for ${ch}: Cost Per 1,000`,
      amazonProductFocus: `${sf} 4x6 shipping labels for ${ch}`,
    });
  }
}
addTransactionalBatch({
  cluster: "shipping-ecommerce-labels",
  specs: c3Trans,
  visualTemplate: (s) => `Editorial photo of ${s.amazonProductFocus} stacked next to taped shipping cartons on an ecommerce packing station`,
});

const c3Info = Array.from({ length: 12 }, (_, i) => {
  const topics = [
    ["fanfold-vs-roll-4x6-shipping-labels-cost-comparison", "Fanfold vs Roll 4x6 Shipping Labels: Real Cost Per 1,000"],
    ["why-usps-ups-fedex-require-non-glossy-4x6-labels", "Why USPS, UPS & FedEx Prefer Matte 4x6 Thermal Labels"],
    ["how-to-store-bulk-4x6-thermal-labels-to-prevent-yellowing", "How to Store Bulk 4x6 Thermal Labels Without Yellowing"],
    ["perforated-vs-continuous-4x6-rolls-for-packing-tables", "Perforated vs Continuous 4x6 Rolls for Packing Tables"],
    ["what-causes-shipping-labels-to-peel-on-poly-mailers", "What Causes Shipping Labels to Peel on Poly Mailers"],
    ["4x6-vs-4x8-shipping-labels-when-to-upgrade", "4x6 vs 4x8 Shipping Labels: When Warehouses Upgrade"],
    ["bpa-free-vs-phenol-free-thermal-shipping-paper", "BPA-Free vs Phenol-Free Thermal Shipping Label Paper"],
    ["how-to-calculate-shipping-label-cost-per-order", "How to Calculate True Shipping Label Cost Per Order"],
    ["rain-and-snow-proofing-4x6-thermal-shipping-labels", "Weatherproofing 4x6 Thermal Labels for Rain and Snow"],
    ["amazon-fba-box-label-size-and-placement-rules", "Amazon FBA Box Label Size and Placement Rules"],
    ["why-thermal-shipping-labels-turn-black-in-heat", "Why Thermal Shipping Labels Turn Black in Delivery Trucks"],
    ["switching-from-inkjet-sheets-to-4x6-thermal-rolls", "Switching From Inkjet Label Sheets to 4x6 Thermal Rolls"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational ecommerce shipping guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c3Trans[i * 10].slug,
    amazonProductFocus: "4x6 fanfold and roll thermal shipping labels",
  };
});
addInformationalBatch({ cluster: "shipping-ecommerce-labels", specs: c3Info });

// ============================================================================
// 4. label-printers (180 transactional / 12 informational)
// ============================================================================
const PRINTER_TYPES = [
  "Direct Thermal 4x6", "Thermal Transfer Desktop", "300 DPI Barcode", "Industrial 3-Inch Core",
  "Bluetooth Mobile", "Wi-Fi Network", "Ethernet Warehouse", "USB Mac & Windows",
  "High-Speed 8 IPS", "Compact Retail Counter", "RFID Compatible", "Heavy-Duty 24/7",
  "Portable Pocket", "Peeler-Equipped", "Auto-Cutter",
];
const PRINTER_USECASES = [
  "Small Warehouse", "Retail Boutique", "Shopify Store", "Amazon FBA Prep",
  "Medical Lab", "Bakery & Food Prep", "Jewelry Shop", "Office Mailroom",
  "3PL Fulfillment", "Pharmacy Counter", "Auto Parts Shop", "Hardware Store",
];
const c4Trans = [];
for (const pt of PRINTER_TYPES) {
  for (const uc of PRINTER_USECASES) {
    c4Trans.push({
      slug: `best-${slugify(pt)}-label-printer-${slugify(uc)}`,
      primaryKeyword: `best ${pt.toLowerCase()} label printer for ${uc.toLowerCase()}`,
      searchIntentSummary: `Buyer comparison of ${pt} label printers for ${uc} teams, including roll media costs.`,
      title: `Best ${pt} Label Printer for ${uc} (Media Cost Compared)`,
      amazonProductFocus: `${pt} label printer for ${uc}`,
    });
  }
}
addTransactionalBatch({
  cluster: "label-printers",
  specs: c4Trans,
  visualTemplate: (s) => `Clean studio-style desk photo of a ${s.amazonProductFocus} printing a crisp label roll`,
});

const c4Info = Array.from({ length: 12 }, (_, i) => {
  const topics = [
    ["how-to-choose-between-203-dpi-and-300-dpi-label-printer", "How to Choose Between 203 DPI and 300 DPI Label Printers"],
    ["open-media-vs-chipped-rfid-label-printers-tco", "Open-Media vs Chipped Label Printers: 3-Year Media Cost"],
    ["desktop-vs-industrial-thermal-printer-break-even-volume", "Desktop vs Industrial Thermal Printer Break-Even Volume"],
    ["usb-vs-ethernet-vs-wifi-thermal-printers-for-warehouses", "USB vs Ethernet vs Wi-Fi Thermal Printers for Warehouses"],
    ["how-long-do-thermal-printheads-last-in-linear-inches", "How Long Do Thermal Printheads Last in Linear Inches"],
    ["direct-thermal-vs-laser-sheet-labels-cost-per-1000", "Direct Thermal Rolls vs Laser Sheet Labels: Cost Per 1,000"],
    ["auto-cutter-vs-tear-bar-vs-peel-off-module", "Auto-Cutter vs Tear Bar vs Peel-Off Module Explained"],
    ["mac-and-chromebook-thermal-printer-driver-setup", "Mac and Chromebook Thermal Printer Setup Guide"],
    ["print-speed-ips-explained-for-shipping-stations", "Print Speed (IPS) Explained for Busy Shipping Stations"],
    ["zpl-vs-tspl-vs-escpos-printer-languages-explained", "ZPL vs TSPL vs ESC/POS Printer Languages Explained"],
    ["how-to-reduce-label-printer-jams-and-skewed-feeds", "How to Reduce Label Printer Jams and Skewed Feeds"],
    ["portable-bluetooth-vs-desktop-4x6-printers", "Portable Bluetooth vs Desktop 4x6 Label Printers"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational hardware guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c4Trans[i * 10].slug,
    amazonProductFocus: "open-media direct thermal and thermal transfer label printers",
  };
});
addInformationalBatch({ cluster: "label-printers", specs: c4Info });

// ============================================================================
// 5. retail-price-pos-labels (160 transactional / 10 informational)
// ============================================================================
const RETAIL_TYPES = [
  "Monarch 1131 Price Gun", "Monarch 1110 Price Gun", "Monarch 1136 Two-Line",
  "Garvey 22-66 Price Gun", "Garvey 22-77", "Sato PB2-180", "Jewelry Barbell Dumbbell",
  "Tamper-Evident Security", "Shelf Edge Price", "Hang Tag Thermal",
  "Clothing Size Sticker", "Clearance Sale Red", "POS 80mm Receipt",
  "POS 58mm Receipt", "Deli Scale 58x40", "Deli Scale 58x60",
];
const RETAIL_STORES = [
  "Grocery & Mini Mart", "Boutique Apparel", "Jewelry & Watch", "Thrift & Consignment",
  "Pharmacy & Health", "Bakery & Cafe", "Liquor & Wine", "Hardware & Garden",
  "Toy & Gift Shop", "Optical & Eyewear",
];
const c5Trans = [];
for (const rt of RETAIL_TYPES) {
  for (const rs of RETAIL_STORES) {
    c5Trans.push({
      slug: `best-${slugify(rt)}-labels-${slugify(rs)}`,
      primaryKeyword: `best ${rt.toLowerCase()} labels for ${rs.toLowerCase()}`,
      searchIntentSummary: `Commercial guide comparing ${rt} rolls and tags for ${rs} stores.`,
      title: `Best ${rt} Labels for ${rs}: Fit & Cost Per 1,000`,
      amazonProductFocus: `${rt} label rolls for ${rs}`,
    });
  }
}
addTransactionalBatch({
  cluster: "retail-price-pos-labels",
  specs: c5Trans,
  visualTemplate: (s) => `Retail counter photo showing ${s.amazonProductFocus} next to neatly priced store merchandise`,
});

const c5Info = Array.from({ length: 10 }, (_, i) => {
  const topics = [
    ["how-to-load-monarch-1131-and-1110-price-gun-rolls", "How to Load Monarch 1131 and 1110 Price Gun Label Rolls"],
    ["removable-vs-freezer-vs-permanent-retail-price-labels", "Removable vs Freezer vs Permanent Retail Price Labels"],
    ["jewelry-dumbbell-tag-sizing-for-rings-and-necklaces", "Jewelry Barbell Tag Sizing for Rings and Necklaces"],
    ["security-slit-tamper-evident-price-labels-explained", "Security Slit Tamper-Evident Price Labels Explained"],
    ["58mm-vs-80mm-thermal-pos-receipt-roll-diameters", "58mm vs 80mm Thermal POS Receipt Roll Diameters"],
    ["deli-scale-label-compatibility-cas-ishida-mettler", "Deli Scale Label Compatibility: CAS, Ishida & Mettler"],
    ["how-to-prevent-price-tag-residue-on-glass-and-wood", "How to Prevent Price Tag Adhesive Residue on Glass"],
    ["one-line-vs-two-line-price-gun-rolls-for-sku-coding", "One-Line vs Two-Line Price Gun Rolls for SKU Coding"],
    ["color-coding-consignment-markdown-labels-by-month", "Color-Coding Consignment Markdown Labels by Month"],
    ["bpa-free-pos-receipt-rolls-compliance-and-storage", "BPA-Free POS Receipt Rolls: Compliance and Storage"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational retail POS labeling guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c5Trans[i * 10].slug,
    amazonProductFocus: "price gun rolls, jewelry tags, and POS thermal paper",
  };
});
addInformationalBatch({ cluster: "retail-price-pos-labels", specs: c5Info });

// ============================================================================
// 6. specialty-material-labels (120 transactional / 10 informational)
// ============================================================================
const SPEC_MATS = [
  "Waterproof BOPP", "Freezer-Grade Cryo", "Matte Polypropylene", "Glossy Polyester PET",
  "High-Temp Polyimide", "GHS Chemical Drum", "Removable Clean-Peel", "Color-Coded Thermal",
  "Tamper-Proof Void", "Eco Compostable Paper", "Opaque Blockout Cover-Up", "Heavy-Duty Vinyl",
];
const SPEC_DIMS = [
  "4x6 inch", "4x2 inch", "3x2 inch", "3x1 inch", "2x1 inch",
  "2.25x1.25 inch", "2x2 inch", "1.5x1 inch", "1x1 inch", "4x4 inch",
];
const c6Trans = [];
for (const sm of SPEC_MATS) {
  for (const sd of SPEC_DIMS) {
    c6Trans.push({
      slug: `best-${slugify(sm)}-${slugify(sd)}-label-rolls`,
      primaryKeyword: `best ${sm.toLowerCase()} ${sd} label rolls`,
      searchIntentSummary: `Buyer comparison of ${sm} ${sd} label rolls for demanding environments.`,
      title: `Best ${sm} ${sd} Label Rolls: Durability & Printer Fit`,
      amazonProductFocus: `${sm} ${sd} thermal label rolls`,
    });
  }
}
addTransactionalBatch({
  cluster: "specialty-material-labels",
  specs: c6Trans,
  visualTemplate: (s) => `Realistic industrial photo of ${s.amazonProductFocus} tested on cold, damp, or chemical-resistant containers`,
});

const c6Info = Array.from({ length: 10 }, (_, i) => {
  const topics = [
    ["bopp-vs-vinyl-vs-polyester-thermal-label-durability", "BOPP vs Vinyl vs Polyester Thermal Label Durability"],
    ["minimum-application-temperature-for-freezer-labels", "Minimum Application Temperature for Freezer Label Adhesives"],
    ["ghs-bs5609-chemical-drum-label-requirements", "GHS and BS5609 Chemical Drum Label Requirements"],
    ["when-you-need-opaque-blockout-cover-up-labels", "When You Need Opaque Blockout Cover-Up Labels"],
    ["direct-thermal-bopp-vs-thermal-transfer-bopp", "Direct Thermal BOPP vs Thermal Transfer BOPP Explained"],
    ["acrylic-vs-hot-melt-rubber-label-adhesives", "Acrylic vs Hot-Melt Rubber Label Adhesives Compared"],
    ["high-temperature-polyimide-labels-for-pcb-and-metal", "High-Temperature Polyimide Labels for Electronics and Metal"],
    ["how-long-removable-adhesive-stays-clean-peel", "How Long Removable Label Adhesive Stays Clean-Peel"],
    ["color-coded-warehouse-zone-labeling-system", "Building a Color-Coded Warehouse Zone Labeling System"],
    ["moisture-and-oil-resistance-in-kitchen-prep-labels", "Moisture and Oil Resistance in Kitchen Prep Labels"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational specialty label material guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c6Trans[i * 10].slug,
    amazonProductFocus: "waterproof BOPP, freezer-grade, and synthetic thermal label rolls",
  };
});
addInformationalBatch({ cluster: "specialty-material-labels", specs: c6Info });

// ============================================================================
// 7. thermal-transfer-ribbons (110 transactional / 9 informational)
// ============================================================================
const RIBBON_FORMULAS = [
  "Standard Wax", "Resin-Enhanced Wax", "Wax-Resin Hybrid", "Full Resin", "Textile Washable Resin",
];
const RIBBON_SPECS = [
  "4.33x984ft 1-Inch Core", "4.33x244ft 0.5-Inch Core", "4.33x1476ft Industrial",
  "3.3x984ft 1-Inch Core", "2.52x984ft 1-Inch Core", "2.2x244ft 0.5-Inch Core",
  "4.09x244ft Zebra Desktop", "4.33x984ft Coated Side In",
  "4.33x984ft Coated Side Out", "4.33x361ft Sato Core", "3.15x984ft 1-Inch Core",
  "1.57x984ft Narrow", "4.33x984ft White Resin", "4.33x984ft Red Wax",
  "4.33x984ft Blue Wax", "2.0x984ft Wax-Resin", "4.33x1968ft High-Capacity",
  "4.33x244ft ZD421 Cartridge", "4.33x244ft TSC Desktop", "4.33x984ft Honeywell",
  "4.33x984ft Brother TD-4T", "4.33x984ft Godex",
];
const c7Trans = [];
for (const rf of RIBBON_FORMULAS) {
  for (const rs of RIBBON_SPECS) {
    c7Trans.push({
      slug: `best-${slugify(rf)}-ribbon-${slugify(rs)}`,
      primaryKeyword: `best ${rf.toLowerCase()} thermal transfer ribbon ${rs.toLowerCase()}`,
      searchIntentSummary: `Commercial comparison of ${rf} thermal transfer ribbons in ${rs} format.`,
      title: `Best ${rf} Ribbon (${rs}): Printer Fit & Scratch Resistance`,
      amazonProductFocus: `${rf} thermal transfer ribbon ${rs}`,
    });
  }
}
addTransactionalBatch({
  cluster: "thermal-transfer-ribbons",
  specs: c7Trans,
  visualTemplate: (s) => `Close-up photo of ${s.amazonProductFocus} spools beside a thermal transfer barcode printer`,
});

const c7Info = Array.from({ length: 9 }, (_, i) => {
  const topics = [
    ["wax-vs-wax-resin-vs-resin-thermal-transfer-ribbons", "Wax vs Wax-Resin vs Resin Thermal Transfer Ribbons"],
    ["how-to-check-coated-side-in-vs-coated-side-out-ribbon", "How to Check Coated Side In (CSI) vs Coated Side Out (CSO)"],
    ["0-5-inch-vs-1-inch-core-thermal-transfer-ribbons", "0.5-Inch vs 1-Inch Core Thermal Transfer Ribbons"],
    ["why-ribbon-width-must-be-wider-than-label-stock", "Why Thermal Ribbon Width Must Exceed Label Stock Width"],
    ["matching-ribbon-chemistry-to-paper-bopp-and-pet", "Matching Ribbon Chemistry to Paper, BOPP, and Polyester"],
    ["how-to-prevent-ribbon-wrinkling-and-snapping", "How to Prevent Thermal Transfer Ribbon Wrinkling and Snapping"],
    ["calculating-ribbon-rolls-needed-per-1000-labels", "Calculating How Many Ribbon Rolls You Need Per 1,000 Labels"],
    ["zebra-zd421t-ribbon-cartridge-vs-open-spool-cost", "Zebra ZD421t Ribbon Cartridge vs Open Spool Cost Per 1,000"],
    ["anti-static-ribbon-backcoating-and-printhead-life", "How Anti-Static Ribbon Backcoating Extends Printhead Life"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational thermal transfer ribbon guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c7Trans[i * 10].slug,
    amazonProductFocus: "wax, wax-resin, and resin thermal transfer ribbons",
  };
});
addInformationalBatch({ cluster: "thermal-transfer-ribbons", specs: c7Info });

// ============================================================================
// 8. holders-dispensers-accessories (90 transactional / 6 informational)
// ============================================================================
const ACC_TYPES = [
  "External Roll & Fanfold Holder", "Electric Automatic Label Dispenser",
  "Manual Desktop Label Dispenser", "Powered Label Rewinder",
  "Wall-Mount Multi-Roll Dispenser", "Heavy-Duty 3-Inch Core Stand",
  "Handheld Label Applicator Gun", "Dual-Track Fanfold Tray", "Compact Under-Printer Stand",
];
const ACC_CONTEXTS = [
  "Rollo & Munbyn", "Zebra Desktop Printers", "Warehouse Packing Table",
  "Retail Checkout Counter", "3-Inch Core Industrial Rolls", "4x6 Fanfold Stacks",
  "Small Barcode Rolls", "High-Volume Fulfillment", "Assembly Line Labeling", "Pharmacy & Lab Bench",
];
const c8Trans = [];
for (const at of ACC_TYPES) {
  for (const ac of ACC_CONTEXTS) {
    c8Trans.push({
      slug: `best-${slugify(at)}-${slugify(ac)}`,
      primaryKeyword: `best ${at.toLowerCase()} for ${ac.toLowerCase()}`,
      searchIntentSummary: `Buyer guide comparing ${at} units built for ${ac}.`,
      title: `Best ${at} for ${ac}`,
      amazonProductFocus: `${at} for ${ac}`,
    });
  }
}
addTransactionalBatch({
  cluster: "holders-dispensers-accessories",
  specs: c8Trans,
  visualTemplate: (s) => `Practical packing station photo featuring a ${s.amazonProductFocus} feeding labels smoothly`,
});

const c8Info = Array.from({ length: 6 }, (_, i) => {
  const topics = [
    ["external-roll-holder-vs-internal-bay-when-to-upgrade", "External Roll Holder vs Internal Bay: When to Upgrade"],
    ["how-automatic-label-dispensers-speed-up-packing", "How Automatic Label Dispensers Speed Up Packing Lines"],
    ["choosing-label-rewinder-core-size-and-tension", "Choosing a Label Rewinder: Core Size and Tension Guide"],
    ["manual-towa-style-label-applicator-sizing-guide", "Manual Label Applicator Gun Sizing and Gap Sensor Guide"],
    ["ergonomic-packing-station-layout-for-4x6-printers", "Ergonomic Packing Station Layout for 4x6 Thermal Printers"],
    ["how-to-feed-3-inch-core-rolls-into-a-desktop-printer", "How to Feed 3-Inch Core Industrial Rolls Into a Desktop Printer"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational accessories guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c8Trans[i * 10].slug,
    amazonProductFocus: "external label roll holders, dispensers, and rewinders",
  };
});
addInformationalBatch({ cluster: "holders-dispensers-accessories", specs: c8Info });

// ============================================================================
// 9. office-asset-labels (70 transactional / 6 informational)
// ============================================================================
const OFF_TYPES = [
  "Return Address 1.1x3.5", "File Folder Tab", "IT Asset & Serial Tag",
  "Self-Laminating Cable Wrap", "Visitor Name Badge", "Postage Stamp Roll",
  "Name & Binder Spine",
];
const OFF_TARGETS = [
  "Dymo 450 & 550", "Brother QL-800 & QL-820", "Zebra Desktop",
  "Corporate Mailroom", "School & Library", "IT Helpdesk", "Law & Accounting",
  "Medical Clinic", "Coworking Space", "Home Office",
];
const c9Trans = [];
for (const ot of OFF_TYPES) {
  for (const ota of OFF_TARGETS) {
    c9Trans.push({
      slug: `best-${slugify(ot)}-labels-${slugify(ota)}`,
      primaryKeyword: `best ${ot.toLowerCase()} labels for ${ota.toLowerCase()}`,
      searchIntentSummary: `Commercial review of ${ot} thermal labels tailored for ${ota}.`,
      title: `Best ${ot} Labels for ${ota}`,
      amazonProductFocus: `${ot} labels for ${ota}`,
    });
  }
}
addTransactionalBatch({
  cluster: "office-asset-labels",
  specs: c9Trans,
  visualTemplate: (s) => `Clean modern office desk photo showing ${s.amazonProductFocus} organized on folders or equipment`,
});

const c9Info = Array.from({ length: 6 }, (_, i) => {
  const topics = [
    ["dymo-30252-vs-brother-dk-1201-address-label-comparison", "Dymo 30252 vs Brother DK-1201 Address Label Comparison"],
    ["how-to-label-network-cables-with-self-laminating-wraps", "How to Label Network Cables With Self-Laminating Wraps"],
    ["tamper-evident-it-asset-tags-for-laptops-and-monitors", "Tamper-Evident IT Asset Tags for Laptops and Monitors"],
    ["non-adhesive-vs-adhesive-visitor-badge-rolls", "Non-Adhesive vs Adhesive Thermal Visitor Badge Rolls"],
    ["color-coded-file-folder-tab-rolls-for-medical-offices", "Color-Coded File Folder Tab Rolls for Medical Offices"],
    ["archival-lifespan-of-direct-thermal-office-labels", "Archival Lifespan of Direct Thermal Office Labels"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational office labeling guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c9Trans[i * 10].slug,
    amazonProductFocus: "office address, file folder, and IT asset thermal labels",
  };
});
addInformationalBatch({ cluster: "office-asset-labels", specs: c9Info });

// ============================================================================
// 10. printer-maintenance-supplies (50 transactional / 6 informational)
// ============================================================================
const MAINT_ITEMS = [
  "99.9% IPA Cleaning Pen", "Thermal Cleaning Card", "Replacement Platen Roller",
  "Anti-Static Dust Cover", "Printhead & Roller Kit",
];
const MAINT_PRINTERS = [
  "Zebra ZD421 & GK420d", "Zebra ZT231 & ZT411", "Rollo & Munbyn",
  "Brother QL Series", "Dymo LabelWriter", "Bixolon & TSC",
  "Honeywell & Godex", "Epson & POS Receipt", "Mobile Bluetooth Printers", "All 4-Inch Thermal Printers",
];
const c10Trans = [];
for (const mi of MAINT_ITEMS) {
  for (const mp of MAINT_PRINTERS) {
    c10Trans.push({
      slug: `best-${slugify(mi)}-${slugify(mp)}`,
      primaryKeyword: `best ${mi.toLowerCase()} for ${mp.toLowerCase()}`,
      searchIntentSummary: `Buyer guide for ${mi} compatible with ${mp} thermal printers.`,
      title: `Best ${mi} for ${mp}`,
      amazonProductFocus: `${mi} for ${mp}`,
    });
  }
}
addTransactionalBatch({
  cluster: "printer-maintenance-supplies",
  specs: c10Trans,
  visualTemplate: (s) => `Close-up maintenance photo showing ${s.amazonProductFocus} beside an open thermal printhead`,
});

const c10Info = Array.from({ length: 6 }, (_, i) => {
  const topics = [
    ["how-to-clean-thermal-printhead-with-isopropyl-alcohol", "How to Clean a Thermal Printhead With Isopropyl Alcohol"],
    ["fixing-white-vertical-lines-on-thermal-shipping-labels", "Fixing White Vertical Lines on Thermal Shipping Labels"],
    ["when-to-replace-a-worn-thermal-printer-platen-roller", "When to Replace a Worn Thermal Printer Platen Roller"],
    ["how-often-to-clean-zebra-and-rollo-printheads", "How Often to Clean Zebra and Rollo Printheads (Per Roll Rule)"],
    ["removing-melted-label-adhesive-from-printhead-elements", "Removing Melted Label Adhesive From Printhead Elements"],
    ["preventing-label-dust-buildup-in-warehouse-printers", "Preventing Label Dust Buildup in Warehouse Printers"],
  ][i];
  return {
    slug: topics[0],
    primaryKeyword: topics[0].replace(/-/g, " "),
    searchIntentSummary: `Educational printer maintenance guide: ${topics[1]}.`,
    title: topics[1],
    targetTransactionalSlug: c10Trans[i * 5].slug,
    amazonProductFocus: "IPA thermal printhead cleaning pens, cleaning cards, and platen rollers",
  };
});
addInformationalBatch({ cluster: "printer-maintenance-supplies", specs: c10Info });

// Write compact NDJSON (1 line per item)
const ndjson = items.map((it) => JSON.stringify(it)).join("\n") + "\n";
fs.writeFileSync(OUT_PATH, ndjson);

const transCount = items.filter((i) => i.type === "transactional").length;
const infoCount = items.filter((i) => i.type === "informational").length;
console.log(`Generated ${OUT_PATH}: total=${items.length}, transactional=${transCount}, informational=${infoCount}`);
