import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Hero } from "@/components/hero";
import { StatsStrip } from "@/components/stats-strip";
import { ValueGrid } from "@/components/value-grid";
import { PartnersStrip } from "@/components/partners-strip";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { aboutIntro, productCategories } from "@/content/site";
import { products } from "@/content/products";
import {
  createFaqStructuredData,
  createOrganizationStructuredData,
  createWebsiteStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

const featuredProducts = products.slice(0, 6);

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationStructuredData(),
      createWebsiteStructuredData(),
      createFaqStructuredData(),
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

      <Hero />

      <StatsStrip />

      <section className="section-pad" id="about" aria-label="About">
        <div className="site-shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Welcome to MG Laboratories</span>
            <h2 className="mt-4 font-heading text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]">
              {aboutIntro.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {aboutIntro.lead}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {aboutIntro.body}
            </p>
            <Button asChild variant="outline" className="btn-lg mt-2 w-fit">
              <Link href="/about/">
                Read our story <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <ValueGrid />

      <section className="section-pad" id="featured-products" aria-label="Featured products">
        <div className="site-shell flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Our products"
              title="Scientifically formulated, thoughtfully made"
              description="A selection of our products across mother and child health, respiratory care, and general wellness."
            />
            <Reveal>
              <Button asChild variant="outline" className="btn-lg">
                <Link href="/products/">
                  All products <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <StaggerGroup className="product-grid">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <PartnersStrip />

      <section className="section-pad" id="categories" aria-label="Therapeutic categories">
        <div className="site-shell flex flex-col gap-10">
          <SectionHeading
            eyebrow="Therapeutic categories"
            title="Three areas of focus"
            description="We concentrate where we can make a real difference — developing products that meet clear, everyday healthcare needs."
            align="center"
          />
          <StaggerGroup className="grid gap-4 md:grid-cols-3">
            {productCategories.map((category) => (
              <StaggerItem
                key={category.id}
                className="value-card text-center"
              >
                <h3 className="font-heading text-lg font-semibold">{category.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <FaqSection />

      <CtaSection
        heading="Let's build healthier outcomes together"
        description="Whether you're a healthcare professional, a distributor, or a partner organisation, we'd love to hear from you."
        primaryLabel="Contact us"
        primaryHref="/contact/"
        secondaryLabel="See products"
        secondaryHref="/products/"
      />
    </>
  );
}
