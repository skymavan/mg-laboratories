import type { Product } from "@/content/products";
import { getCategoryName } from "@/content/products";
import { faqItems, siteConfig } from "@/content/site";

function withBase(path: string): string {
  return `${siteConfig.canonicalUrl.replace(/\/$/, "")}${path}`;
}

export function createOrganizationStructuredData() {
  const organizationId = `${siteConfig.canonicalUrl}#organization`;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.canonicalUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description:
      "MG Laboratories is a pharmaceutical company developing scientifically formulated products in mother and child health, respiratory care, and general wellness.",
    foundingDate: String(siteConfig.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    sameAs: siteConfig.socialLinks.map((link) => link.href),
  } as const;
}

export function createWebsiteStructuredData() {
  const organizationId = `${siteConfig.canonicalUrl}#organization`;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.canonicalUrl}#website`,
    url: siteConfig.canonicalUrl,
    name: siteConfig.name,
    publisher: { "@id": organizationId },
    inLanguage: "en",
  } as const;
}

export function createFaqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.canonicalUrl}#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  } as const;
}

export function createBreadcrumbStructuredData(
  crumbs: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: withBase(crumb.path),
    })),
  } as const;
}

export function createProductStructuredData(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": withBase(`/products/${product.slug}/#product`),
    name: product.name,
    description: product.description,
    category: getCategoryName(product.category),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Composition", value: product.composition },
      { "@type": "PropertyValue", name: "Form", value: product.form },
      { "@type": "PropertyValue", name: "Packaging", value: product.packaging },
    ],
    manufacturer: { "@id": `${siteConfig.canonicalUrl}#organization` },
    url: withBase(`/products/${product.slug}/`),
  } as const;
}

export function createItemListStructuredData(
  items: ReadonlyArray<Product>,
  listName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: items.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: withBase(`/products/${product.slug}/`),
      name: product.name,
    })),
  } as const;
}

export function serializeStructuredData(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
