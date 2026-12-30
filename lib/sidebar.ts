import type { CompanyId } from "@/lib/companies";

export interface SidebarItem {
  title: string;
  /** What I did there. Finishes the sentence: "title @ company, leading ..." */
  work?: string;
  company?: CompanyId;
  /** Replaces the company's full name in the tag */
  shortName?: string;
  period?: string;
}

/** The homepage column. Lowercase, except names. */
export const sidebar: { heading: string; items: SidebarItem[] }[] = [
  {
    heading: "currently",
    items: [
      {
        title: "studying computer science",
        company: "waterloo",
        shortName: "waterloo",
        period: "2025 – present",
      },
      {
        title: "ai & quantum scientist co-op",
        company: "cibc",
        period: "from jan 2027",
      },
    ],
  },
  {
    heading: "previously",
    items: [
      {
        title: "solutions engineering co-op",
        company: "intercept",
        shortName: "intercept",
        work: "leading the development of InterceptOS and the GEO product offering from the ground up",
        period: "mar 2026 – dec 2026",
      },
      {
        title: "junior application developer",
        company: "waterloo",
        shortName: "waterloo",
        work: "working across the frontend, backend, access control, and testing of the AQuE platform",
        period: "may 2026 – aug 2026",
      },
      {
        title: "software development intern",
        company: "sylphia",
        shortName: "sylphia",
        work: "building Nutrasmart and other full-stack apps, all the way from design to production",
        period: "oct 2025 – apr 2026",
      },
    ],
  },
];
