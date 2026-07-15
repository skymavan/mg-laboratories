import { values } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { valueIcons } from "@/components/icons";

export function ValueGrid() {
  return (
    <section className="section-pad surface-section" id="values">
      <div className="site-shell flex flex-col gap-10">
        <SectionHeading
          eyebrow="Our values"
          title="What guides every decision we make"
          description="A focused team with big ambition, held together by honesty, scientific rigour, and genuine care for the people who rely on our products."
        />
        <StaggerGroup className="value-grid">
          {values.map((value) => {
            const Icon = valueIcons[value.icon];
            return (
              <StaggerItem key={value.id} className="value-card">
                <span className="value-icon">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-semibold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
