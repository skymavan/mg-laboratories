import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { navigation, partners, siteConfig } from "@/content/site";
import { Logo } from "@/components/logo";
import { socialIcons } from "@/components/icons";

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  const fullAddress = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo href="/" />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {siteConfig.tagline}
          </p>
          <div className="footer-socials">
            {siteConfig.socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="footer-social-link"
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          <h2 className="font-heading text-sm font-semibold">Explore</h2>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="footer-link text-sm">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-sm font-semibold">Contact</h2>
          <a href={`mailto:${siteConfig.email}`} className="footer-link flex items-center gap-2 text-sm">
            <Mail className="size-4 shrink-0 text-brand" />
            {siteConfig.email}
          </a>
          <a href={`tel:${siteConfig.phoneHref}`} className="footer-link flex items-center gap-2 text-sm">
            <Phone className="size-4 shrink-0 text-brand" />
            {siteConfig.phone}
          </a>
          <p className="footer-link flex items-start gap-2 text-sm">
            <MapPin className="size-4 shrink-0 text-brand" />
            <span>{fullAddress}</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            &copy; {currentYear} {siteConfig.legalName} All rights reserved.
          </p>
          <p>{partners.length}+ trusted partners across the region</p>
        </div>
      </div>
    </footer>
  );
}
