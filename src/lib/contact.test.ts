import { describe, expect, it } from "vitest";

import {
  contactFormDefaults,
  buildMailtoLink,
  contactFormSchema,
} from "@/lib/contact";

describe("buildMailtoLink", () => {
  it("produces a mailto link addressed to the company", () => {
    const link = buildMailtoLink({ ...contactFormDefaults });
    expect(link.startsWith("mailto:hello@mglaboratories.com")).toBe(true);
  });

  it("encodes the subject and body", () => {
    const link = buildMailtoLink({
      ...contactFormDefaults,
      name: "Test User",
      enquiryType: "product",
      message: "I would like more information about your products please.",
    });
    expect(link).toMatch(/subject=/);
    expect(link).toMatch(/body=/);
    expect(link).toMatch(/Test%20User/);
  });
});

describe("contactFormSchema", () => {
  it("rejects a message that is too short", () => {
    const result = contactFormSchema.safeParse({
      ...contactFormDefaults,
      message: "too short",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid enquiry", () => {
    const result = contactFormSchema.safeParse({
      ...contactFormDefaults,
      name: "Jane Doe",
      email: "jane@example.com",
      enquiryType: "partnership",
      message: "We would love to explore a distribution partnership with you.",
    });
    expect(result.success).toBe(true);
  });
});
