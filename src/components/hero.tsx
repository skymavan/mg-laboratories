"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { EASE_OUT } from "@/lib/motion";
import { withBasePath } from "@/lib/base-path";

const HEADLINE_LEAD = "Pharmaceutical care";
const HEADLINE_EMPHASIS = "built around people";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero-section">
      <div className="hero-inner">
        <div className="flex flex-col items-start">
          <Reveal>
            <span className="eyebrow">Mother &amp; child · Respiratory · Wellness</span>
          </Reveal>

          <motion.h1
            className="hero-title mt-5"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.05 }}
          >
            {HEADLINE_LEAD}{" "}
            <em>{HEADLINE_EMPHASIS}</em>
          </motion.h1>

          <Reveal delay={0.15}>
            <p className="hero-lead">
              MG Laboratories develops scientifically formulated products across mother
              and child health, respiratory care, and general wellness — honest medicine,
              built on quality and care.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="hero-actions">
              <Button asChild className="btn-lg">
                <Link href={withBasePath("/products/")}>
                  View products <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-lg">
                <Link href={withBasePath("/about/")}>About us</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="hero-visual">
          <div className="hero-badge">
            <ShieldCheck aria-hidden="true" />
            Quality you can trust
          </div>
        </Reveal>
      </div>
    </section>
  );
}
