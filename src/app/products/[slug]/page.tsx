import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ALL_PRODUCTS, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProductDetailActions } from "@/components/ProductDetailActions";

export function generateStaticParams() {
  return ALL_PRODUCTS.slice(0, 60).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} (CAS ${product.casNumber})`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    mpn: product.casNumber,
    category: product.category,
    description: product.description,
    manufacturer: {
      "@type": "Organization",
      name: "Varna Chems",
      url: "https://www.varnachems.com",
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--c-blue)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Product Catalog
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[var(--c-blue)]/15 px-3 py-1 text-xs font-bold text-[#006B9E]">
              {product.category}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm font-semibold text-[var(--ink-muted)] tabular-nums">
              Catalog ID: {product.id} • CAS No: {product.casNumber}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {product.description}
            </p>

            <ProductDetailActions product={product} />

            {/* Spec Table */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase text-[var(--ink-muted)]">
                  <tr>
                    <th className="px-4 py-3">Specification</th>
                    <th className="px-4 py-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--ink)]">Formula / Grade</td>
                    <td className="px-4 py-3 text-[var(--ink-muted)]">
                      {product.formula} • {product.grade}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--ink)]">Appearance</td>
                    <td className="px-4 py-3 text-[var(--ink-muted)]">{product.appearance}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--ink)]">Packaging</td>
                    <td className="px-4 py-3 text-[var(--ink-muted)]">{product.packaging}</td>
                  </tr>
                  {product.specs.map((sp) => (
                    <tr key={sp.label}>
                      <td className="px-4 py-3 font-semibold text-[var(--ink)]">{sp.label}</td>
                      <td className="px-4 py-3 text-[var(--ink-muted)]">{sp.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Applications &amp; Industries
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[...product.applications, ...product.industries].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-[var(--ink)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div id="product-enquiry" className="lg:col-span-5">
            <EnquiryForm
              defaultProduct={`${product.name} (CAS ${product.casNumber})`}
              title={`Request Quote — ${product.name}`}
            />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-[var(--ink)]">Related Intermediates</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="rounded-xl border border-slate-200 p-4 hover:border-[var(--c-blue)]"
                >
                  <p className="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                    CAS {rel.casNumber}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[var(--ink)]">{rel.name}</h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--c-blue)]">
                    View <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
