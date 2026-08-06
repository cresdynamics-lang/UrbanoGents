export type MeasureUnit = "in" | "cm";
export type SizeSystem = "EU" | "UK" | "US";
export type ProductSizeType = "footwear" | "pants" | "tops";

/** Men's FIND MY FIT — body measurements + UK dress size equivalent */
export type FitRow = {
  size: string; // XS–4XL display / canonical letter for tops
  stored: string; // value matching product variant sizes when applicable
  chestIn: [number, number];
  waistIn: [number, number];
  hipsIn: [number, number];
  uk: string;
};

export const TOPS_FIT: FitRow[] = [
  { size: "XS", stored: "S", chestIn: [34, 36], waistIn: [28, 30], hipsIn: [34, 36], uk: "34" },
  { size: "S", stored: "S", chestIn: [36, 38], waistIn: [30, 32], hipsIn: [36, 38], uk: "36" },
  { size: "M", stored: "M", chestIn: [38, 40], waistIn: [32, 34], hipsIn: [38, 40], uk: "38" },
  { size: "L", stored: "L", chestIn: [40, 42], waistIn: [34, 36], hipsIn: [40, 42], uk: "40" },
  { size: "XL", stored: "XL", chestIn: [42, 44], waistIn: [36, 38], hipsIn: [42, 44], uk: "42" },
  { size: "2XL", stored: "XXL", chestIn: [44, 46], waistIn: [38, 40], hipsIn: [44, 46], uk: "44" },
  { size: "3XL", stored: "XXL", chestIn: [46, 48], waistIn: [40, 42], hipsIn: [46, 48], uk: "46" },
  { size: "4XL", stored: "XXL", chestIn: [48, 50], waistIn: [42, 44], hipsIn: [48, 50], uk: "48" },
];

/** Trousers — waist-led FIND MY FIT */
export const PANTS_FIT: FitRow[] = [
  { size: "28", stored: "28", chestIn: [34, 36], waistIn: [27, 28], hipsIn: [34, 35], uk: "28" },
  { size: "30", stored: "30", chestIn: [36, 38], waistIn: [29, 30], hipsIn: [36, 37], uk: "30" },
  { size: "32", stored: "32", chestIn: [38, 40], waistIn: [31, 32], hipsIn: [38, 39], uk: "32" },
  { size: "34", stored: "34", chestIn: [40, 42], waistIn: [33, 34], hipsIn: [40, 41], uk: "34" },
  { size: "36", stored: "36", chestIn: [42, 44], waistIn: [35, 36], hipsIn: [42, 43], uk: "36" },
  { size: "38", stored: "38", chestIn: [44, 46], waistIn: [37, 38], hipsIn: [44, 45], uk: "38" },
  { size: "40", stored: "40", chestIn: [46, 48], waistIn: [39, 40], hipsIn: [46, 47], uk: "40" },
];

export const FOOTWEAR_MAP: Record<SizeSystem, string>[] = [
  { EU: "39", UK: "5", US: "6" },
  { EU: "40", UK: "6", US: "7" },
  { EU: "41", UK: "7", US: "8" },
  { EU: "42", UK: "8", US: "9" },
  { EU: "43", UK: "9", US: "10" },
  { EU: "44", UK: "10", US: "11" },
  { EU: "45", UK: "11", US: "12" },
  { EU: "46", UK: "12", US: "13" },
];

export function detectSizeType(product: {
  slug: string;
  name?: string;
  categories?: { category: { slug: string; name: string } }[];
}): ProductSizeType {
  const hay = [
    product.slug,
    product.name || "",
    ...(product.categories?.map((c) => `${c.category.slug} ${c.category.name}`) || []),
  ]
    .join(" ")
    .toLowerCase();

  if (/sandal|shoe|slide|loafer|footwear|boot/.test(hay)) return "footwear";
  if (/pant|trouser|jean|chino|short/.test(hay)) return "pants";
  return "tops";
}

export function fitRowsForType(type: ProductSizeType): FitRow[] {
  if (type === "pants") return PANTS_FIT;
  return TOPS_FIT;
}

export function inchesToCm(n: number) {
  return Math.round(n * 2.54);
}

export function formatRange(min: number, max: number, unit: MeasureUnit) {
  if (unit === "cm") return `${inchesToCm(min)} - ${inchesToCm(max)}`;
  return `${min} - ${max}`;
}

export function findFitRow(type: ProductSizeType, storedSize: string): FitRow | undefined {
  const rows = fitRowsForType(type);
  const exact = rows.find((r) => r.size === storedSize);
  if (exact) return exact;
  if (storedSize === "XXL") return rows.find((r) => r.size === "2XL");
  // Prefer letter row that equals stored (S→S, not XS→S)
  const sameLetter = rows.find((r) => r.stored === storedSize && r.size === storedSize);
  if (sameLetter) return sameLetter;
  return rows.find((r) => r.stored === storedSize);
}

/** Map a FIND MY FIT row to an in-stock product variant size when possible */
export function variantSizeForFit(
  fit: FitRow,
  available: { size: string; stock: number }[]
): string | undefined {
  const aliases = [fit.size, fit.stored];
  if (fit.size === "2XL" || fit.size === "3XL" || fit.size === "4XL") aliases.push("XXL");
  if (fit.size === "XS") aliases.push("S");
  for (const alias of aliases) {
    const inStock = available.find((s) => s.size === alias && s.stock > 0);
    if (inStock) return inStock.size;
  }
  for (const alias of aliases) {
    const any = available.find((s) => s.size === alias);
    if (any) return any.size;
  }
  return undefined;
}

/** Region size value for a FIND MY FIT row (UK / EU / US) */
export function fitRegionSize(
  type: ProductSizeType,
  fit: FitRow,
  system: SizeSystem
): string {
  if (system === "UK") return fit.uk;
  if (system === "US") return fit.size;
  if (type === "pants") return String(Number(fit.stored) + 14);
  const mid = (fit.chestIn[0] + fit.chestIn[1]) / 2;
  return String(Math.round(mid + 10));
}

/** Display label for size buttons */
export function displaySize(
  type: ProductSizeType,
  storedSize: string,
  system: SizeSystem
): string {
  if (type === "footwear") {
    const row = FOOTWEAR_MAP.find((r) => r.EU === storedSize || r.UK === storedSize || r.US === storedSize);
    if (!row) return storedSize;
    return row[system];
  }
  const fit = findFitRow(type, storedSize);
  if (!fit) return storedSize;
  return fitRegionSize(type, fit, system);
}

export function findRow(
  type: ProductSizeType,
  storedSize: string
): Record<SizeSystem, string> | undefined {
  if (type === "footwear") {
    return FOOTWEAR_MAP.find(
      (r) => r.EU === storedSize || r.UK === storedSize || r.US === storedSize
    );
  }
  const fit = findFitRow(type, storedSize);
  if (!fit) return undefined;
  return {
    US: fit.size,
    UK: fit.uk,
    EU: displaySize(type, storedSize, "EU"),
  };
}

export function canonicalSystem(type: ProductSizeType): SizeSystem {
  if (type === "footwear") return "EU";
  return "UK";
}

export function sizeLabel(type: ProductSizeType, system: SizeSystem): string {
  if (type === "footwear") return `Shoe size (${system})`;
  if (type === "pants") return `Waist size (${system})`;
  return `Size (${system})`;
}

export function systemHint(type: ProductSizeType, _system: SizeSystem): string {
  if (type === "footwear") {
    return "Switch EU / UK / US for shoe sizes. Use FIND MY FIT below for body measurements.";
  }
  if (type === "pants") {
    return "Pick your waist, then confirm with FIND MY FIT (inches or cm).";
  }
  return "Pick your size, then confirm with FIND MY FIT. Use the UK / EU / US dropdown on the chart.";
}

export function guideTitle(type: ProductSizeType) {
  if (type === "footwear") return "FIND MY FIT — Footwear";
  if (type === "pants") return "FIND MY FIT — Trousers";
  return "FIND MY FIT";
}

/** Legacy table used by footwear modal */
export const SIZE_GUIDE = {
  tops: [
    ["SIZE", "Chest", "Waist", "Hips", "UK"],
    ...TOPS_FIT.map((r) => [
      r.size,
      `${r.chestIn[0]} - ${r.chestIn[1]}`,
      `${r.waistIn[0]} - ${r.waistIn[1]}`,
      `${r.hipsIn[0]} - ${r.hipsIn[1]}`,
      r.uk,
    ]),
  ],
  pants: [
    ["SIZE", "Waist", "Hips", "UK"],
    ...PANTS_FIT.map((r) => [
      r.size,
      `${r.waistIn[0]} - ${r.waistIn[1]}`,
      `${r.hipsIn[0]} - ${r.hipsIn[1]}`,
      r.uk,
    ]),
  ],
  footwear: [
    ["EU", "UK", "US"],
    ...FOOTWEAR_MAP.map((r) => [r.EU, r.UK, r.US]),
  ],
};
