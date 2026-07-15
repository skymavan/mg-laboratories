import { productCategories } from "./site";

export type ProductCategoryId = (typeof productCategories)[number]["id"];

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategoryId;
  composition: string;
  form: string;
  description: string;
  indications: ReadonlyArray<string>;
  packaging: string;
};

export const products: ReadonlyArray<Product> = [
  {
    id: "mgmama-prenatal",
    slug: "mgmama-prenatal",
    name: "MGMama Prenatal",
    tagline: "Complete prenatal nutrition",
    category: "mother-child",
    composition: "Folic Acid, Iron, Calcium, Vitamin D3, Iodine",
    form: "Tablet",
    description:
      "A balanced prenatal formulation designed to support mothers through pregnancy with the essential vitamins and minerals needed for healthy fetal development.",
    indications: [
      "Prenatal nutritional support",
      "Folate supplementation during pregnancy",
      "Support for healthy fetal development",
    ],
    packaging: "Strip of 30 tablets",
  },
  {
    id: "mgmama-iron",
    slug: "mgmama-iron",
    name: "MGMama Iron",
    tagline: "Gentle iron for mothers",
    category: "mother-child",
    composition: "Ferrous Ascorbate, Folic Acid",
    form: "Tablet",
    description:
      "A well-tolerated iron and folate combination that helps maintain healthy haemoglobin levels during and after pregnancy with minimal gastric discomfort.",
    indications: [
      "Iron deficiency anaemia in pregnancy",
      "Postnatal recovery support",
      "Folate supplementation",
    ],
    packaging: "Strip of 15 tablets",
  },
  {
    id: "vita-d3-drops",
    slug: "vita-d3-drops",
    name: "Vita-D3 Drops",
    tagline: "Vitamin D for growing children",
    category: "mother-child",
    composition: "Cholecalciferol (Vitamin D3)",
    form: "Oral Drops",
    description:
      "Paediatric vitamin D3 drops that support healthy bone development and immune function in infants and young children.",
    indications: [
      "Vitamin D supplementation in infants",
      "Support for bone and teeth development",
      "Healthy immune system support",
    ],
    packaging: "Bottle of 15 ml",
  },
  {
    id: "mgkid-calcium",
    slug: "mgkid-calcium",
    name: "MGKid Calcium",
    tagline: "Calcium for growing bones",
    category: "mother-child",
    composition: "Calcium Carbonate, Vitamin D3",
    form: "Chewable Tablet",
    description:
      "A great-tasting chewable calcium supplement with vitamin D3 to support strong, healthy bones during a child's growing years.",
    indications: [
      "Calcium supplementation in children",
      "Support for bone density and growth",
      "Vitamin D3 support for calcium absorption",
    ],
    packaging: "Bottle of 30 chewable tablets",
  },
  {
    id: "mgbreathe-lc",
    slug: "mgbreathe-lc",
    name: "MGBreathe-LC",
    tagline: "Allergy and airway relief",
    category: "respiratory",
    composition: "Levocetirizine, Montelukast",
    form: "Tablet",
    description:
      "A combination of levocetirizine and montelukast for the management of allergic rhinitis and mild respiratory discomfort.",
    indications: [
      "Allergic rhinitis",
      "Seasonal allergy symptoms",
      "Mild airway inflammation support",
    ],
    packaging: "Strip of 10 tablets",
  },
  {
    id: "mgbreathe-lc-kid",
    slug: "mgbreathe-lc-kid",
    name: "MGBreathe-LC Kid",
    tagline: "Paediatric allergy care",
    category: "respiratory",
    composition: "Levocetirizine, Montelukast",
    form: "Chewable Tablet",
    description:
      "A child-friendly chewable formulation for the relief of allergy symptoms and mild respiratory discomfort in paediatric patients.",
    indications: [
      "Paediatric allergic rhinitis",
      "Relief from seasonal allergy symptoms",
      "Mild respiratory discomfort",
    ],
    packaging: "Strip of 10 chewable tablets",
  },
  {
    id: "mgbreathe-cough",
    slug: "mgbreathe-cough",
    name: "MGBreathe Cough",
    tagline: "Soothing cough relief",
    category: "respiratory",
    composition: "Dextromethorphan, Chlorpheniramine",
    form: "Syrup",
    description:
      "A soothing syrup that provides relief from dry, irritating cough and associated allergy symptoms.",
    indications: [
      "Dry cough relief",
      "Cough associated with common cold",
      "Allergy-related cough",
    ],
    packaging: "Bottle of 100 ml",
  },
  {
    id: "mgwell-multivitamin",
    slug: "mgwell-multivitamin",
    name: "MGWell Multivitamin",
    tagline: "Daily wellness support",
    category: "wellness",
    composition: "Vitamins A, B-complex, C, D3, E, Minerals",
    form: "Capsule",
    description:
      "A comprehensive daily multivitamin and mineral supplement to support energy, immunity, and general wellness for adults.",
    indications: [
      "Daily nutritional support",
      "Energy and fatigue reduction",
      "General immune wellness",
    ],
    packaging: "Bottle of 30 capsules",
  },
  {
    id: "mgwell-vitc",
    slug: "mgwell-vitc",
    name: "MGWell Vitamin C",
    tagline: "Immune support",
    category: "wellness",
    composition: "Ascorbic Acid, Zinc",
    form: "Effervescent Tablet",
    description:
      "A refreshing effervescent vitamin C with zinc to support immune function and overall vitality.",
    indications: [
      "Immune system support",
      "Antioxidant protection",
      "General wellness and vitality",
    ],
    packaging: "Tube of 20 effervescent tablets",
  },
  {
    id: "mgwell-calcium",
    slug: "mgwell-calcium",
    name: "MGWell Calcium",
    tagline: "Bone health for adults",
    category: "wellness",
    composition: "Calcium Carbonate, Vitamin D3, Magnesium",
    form: "Tablet",
    description:
      "A calcium, magnesium, and vitamin D3 formula that supports bone strength and density in adults.",
    indications: [
      "Adult bone health support",
      "Calcium and vitamin D supplementation",
      "Support for bone density",
    ],
    packaging: "Bottle of 30 tablets",
  },
  {
    id: "mgrecover-protein",
    slug: "mgrecover-protein",
    name: "MGRecover Protein",
    tagline: "Nutritional recovery",
    category: "wellness",
    composition: "Whey Protein, Vitamins, Minerals",
    form: "Powder",
    description:
      "A balanced protein supplement with added vitamins and minerals to support recovery and nutritional wellbeing.",
    indications: [
      "Nutritional recovery support",
      "Protein supplementation",
      "General wellness during convalescence",
    ],
    packaging: "Pouch of 200 g",
  },
  {
    id: "mgwell-folate",
    slug: "mgwell-folate",
    name: "MGWell Folate",
    tagline: "Active folate support",
    category: "wellness",
    composition: "L-Methylfolate, Vitamin B12",
    form: "Tablet",
    description:
      "An active folate and B12 formulation supporting cellular health, energy, and general wellbeing.",
    indications: [
      "Folate supplementation",
      "Energy and cellular health",
      "General wellness support",
    ],
    packaging: "Strip of 15 tablets",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryName(categoryId: ProductCategoryId): string {
  return (
    productCategories.find((category) => category.id === categoryId)?.name ??
    categoryId
  );
}
