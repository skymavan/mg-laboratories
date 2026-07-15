import type { Metadata } from "next";

import { aboutMetadata } from "@/lib/seo";
import { StatsStrip } from "@/components/stats-strip";
import { ValueGrid } from "@/components/value-grid";
import { DirectorGrid } from "@/components/director-grid";
import { PartnersStrip } from "@/components/partners-strip";
import { CtaSection } from "@/components/cta-section";
import { Breadcrumb } from "@/components/breadcrumb";
import { Reveal } from "@/components/motion/reveal";
import {
  aboutIntro,
  missionStatement,
  visionStatement,
} from "@/content/site";
import {
  createBreadcrumbStructuredData,
  createOrganizationStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = aboutMetadata;

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationStructuredData(),
      createBreadcrumbStructuredData([
        { name: "Home", path: "/" },
        { name: "About", path: "/about/" },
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
              { label: "About", href: "/about/" },
            ]}
          />
          <Reveal>
            <span className="eyebrow">About MG Laboratories</span>
            <h1 className="mt-4 font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">
              {aboutIntro.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {aboutIntro.lead}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad" aria-label="Our story">
        <div className="site-shell">
          <Reveal>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {aboutIntro.body}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad surface-section" aria-label="Mission and vision">
        <div className="site-shell grid gap-5 md:grid-cols-2">
          <Reveal className="value-card">
            <span className="eyebrow">Mission</span>
            <p className="mt-3 text-base leading-relaxed">{missionStatement}</p>
          </Reveal>
          <Reveal delay={0.1} className="value-card">
            <span className="eyebrow">Vision</span>
            <p className="mt-3 text-base leading-relaxed">{visionStatement}</p>
          </Reveal>
        </div>
      </section>

      <ValueGrid />

      <StatsStrip />

      <DirectorGrid />

      <PartnersStrip />

      <CtaSection
        heading="Partner with a team that cares"
        description="Reach out to learn how MG Laboratories can support your patients, customers, or organisation."
        primaryLabel="Contact us"
        primaryHref="/contact/"
      />
    </>
  );
}
