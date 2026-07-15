import { describe, expect, it } from "vitest";

import {
  createOrganizationStructuredData,
  createProductStructuredData,
  createBreadcrumbStructuredData,
  createItemListStructuredData,
  createFaqStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";
import { faqItems } from "@/content/site";
import { products } from "@/content/products";

describe("organization structured data", () => {
  it("includes the company identity and contact", () => {
    const data = createOrganizationStructuredData();
    expect(data["@type"]).toBe("Organization");
    expect(data.name).toBe("MG Laboratories");
    expect(data.email).toBe("hello@mglaboratories.com");
    expect(data.address).toBeDefined();
  });
});

describe("product structured data", () => {
  it("describes a single product with specs", () => {
    const product = products[0];
    const data = createProductStructuredData(product);
    expect(data["@type"]).toBe("Product");
    expect(data.name).toBe(product.name);
    expect(data.additionalProperty).toHaveLength(3);
  });
});

describe("breadcrumb structured data", () => {
  it("numbers crumbs starting at 1", () => {
    const data = createBreadcrumbStructuredData([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products/" },
    ]);
    expect(data.itemListElement[0].position).toBe(1);
    expect(data.itemListElement[1].position).toBe(2);
  });
});

describe("item list structured data", () => {
  it("lists every product", () => {
    const data = createItemListStructuredData(products, "Catalogue");
    expect(data.itemListElement).toHaveLength(products.length);
  });
});

describe("faq structured data", () => {
  it("maps every faq item to a question", () => {
    const data = createFaqStructuredData();
    expect(data.mainEntity).toHaveLength(faqItems.length);
  });
});

describe("serializeStructuredData", () => {
  it("escapes angle brackets for safe script embedding", () => {
    const out = serializeStructuredData({ a: "<b>" });
    expect(out).not.toContain("<");
    expect(out).toContain("\\u003c");
  });
});
