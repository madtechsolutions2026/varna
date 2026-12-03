import { ProductRecord } from "./products";

const CUSTOM_PRODUCTS_KEY = "varna_chems_custom_products_v1";

export function loadCustomProducts(): ProductRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_PRODUCTS_KEY);
    return raw ? (JSON.parse(raw) as ProductRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomProducts(items: ProductRecord[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function createProductSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "product"}-${Date.now().toString().slice(-4)}`;
}
