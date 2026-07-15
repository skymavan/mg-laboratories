import type { Metadata } from "next";

import { productsMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { productCategories } from "@/content/site";
import { ProductCard } from "@/components/product-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import {
  createBreadcrumbStructuredData,
  createItemListStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = productsMetadata;

export default function ProductsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createItemListStructuredData(products, "MG Laboratories product catalogue"),
      createBreadcrumbStructuredData([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products/" },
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
            ]}
          />
          <Reveal>
            <span className="eyebrow">Our products</span>
            <h1 className="mt-4 font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">
              Scientifically formulated pharmaceutical products
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore our range across mother and child health, respiratory care, and
              general wellness — each product developed to meet a clear, everyday
              healthcare need.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad" aria-label="Therapeutic categories">
        <div className="site-shell flex flex-col gap-6">
          <SectionHeading
            eyebrow="Categories"
            title="Browse by therapeutic area"
            description="Three focused categories, each addressing a distinct area of everyday healthcare."
          />
          <StaggerGroup className="grid gap-4 md:grid-cols-3">
            {productCategories.map((category) => (
              <StaggerItem key={category.id} className="value-card">
                <h3 className="font-heading text-lg font-semibold">{category.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-pad surface-section" aria-label="Product catalogue">
        <div className="site-shell flex flex-col gap-8">
          <SectionHeading
            eyebrow="Catalogue"
            title="All products"
            description="Tap any product to view its composition, form, and details."
          />
          <StaggerGroup className="product-grid">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection
        heading="Looking for something specific?"
        description="If you have a product question or want to discuss availability, our team is ready to help."
        primaryLabel="Contact us"
        primaryHref="/contact/"
      />
    </>
  );
}
