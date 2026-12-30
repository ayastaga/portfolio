/** The archive's filters, in order. */
export const categories = {
  research: "machine learning & research",
  systems: "systems & engineering",
  applications: "applications",
  creative: "creative experiments",
} as const;

export type Category = keyof typeof categories;
