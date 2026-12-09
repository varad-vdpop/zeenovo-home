export const articleCategories = {
  clinical: "Clinical practice",
  safety: "Patient safety",
  provincial: "Provincial programs",
  business: "Pharmacy business",
  product: "Product",
} as const;

export const articleCategoryOptions = Object.entries(articleCategories).map(([value, label]) => ({ label, value }));

export const articlePath = (slug: string) => `/blog/${slug}`;
