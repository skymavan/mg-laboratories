export type SiteConfig = {
  name: string;
  legalName: string;
  tagline: string;
  canonicalUrl: string;
  email: string;
  phone: string;
  phoneHref: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  foundedYear: number;
  socialLinks: ReadonlyArray<{
    label: string;
    href: string;
    icon: "linkedin" | "instagram" | "facebook" | "youtube";
  }>;
};

export type NavLink = { label: string; href: string };

export type ValuePrinciple = {
  id: string;
  title: string;
  description: string;
  icon: "target" | "heart" | "eye" | "shield" | "leaf" | "flask";
};

export type Director = {
  id: string;
  name: string;
  role: string;
  bio: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const siteConfig: SiteConfig = {
  name: "MG Laboratories",
  legalName: "MG Laboratories Pvt. Ltd.",
  tagline: "Science you can trust, care you can feel.",
  canonicalUrl: "https://mglaboratories.com/",
  email: "hello@mglaboratories.com",
  phone: "+91 90000 12345",
  phoneHref: "+919000012345",
  address: {
    line1: "Plot No. 30, New Maruthi Nagar",
    line2: "Behind Hanuman Temple, Karmanghat",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500079",
    country: "India",
  },
  foundedYear: 2021,
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/mglaboratories",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/mglaboratories",
      icon: "instagram",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/mglaboratories",
      icon: "facebook",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@mglaboratories",
      icon: "youtube",
    },
  ],
};

export const navigation: ReadonlyArray<NavLink> = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Contact", href: "/contact/" },
];

export const aboutIntro = {
  heading: "Pharmaceutical care, built around people",
  lead: "MG Laboratories is a pharmaceutical company dedicated to mother and child health, respiratory care, and general wellness. We develop scientifically formulated products that address real, everyday needs across the healthcare continuum.",
  body: "Founded in 2021 by a young and dynamic team, MG Laboratories was built on a simple belief: that honest, well-researched medicine can change lives. Our directors bring more than a decade of hands-on market knowledge, and we established the organisation to deliver scientifically sound products that serve the real needs of patients and practitioners. We are committed to quality manufacturing, transparent partnerships, and ethical engagement across the pharmaceutical fraternity.",
};

export const missionStatement =
  "A focused team with a big mission — to make scientifically formulated, genuinely useful healthcare products accessible to the families and practitioners who need them.";

export const visionStatement =
  "To become a fair, trusted name in the pharmaceutical market, expanding our reach across Telangana and beyond while holding fast to honesty, quality, and care.";

export const values: ReadonlyArray<ValuePrinciple> = [
  {
    id: "quality",
    title: "Quality without compromise",
    description:
      "Every product is manufactured to stringent quality standards, with rigorous checks at each stage from raw material to finished formulation.",
    icon: "shield",
  },
  {
    id: "integrity",
    title: "Honest and fair",
    description:
      "We are honest and fair in every transaction with our customers, partners, and healthcare professionals. Trust is earned, and we work to earn it daily.",
    icon: "heart",
  },
  {
    id: "science",
    title: "Scientifically driven",
    description:
      "We develop and introduce products grounded in science — addressing clear clinical needs in mother and child health, respiratory care, and general wellness.",
    icon: "flask",
  },
  {
    id: "vision",
    title: "A clear vision",
    description:
      "We want to spread our wings across the market, growing steadily while staying true to the values that shaped us from day one.",
    icon: "eye",
  },
  {
    id: "mission",
    title: "Small team, big ambition",
    description:
      "A focused team can do big things. We move quickly, take ownership, and care deeply about the outcomes our products make possible.",
    icon: "target",
  },
  {
    id: "wellness",
    title: "Care for everyday wellness",
    description:
      "Beyond treatment, we believe in supporting general wellness — helping people live healthier, more comfortable lives.",
    icon: "leaf",
  },
];

export const stats: ReadonlyArray<Stat> = [
  { id: "products", value: "20+", label: "Scientific products" },
  { id: "categories", value: "3", label: "Therapeutic categories" },
  { id: "partners", value: "6+", label: "Business partners" },
  { id: "experience", value: "10+ yrs", label: "Leadership market knowledge" },
];

export const directors: ReadonlyArray<Director> = [
  {
    id: "managing-director",
    name: "A. Sharma",
    role: "Managing Director",
    bio: "Leads MG Laboratories with over a decade of pharmaceutical market experience, guiding product strategy and partner relationships.",
  },
  {
    id: "director",
    name: "R. Iyer",
    role: "Director",
    bio: "Oversees operations, quality, and the day-to-day delivery that keeps our commitments to customers and partners.",
  },
];

export const partners: ReadonlyArray<string> = [
  "SGS Formulations",
  "Applied Communications",
  "Verax Life Sciences",
  "Zenomed Healthcare",
  "Innovexia Life Sciences",
  "Global Life Sciences",
];

export const productCategories: ReadonlyArray<{
  id: string;
  name: string;
  description: string;
}> = [
  {
    id: "mother-child",
    name: "Mother & Child Health",
    description:
      "Formulations developed for the needs of mothers and children — from prenatal support to paediatric care.",
  },
  {
    id: "respiratory",
    name: "Respiratory Care",
    description:
      "Products that support respiratory health and help manage allergies, congestion, and airway comfort.",
  },
  {
    id: "wellness",
    name: "General Wellness",
    description:
      "Everyday wellness products that support nutrition, recovery, and overall quality of life.",
  },
];

export const faqItems: ReadonlyArray<FaqItem> = [
  {
    id: "what-we-do",
    question: "What does MG Laboratories specialise in?",
    answer:
      "We focus on three therapeutic areas: mother and child health management, respiratory care, and general wellness products. Each product is scientifically formulated to address a clear, everyday healthcare need.",
  },
  {
    id: "quality-standards",
    question: "How do you ensure product quality?",
    answer:
      "Quality is built into every stage of our process. We follow stringent manufacturing standards with rigorous checks from raw material sourcing through to the finished product, so what reaches patients is safe, consistent, and reliable.",
  },
  {
    id: "where-available",
    question: "Where are your products available?",
    answer:
      "Our products are distributed through a network of partners across Telangana and surrounding regions, supplied to healthcare professionals and pharmacies. Contact us for specific availability in your area.",
  },
  {
    id: "partnerships",
    question: "How can our company partner with MG Laboratories?",
    answer:
      "We work with formulators, distributors, and healthcare organisations. If you are interested in a partnership, reach out through our contact page with a few details about your organisation and what you have in mind.",
  },
  {
    id: "founded",
    question: "When was MG Laboratories founded?",
    answer:
      "MG Laboratories was founded in 2021 by a young, dynamic team with extensive market knowledge and a clear vision for honest, scientifically driven pharmaceutical care.",
  },
  {
    id: "contact",
    question: "How do I get in touch?",
    answer:
      "You can email us at hello@mglaboratories.com, call us, or use the contact form on our Contact page. We aim to respond to every genuine enquiry.",
  },
];
