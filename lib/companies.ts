export interface Company {
  name: string;
  href: string;
  /** In public/images/logos: the symbol alone, readable at text size */
  mark: { src: string; width: number; height: number };
  /** Pale background taken from the logo's color */
  tint: string;
}

/** Everything `<CompanyTag id="…">` can mention. */
export const companies = {
  waterloo: {
    name: "University of Waterloo",
    href: "https://uwaterloo.ca/",
    mark: { src: "/images/logos/uwaterloo-mark.png", width: 122, height: 140 },
    tint: "#fff0b3",
  },
  cibc: {
    name: "CIBC",
    href: "https://www.cibc.com/",
    mark: { src: "/images/logos/cibc-mark.svg", width: 46, height: 36 },
    tint: "#fbe1e5",
  },
  intercept: {
    name: "Intercept",
    href: "https://interceptgroup.com",
    mark: { src: "/images/logos/intercept-mark.png", width: 160, height: 162 },
    tint: "#fbe0f7",
  },
  sylphia: {
    name: "Sylphia Consulting",
    href: "http://sylphiaconsulting.com/",
    mark: { src: "/images/logos/sylphia-logo.png", width: 300, height: 177 },
    tint: "#e0e8f6",
  },
} satisfies Record<string, Company>;

export type CompanyId = keyof typeof companies;
