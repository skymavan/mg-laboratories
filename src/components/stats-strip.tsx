import { stats } from "@/content/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";

export function StatsStrip() {
  return (
    <section className="section-pad" aria-label="Company at a glance">
      <div className="site-shell">
        <StaggerGroup className="stat-grid">
          {stats.map((stat) => (
            <StaggerItem key={stat.id} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
