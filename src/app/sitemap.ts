import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/site";
import { products } from "@/content/products";

export const dynamic = "force-static";

function withBase(path: string): string {
  return `${siteConfig.canonicalUrl.replace(/\/$/, "")}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: withBase("/"), lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: withBase("/about/"), lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: withBase("/products/"), lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: withBase("/contact/"), lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: withBase(`/products/${product.slug}/`),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
