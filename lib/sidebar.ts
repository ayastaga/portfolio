import type { CompanyId } from "@/lib/companies";

export interface SidebarItem {
  title: string;
  company: CompanyId;
  /** Replaces the company's full name in the tag */
  shortName?: string;
  /** What I did there. Finishes the sentence: "title @ company, leading ..." */
  work?: string;
  /** A project's slug, linked from its name in `work` */
  project?: { name: string; slug: string };
}

/** Roles in the homepage column. Lowercase, except names. */
export const sidebar: { heading: string; items: SidebarItem[] }[] = [
  {
    heading: "currently",
    items: [
      {
        title: "ai & quantum scientist co-op",
        company: "cibc",
        work: "from january 2027",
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
        work: "leading the development of InterceptOS and the GEO product offering",
      },
      {
        title: "junior application developer",
        company: "waterloo",
        shortName: "waterloo",
        work: "working across the full stack of the AQuE platform",
      },
      {
        title: "software development intern",
        company: "sylphia",
        shortName: "sylphia",
        work: "building Nutrasmart from design to production",
        project: { name: "Nutrasmart", slug: "nutrasmart" },
      },
    ],
  },
];
