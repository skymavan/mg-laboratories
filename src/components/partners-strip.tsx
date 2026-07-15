import { partners } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function PartnersStrip() {
  return (
    <section className="section-pad surface-section" id="partners" aria-label="Business partners">
      <div className="site-shell flex flex-col gap-8">
        <SectionHeading
          eyebrow="Business partners"
          title="Working with trusted names"
          description="We collaborate with formulators, distributors, and healthcare organisations to bring our products to the people who need them."
          align="center"
        />
        <Reveal>
          <ul className="partner-strip" aria-label="Partner organisations">
            {partners.map((partner) => (
              <li key={partner} className="partner-chip">
                {partner}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
