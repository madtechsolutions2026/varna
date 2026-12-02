import productsRaw from "../../data/products.json";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  slug: string;
  category: string;
  casNumber: string;
  formula: string;
  molecularWeight: string;
  grade: string;
  purity: string;
  appearance: string;
  packaging: string;
  applications: string[];
  industries: string[];
  description: string;
  specs: ProductSpec[];
  isSample?: boolean;
}

export const ALL_PRODUCTS: ProductRecord[] = productsRaw as ProductRecord[];

export const PRODUCT_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(ALL_PRODUCTS.map((p) => p.category))).sort(),
];

export const PRODUCT_INDUSTRIES: string[] = [
  "All",
  ...Array.from(new Set(ALL_PRODUCTS.flatMap((p) => p.industries))).sort(),
];

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return ALL_PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, limit);
}
