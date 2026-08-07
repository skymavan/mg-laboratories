import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/site";
import { withBasePath } from "@/lib/base-path";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MG Laboratories — Pharmaceutical care for mother & child, respiratory & wellness",
    short_name: siteConfig.name,
    description:
      "MG Laboratories develops scientifically formulated pharmaceutical products across mother and child health, respiratory care, and general wellness.",
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#f7fbf9",
    theme_color: "#1f9d6b",
    icons: [
      { src: withBasePath("/icon.png"), sizes: "512x512", type: "image/png" },
      { src: withBasePath("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
