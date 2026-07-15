"use client";

import { faqItems } from "@/content/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function FaqSection() {
  return (
    <section className="section-pad" id="faq" aria-label="Frequently asked questions">
      <div className="site-shell flex flex-col gap-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you might want to know about MG Laboratories, our products, and how we work."
        />
        <Reveal>
          <Accordion type="single" collapsible className="flex flex-col">
            {faqItems.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="faq-item">
                <AccordionTrigger className="font-heading text-base font-semibold">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
