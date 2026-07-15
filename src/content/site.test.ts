import { describe, expect, it } from "vitest";

import { products, getProductBySlug, getCategoryName } from "@/content/products";
import { productCategories, navigation, siteConfig } from "@/content/site";

describe("products catalogue", () => {
  it("has unique slugs", () => {
    const slugs = products.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every product references a known category", () => {
    const ids = productCategories.map((category) => category.id);
    for (const product of products) {
      expect(ids).toContain(product.category);
    }
  });

  it("resolves a product by slug", () => {
    const first = products[0];
    expect(getProductBySlug(first.slug)?.id).toBe(first.id);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProductBySlug("does-not-exist")).toBeUndefined();
  });

  it("maps a category id to its name", () => {
    expect(getCategoryName(productCategories[0].id)).toBe(productCategories[0].name);
  });
});

describe("site config", () => {
  it("exposes required contact and identity fields", () => {
    expect(siteConfig.name).toBe("MG Laboratories");
    expect(siteConfig.canonicalUrl).toMatch(/^https:\/\//);
    expect(siteConfig.email).toContain("@");
  });

  it("navigation points at real routes", () => {
    for (const item of navigation) {
      expect(item.href).toMatch(/^\//);
    }
  });
});
