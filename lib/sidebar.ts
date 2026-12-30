import type { CompanyId } from "@/lib/companies";

export interface Role {
  title: string;
  company: CompanyId;
  /** Replaces the company's full name in the tag */
  shortName?: string;
  /** What I did there, in a few words */
  detail: string;
  /** Words in `detail` to link: a page of this site, or another site */
  link?: { text: string; href: string };
}

/** Past roles in the homepage column, latest first. Lowercase, except names. */
export const roles: Role[] = [
  {
    title: "solutions engineering co-op",
    company: "intercept",
    shortName: "intercept",
    detail: "built InterceptOS and GEO",
  },
  {
    title: "junior application developer",
    company: "waterloo",
    shortName: "waterloo",
    detail: "full-stack engineering on AQuE",
    link: {
      text: "AQuE",
      href: "https://uwaterloo.ca/academic-quality-enhancement/",
    },
  },
  {
    title: "software development intern",
    company: "sylphia",
    shortName: "sylphia",
    detail: "built Nutrasmart and other apps",
    link: { text: "Nutrasmart", href: "/work/nutrasmart" },
  },
];
