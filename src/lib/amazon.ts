export const AMAZON_TAG_US = "labelrollguide-20";
export const AMAZON_TAG_ES = "labelrollguide-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "roll"
    | "printer"
    | "ribbon"
    | "holder"
    | "maintenance"
    | "retail";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=labelrollguide-21
 * - USA & Americas (US): amazon.com with tag=labelrollguide-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or Americas
 * based on browser timezone and language locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }

    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  THERMAL_4X6_ROLL: {
    id: "thermal-4x6-roll",
    badge: "Best Value 4x6 Roll",
    title: "4x6 Direct Thermal Shipping Label Rolls (1\" Core, Perforated)",
    subtitle:
      "Commercial-grade permanent adhesive rolls compatible with Zebra, Rollo, Munbyn, Jadens, and desktop 4-inch thermal printers.",
    features: [
      "1-inch core with 4-inch outer diameter fits internal desktop bays",
      "Perforated between every 4x6 label for clean manual tear-off",
      "Smudge-resistant topcoat for crisp 203 DPI and 300 DPI barcodes",
    ],
    categoryType: "roll",
    queryUS: "4x6 direct thermal shipping labels 1 inch core roll",
    queryES: "etiquetas termicas 100x150 mm rollo nucleo 25mm",
    ctaLabel: "Check Price on Amazon",
  },
  THERMAL_4X6_FANFOLD: {
    id: "thermal-4x6-fanfold",
    badge: "Lowest Cost Per 1,000",
    title: "4x6 Fanfold Direct Thermal Labels (1,000–4,000 Pack)",
    subtitle:
      "Zero-curl stacked labels that feed behind external-feed printers like Rollo and Zebra ZD421 without frequent roll swaps.",
    features: [
      "Lies completely flat without core memory curl",
      "Cuts cost per 1,000 labels by 15–25% vs small desktop rolls",
      "Moisture- and oil-resistant coating for USPS, UPS, and FedEx",
    ],
    categoryType: "roll",
    queryUS: "4x6 fanfold direct thermal shipping labels 2000 pack",
    queryES: "etiquetas termicas 100x150 mm fanfold plegadas",
    ctaLabel: "View Bulk Packs on Amazon",
  },
  BARCODE_2X1_ROLL: {
    id: "barcode-2x1-roll",
    badge: "Top FNSKU & SKU Pick",
    title: "2x1 Inch Direct Thermal Barcode Labels (1,000–1,300/Roll)",
    subtitle:
      "High-contrast matte white labels sized for Amazon FNSKU, UPC product stickers, and retail shelf SKU tags.",
    features: [
      "1-inch core fits Zebra GK420d, ZD421, LP2844, and Rollo",
      "Strong acrylic adhesive grips corrugated boxes and poly bags",
      "BPA-free thermal paper with sharp black barcode contrast",
    ],
    categoryType: "roll",
    queryUS: "2x1 direct thermal barcode labels 1 inch core roll",
    queryES: "etiquetas termicas codigo barras 50x25 mm rollo",
    ctaLabel: "Check Barcode Rolls on Amazon",
  },
  ZEBRA_ZD421_PRINTER: {
    id: "zebra-zd421",
    badge: "Office & Warehouse Standard",
    title: "Zebra ZD421 Direct Thermal Desktop Label Printer",
    subtitle:
      "Reliable 4-inch desktop workhorse accepting 1-inch core rolls up to 5-inch OD with open media compatibility.",
    features: [
      "Supports 1-inch and 1.5-inch cores up to 5-inch outer diameter",
      "Movable media sensor handles gaps, notches, and black marks",
      "USB, Ethernet, and optional wireless connectivity for POS & WMS",
    ],
    categoryType: "printer",
    queryUS: "Zebra ZD421 direct thermal label printer",
    queryES: "Zebra ZD421 impresora etiquetas termica",
    ctaLabel: "Check Printer Price on Amazon",
  },
  ROLLO_EXTERNAL_HOLDER: {
    id: "rollo-holder",
    badge: "Must-Have Accessory",
    title: "Universal External Label Roll & Fanfold Holder",
    subtitle:
      "Lets compact desktop printers run oversized 3-inch core industrial rolls or 4,000-label fanfold stacks.",
    features: [
      "Holds both 1-inch to 3-inch core rolls and flat fanfold stacks",
      "Reduces media jams and lowers cost per 1,000 labels",
      "Compact footprint fits beside Rollo, Zebra, Munbyn, and Dymo",
    ],
    categoryType: "holder",
    queryUS: "external thermal label roll and fanfold holder stand",
    queryES: "soporte externo rollos etiquetas termicas fanfold",
    ctaLabel: "View Roll Holders on Amazon",
  },
  WAX_RIBBON_433: {
    id: "wax-ribbon-433",
    badge: "Thermal Transfer Essential",
    title: "4.33\" x 984' (110mm x 300m) Thermal Transfer Wax Ribbon (1\" Core)",
    subtitle:
      "Industrial resin-enhanced wax ribbon for coated paper, shipping cartons, and long-life warehouse rack labels.",
    features: [
      "Coated Side Out (CSO) compatibility for Zebra, TSC, and Sato",
      "Anti-static backcoat protects printheads from premature wear",
      "Dense black print for Grade-A barcode scanner readability",
    ],
    categoryType: "ribbon",
    queryUS: "4.33 x 984 thermal transfer wax ribbon 1 inch core",
    queryES: "ribbon cera 110mm x 300m transferencia termica",
    ctaLabel: "Check Ribbons on Amazon",
  },
  CLEANING_PENS: {
    id: "cleaning-pens",
    badge: "Printhead Saver",
    title: "99.9% IPA Thermal Printhead Cleaning Pens & Cards",
    subtitle:
      "Removes adhesive residue and paper dust in seconds to prevent white vertical lines on barcodes.",
    features: [
      "Safe for Zebra, Brother, Dymo, Rollo, and POS receipt printers",
      "Extends thermal printhead life by up to 3x",
      "Individually sealed IPA swabs and cards for zero evaporation",
    ],
    categoryType: "maintenance",
    queryUS: "thermal printhead cleaning pens isopropyl alcohol",
    queryES: "lapiz limpiador cabezal impresora termica",
    ctaLabel: "Shop Cleaning Kits on Amazon",
  },
};

export function getClusterCatalogItem(cluster: string): AmazonProductRecommendation {
  switch (cluster) {
    case "barcode-inventory-labels":
      return CATALOG.BARCODE_2X1_ROLL;
    case "shipping-ecommerce-labels":
      return CATALOG.THERMAL_4X6_FANFOLD;
    case "label-printers":
      return CATALOG.ZEBRA_ZD421_PRINTER;
    case "thermal-transfer-ribbons":
      return CATALOG.WAX_RIBBON_433;
    case "holders-dispensers-accessories":
      return CATALOG.ROLLO_EXTERNAL_HOLDER;
    case "printer-maintenance-supplies":
      return CATALOG.CLEANING_PENS;
    default:
      return CATALOG.THERMAL_4X6_ROLL;
  }
}
