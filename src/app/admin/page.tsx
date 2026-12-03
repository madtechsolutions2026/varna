"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES, ProductRecord } from "@/lib/products";
import {
  createProductSlug,
  loadCustomProducts,
  saveCustomProducts,
} from "@/lib/customProducts";

const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  casNumber: z.string().min(3, "CAS number is required"),
  category: z.string().min(2, "Category is required"),
  formula: z.string().min(1, "Molecular formula is required"),
  molecularWeight: z.string().min(1, "Molecular weight is required"),
  purity: z.string().min(2, "Purity spec is required"),
  grade: z.string().min(2, "Grade is required"),
  appearance: z.string().min(2, "Appearance is required"),
  packaging: z.string().min(2, "Packaging is required"),
  applications: z.string().min(2, "At least one application is required"),
  description: z.string().min(5, "Short description is required"),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function AdminDemoPage() {
  const [customProducts, setCustomProducts] = useState<ProductRecord[]>([]);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  useEffect(() => {
    setCustomProducts(loadCustomProducts());
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      category: "Pyridines & Picolines",
      purity: "≥ 99.0% (HPLC)",
      grade: "Pharma & Fine Chemical Grade",
      appearance: "Off-white crystalline solid",
      packaging: "100 g / 1 kg / 25 kg HDPE Drum",
      applications: "API Intermediate, Custom Synthesis",
    },
  });

  const onSubmit = (values: ProductFormValues) => {
    const newProduct: ProductRecord = {
      id: `VC-NEW-${String(customProducts.length + 1).padStart(3, "0")}`,
      name: values.name.trim(),
      slug: createProductSlug(values.name),
      category: values.category,
      casNumber: values.casNumber.trim(),
      formula: values.formula.trim(),
      molecularWeight: values.molecularWeight.trim(),
      grade: values.grade.trim(),
      purity: values.purity.trim(),
      appearance: values.appearance.trim(),
      packaging: values.packaging.trim(),
      applications: values.applications
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      industries: ["Pharmaceuticals", "Fine Chemicals"],
      description: values.description.trim(),
      specs: [
        { label: "CAS Registry No.", value: values.casNumber.trim() },
        { label: "Formula", value: values.formula.trim() },
        { label: "Purity", value: values.purity.trim() },
        { label: "Packaging", value: values.packaging.trim() },
      ],
    };

    const updated = [newProduct, ...customProducts];
    setCustomProducts(updated);
    saveCustomProducts(updated);
    setJustAdded(newProduct.name);
    reset();
  };

  const handleDelete = (id: string) => {
    const updated = customProducts.filter((p) => p.id !== id);
    setCustomProducts(updated);
    saveCustomProducts(updated);
  };

  const handleResetDemo = () => {
    setCustomProducts([]);
    saveCustomProducts([]);
    setJustAdded(null);
  };

  const categories = PRODUCT_CATEGORIES.filter((c) => c !== "All");

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
              <FlaskConical className="h-3.5 w-3.5" />
              Admin Demo Console
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
              Manage <span style={{ color: "var(--c-blue)" }}>Product</span> Catalog
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Add new chemical intermediates here—they sync live into the Products catalog.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Additions</span>
            </button>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--c-blue)] px-4 py-2.5 text-xs font-semibold text-white shadow-xs"
            >
              <span>View Live Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Total Catalog Products
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[var(--ink)] tabular-nums">
              {ALL_PRODUCTS.length + customProducts.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              New Demo Additions
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[var(--c-blue)] tabular-nums">
              {customProducts.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Chemical Categories
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[var(--ink)] tabular-nums">
              {categories.length}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Add New Product Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              noValidate
            >
              <h2 className="text-lg font-bold text-[var(--ink)]">Add New Product Details</h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Saved locally in browser storage for instant demo on /products.
              </p>

              {justAdded && (
                <div className="mt-4 flex items-center justify-between rounded-xl border border-[#7AB929]/40 bg-[#7AB929]/10 px-4 py-3 text-xs font-semibold text-[#3F6B0B]">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Added &ldquo;{justAdded}&rdquo; to catalog!
                  </span>
                  <Link href="/products" className="underline">
                    View in Catalog →
                  </Link>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder="e.g. 2-Amino-5-Fluoropyridine"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    CAS Number *
                  </label>
                  <input
                    type="text"
                    {...register("casNumber")}
                    placeholder="e.g. 21717-96-4"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                  {errors.casNumber && (
                    <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.casNumber.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Category *
                  </label>
                  <select
                    {...register("category")}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Molecular Formula *
                  </label>
                  <input
                    type="text"
                    {...register("formula")}
                    placeholder="e.g. C5H5FN2"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                  {errors.formula && (
                    <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.formula.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Molecular Weight *
                  </label>
                  <input
                    type="text"
                    {...register("molecularWeight")}
                    placeholder="e.g. 112.11 g/mol"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Purity *
                  </label>
                  <input
                    type="text"
                    {...register("purity")}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Grade *
                  </label>
                  <input
                    type="text"
                    {...register("grade")}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                    Appearance *
                  </label>
                  <input
                    type="text"
                    {...register("appearance")}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                  Packaging *
                </label>
                <input
                  type="text"
                  {...register("packaging")}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                  Applications (comma-separated) *
                </label>
                <input
                  type="text"
                  {...register("applications")}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                  Technical Description *
                </label>
                <textarea
                  rows={2}
                  {...register("description")}
                  placeholder="Key synthesis notes, COA specs, and scale availability..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[var(--c-blue)] focus:outline-none"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.description.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--c-blue)] px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95"
              >
                <Plus className="h-4 w-4" />
                <span>Add Product to Catalog</span>
              </button>
            </form>
          </div>

          {/* Newly Added Products Table */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[var(--ink)]">
                Newly Added Products ({customProducts.length})
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                These items appear immediately at the top of the public Products page.
              </p>

              {customProducts.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-10 text-center">
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    No custom demo products added yet
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    Use the form on the left to add a new chemical intermediate.
                  </p>
                </div>
              ) : (
                <div className="mt-5 divide-y divide-slate-100">
                  {customProducts.map((p) => (
                    <div key={p.id} className="flex items-start justify-between gap-3 py-3.5">
                      <div>
                        <p className="text-sm font-bold text-[var(--ink)]">{p.name}</p>
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                          {p.id} • CAS {p.casNumber} • {p.formula} • {p.purity}
                        </p>
                        <span className="mt-1.5 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                          {p.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-[var(--c-red)] hover:text-[var(--c-red)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
