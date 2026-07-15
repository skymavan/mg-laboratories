import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Package } from "lucide-react";

import { products, getProductBySlug, getCategoryName } from "@/content/products";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/breadcrumb";
import { ProductCard } from "@/components/product-card";
import { CtaSection } from "@/components/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { buildProductMetadata } from "@/lib/seo";
import {
  createBreadcrumbStructuredData,
  createProductStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then((resolved) => {
    const product = getProductBySlug(resolved.slug);
    if (!product) {
      return { title: "Product not found" };
    }
    return buildProductMetadata({
      name: product.name,
      tagline: product.tagline,
      description: product.description,
      slug: product.slug,
    });
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
  const fallbackRelated = products
    .filter((item) => item.id !== product.id)
    .slice(0, 3);
  const related = relatedProducts.length > 0 ? relatedProducts : fallbackRelated;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createProductStructuredData(product),
      createBreadcrumbStructuredData([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products/" },
        { name: product.name, path: `/products/${product.slug}/` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(structuredData),
        }}
      />

      <section className="page-hero">
        <div className="site-shell flex flex-col gap-5">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products/" },
              { label: product.name },
            ]}
          />
          <Button asChild variant="ghost" size="sm" className="w-fit -ml-2">
            <Link href="/products/">
              <ArrowLeft aria-hidden="true" /> All products
            </Link>
          </Button>
        </div>
      </section>

      <section className="section-pad !pt-8" aria-label={product.name}>
        <div className="site-shell">
          <div className="product-detail-grid">
            <Reveal className="product-detail-visual">
              <div className="flex flex-col items-center gap-3 text-center">
                <Package className="size-12 text-brand-deep" aria-hidden="true" />
                <span className="product-mark">{product.name}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="product-pill w-fit">
                  {getCategoryName(product.category)}
                </span>
                <h1 className="font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight tracking-[-0.035em]">
                  {product.name}
                </h1>
                <p className="text-lg text-muted-foreground">{product.tagline}</p>
              </div>

              <p className="max-w-prose leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="spec-list">
                <div className="spec-row">
                  <span className="spec-label">Composition</span>
                  <span>{product.composition}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Form</span>
                  <span>{product.form}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Packaging</span>
                  <span>{product.packaging}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-lg font-semibold">Indications</h2>
                <ul className="flex flex-col gap-2">
                  {product.indications.map((indication) => (
                    <li
                      key={indication}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      {indication}
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild className="btn-lg w-fit">
                <Link href="/contact/">
                  Enquire about this product <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-pad surface-section" aria-label="Related products">
          <div className="site-shell flex flex-col gap-8">
            <h2 className="font-heading text-[clamp(1.5rem,2.5vw,2rem)] font-semibold tracking-[-0.03em]">
              Related products
            </h2>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection
        heading="Have a question about our products?"
        description="Our team is happy to help with product details, availability, and partnerships."
        primaryLabel="Contact us"
        primaryHref="/contact/"
      />
    </>
  );
}
