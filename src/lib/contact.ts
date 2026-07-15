import { z } from "zod";

import { siteConfig } from "@/content/site";

export const enquiryTypeValues = [
  "product",
  "partnership",
  "distribution",
  "general",
] as const;

export const enquiryTypeLabels: Record<
  (typeof enquiryTypeValues)[number],
  string
> = {
  product: "Product enquiry",
  partnership: "Partnership",
  distribution: "Distribution",
  general: "General",
};

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Please keep your name under 80 characters."),
  email: z.email("Enter a valid email address."),
  organization: z
    .string()
    .trim()
    .max(120, "Please keep the organisation name under 120 characters."),
  enquiryType: z.enum(enquiryTypeValues, {
    error: "Choose the kind of enquiry.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters so we can help.")
    .max(1500, "Please keep your message under 1,500 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const contactFormDefaults: ContactFormValues = {
  name: "",
  email: "",
  organization: "",
  enquiryType: "general",
  message: "",
};

export function buildMailtoLink(values: ContactFormValues): string {
  const subject = `MG Laboratories enquiry — ${enquiryTypeLabels[values.enquiryType]}`;
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Organisation: ${values.organization || "Not provided"}`,
    `Enquiry type: ${enquiryTypeLabels[values.enquiryType]}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
