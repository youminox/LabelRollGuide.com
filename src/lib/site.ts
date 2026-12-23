export const SITE_NAME = "LabelRollGuide";
export const SITE_DOMAIN = "LabelRollGuide.com";
export const SITE_URL = "https://labelrollguide.com";
export const SITE_TAGLINE = "Thermal Printer Label Roll Compatibility & Cost-Per-1,000 Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "printer-roll-compatibility",
    name: "Printer & Roll Compatibility",
    shortName: "Printer Compatibility",
    description:
      "Verified roll widths, max outer diameters (OD), core sizes (1\", 1.5\", 3\"), and direct thermal vs thermal transfer compatibility by printer model.",
    transactionalTarget: 320,
    informationalTarget: 15,
  },
  {
    id: "barcode-inventory-labels",
    name: "Barcode & Inventory Labels",
    shortName: "Barcode & Inventory",
    description:
      "UPC, Amazon FNSKU, SKU shelf tags, and warehouse bin labels sized for 203 DPI and 300 DPI thermal scanners.",
    transactionalTarget: 220,
    informationalTarget: 14,
  },
  {
    id: "shipping-ecommerce-labels",
    name: "Shipping & Ecommerce Labels",
    shortName: "Shipping Labels",
    description:
      "4x6 thermal rolls, fanfold stacks, bulk commercial packs, and carrier-compliant labels for USPS, UPS, FedEx, DHL, and FBA.",
    transactionalTarget: 180,
    informationalTarget: 12,
  },
  {
    id: "label-printers",
    name: "Thermal & Barcode Label Printers",
    shortName: "Label Printers",
    description:
      "Desktop, industrial 3-inch core, 300 DPI, and Bluetooth mobile label printers compared by speed, duty cycle, and media cost.",
    transactionalTarget: 180,
    informationalTarget: 12,
  },
  {
    id: "retail-price-pos-labels",
    name: "Retail Price & POS Labels",
    shortName: "Retail & Price Tags",
    description:
      "Price gun rolls, jewelry dumbbell tags, hang tags, shelf talkers, and tamper-evident retail security seals.",
    transactionalTarget: 160,
    informationalTarget: 10,
  },
  {
    id: "specialty-material-labels",
    name: "Specialty & Weatherproof Materials",
    shortName: "Specialty Materials",
    description:
      "Waterproof BOPP, freezer-grade adhesive, chemical GHS labels, high-heat polyimide, and color-coded warehouse rolls.",
    transactionalTarget: 120,
    informationalTarget: 10,
  },
  {
    id: "thermal-transfer-ribbons",
    name: "Thermal Transfer Ribbons",
    shortName: "Thermal Ribbons",
    description:
      "Wax, wax-resin, and full-resin ribbons matched by width, length, 0.5-inch vs 1-inch core, and coated-side orientation.",
    transactionalTarget: 110,
    informationalTarget: 9,
  },
  {
    id: "holders-dispensers-accessories",
    name: "Roll Holders, Dispensers & Rewinders",
    shortName: "Holders & Dispensers",
    description:
      "External desktop roll stands, fanfold trays, electric automatic label peelers, and powered label rewinders.",
    transactionalTarget: 90,
    informationalTarget: 6,
  },
  {
    id: "office-asset-labels",
    name: "Office, File & Asset Labels",
    shortName: "Office & Asset",
    description:
      "File folder tabs, return address rolls, IT asset tracking tags, visitor badges, and self-laminating cable wraps.",
    transactionalTarget: 70,
    informationalTarget: 6,
  },
  {
    id: "printer-maintenance-supplies",
    name: "Printhead Cleaning & Maintenance",
    shortName: "Maintenance Supplies",
    description:
      "IPA thermal printhead cleaning pens, pre-saturated cleaning cards, replacement platen rollers, and dust covers.",
    transactionalTarget: 50,
    informationalTarget: 6,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
