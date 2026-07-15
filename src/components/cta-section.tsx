import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type CtaSectionProps = {
  heading: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaSection({
  heading,
  description,
  primaryLabel = "Get in touch",
  primaryHref = "/contact/",
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  return (
    <section className="section-pad" aria-label="Call to action">
      <div className="site-shell">
        <div className="cta-section">
          <h2>{heading}</h2>
          <p>{description}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="btn-lg bg-white text-brand-deep hover:bg-white/90"
            >
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {secondaryLabel && secondaryHref ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="btn-lg border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href={secondaryHref}>{secondaryLabel}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
