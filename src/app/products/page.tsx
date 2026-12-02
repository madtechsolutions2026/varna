import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsBrowser } from "@/components/ProductsBrowser";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Search 622+ specialty chemicals, pyridines, pyrimidines, boronic acids, and pharmaceutical intermediates by name or CAS number.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">
          Loading Varna Chems product catalog...
        </div>
      }
    >
      <ProductsBrowser />
    </Suspense>
  );
}
