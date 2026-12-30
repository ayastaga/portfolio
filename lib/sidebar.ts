import type { CompanyId } from "@/lib/companies";

export interface Role {
  company: CompanyId;
  /** Replaces the company's full name in the tag */
  shortName?: string;
  period: string;
  title: string;
  /** One line on what I did there */
  work?: string;
}

/** The homepage column. Lowercase, except names. */
export const currently: Role[] = [
  {
    company: "waterloo",
    shortName: "waterloo",
    period: "2025 – present",
    title: "studying computer science",
  },
  {
    company: "cibc",
    period: "from jan 2027",
    title: "ai & quantum scientist co-op",
  },
];

export const previously: Role[] = [
  {
    company: "intercept",
    shortName: "intercept",
    period: "mar – dec 2026",
    title: "solutions engineering co-op",
    work: "led the development of InterceptOS and the GEO product offering from the ground up",
  },
  {
    company: "waterloo",
    shortName: "waterloo",
    period: "may – aug 2026",
    title: "junior application developer",
    work: "worked across the frontend, backend, access control, and testing of the AQuE platform",
  },
  {
    company: "sylphia",
    shortName: "sylphia",
    period: "oct 2025 – apr 2026",
    title: "software development intern",
    work: "built Nutrasmart and other full-stack apps, all the way from design to production",
  },
];
