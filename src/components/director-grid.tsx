import { directors } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function DirectorGrid() {
  return (
    <section className="section-pad" id="directors" aria-label="Leadership">
      <div className="site-shell flex flex-col gap-10">
        <SectionHeading
          eyebrow="Leadership"
          title="Directed by experience"
          description="Our directors bring more than a decade of pharmaceutical market knowledge to every product and partnership."
        />
        <StaggerGroup className="director-grid">
          {directors.map((director) => (
            <StaggerItem key={director.id} className="director-card">
              <div className="director-avatar" aria-hidden="true">
                {initials(director.name)}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{director.name}</h3>
              <p className="text-sm font-medium text-brand-deep">{director.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {director.bio}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
