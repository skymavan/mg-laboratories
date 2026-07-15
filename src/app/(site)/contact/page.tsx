import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

import { contactMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { Breadcrumb } from "@/components/breadcrumb";
import { FaqSection } from "@/components/faq-section";
import { Reveal } from "@/components/motion/reveal";
import {
  createBreadcrumbStructuredData,
  createOrganizationStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = contactMetadata;

const fullAddress = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationStructuredData(),
      createBreadcrumbStructuredData([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact/" },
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
              { label: "Contact", href: "/contact/" },
            ]}
          />
          <Reveal>
            <span className="eyebrow">Contact us</span>
            <h1 className="mt-4 font-heading text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">
              Let&apos;s talk
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              For product enquiries, partnerships, or distribution, send us a message.
              We aim to respond to every genuine enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad !pt-8" aria-label="Contact details and form">
        <div className="site-shell">
          <div className="contact-layout">
            <Reveal className="contact-info-card flex flex-col">
              <h2 className="font-heading text-xl font-semibold">Reach us directly</h2>
              <div className="mt-3 flex flex-col">
                <div className="contact-row">
                  <Mail className="contact-row-icon" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="footer-link text-sm">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="contact-row">
                  <Phone className="contact-row-icon" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <a href={`tel:${siteConfig.phoneHref}`} className="footer-link text-sm">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
                <div className="contact-row">
                  <MapPin className="contact-row-icon" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-muted-foreground">{fullAddress}</p>
                  </div>
                </div>
                <div className="contact-row">
                  <Clock className="contact-row-icon" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Mon&ndash;Sat, 9:30am &ndash; 6:30pm IST
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <ContactForm />
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
