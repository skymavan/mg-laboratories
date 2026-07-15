import type { Metadata } from "next";

import { siteConfig } from "@/content/site";

const DEFAULT_TITLE = "MG Laboratories | Pharmaceutical Care for Mother & Child, Respiratory & Wellness";
const DEFAULT_DESCRIPTION =
  "MG Laboratories is a pharmaceutical company developing scientifically formulated products across mother and child health, respiratory care, and general wellness.";

type BuildPageMetadataArgs = {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
};

function withBase(path: string): string {
  return `${siteConfig.canonicalUrl.replace(/\/$/, "")}${path}`;
}

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  ogImage = "/opengraph-image.png",
}: BuildPageMetadataArgs = {}): Metadata {
  const resolvedTitle = title ?? DEFAULT_TITLE;
  const canonical = withBase(path);
  const image = {
    url: ogImage,
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
    type: "image/png",
  };

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
  };
}

export const homeMetadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  path: "/",
});

export const aboutMetadata = buildPageMetadata({
  title: "About MG Laboratories | Our Story, Mission & Values",
  description:
    "Founded in 2021, MG Laboratories builds scientifically formulated pharmaceutical products with a commitment to honesty, quality, and care across mother and child health, respiratory care, and wellness.",
  path: "/about/",
});

export const productsMetadata = buildPageMetadata({
  title: "Our Products | Mother & Child, Respiratory & Wellness",
  description:
    "Explore MG Laboratories' range of scientifically formulated pharmaceutical products across mother and child health, respiratory care, and general wellness.",
  path: "/products/",
});

export const contactMetadata = buildPageMetadata({
  title: "Contact MG Laboratories | Enquiries & Partnerships",
  description:
    "Get in touch with MG Laboratories for product enquiries, partnerships, and distribution. Email, call, or send us a message.",
  path: "/contact/",
});

export function buildProductMetadata(args: {
  name: string;
  tagline: string;
  description: string;
  slug: string;
}): Metadata {
  const title = `${args.name} — ${args.tagline} | MG Laboratories`;
  return buildPageMetadata({
    title,
    description: args.description,
    path: `/products/${args.slug}/`,
  });
}
