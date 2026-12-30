import type { CompanyId } from "@/lib/companies";

export interface Role {
  title: string;
  company: CompanyId;
  /** Replaces the company's full name in the tag */
  shortName?: string;
  /** What I did there, or when it starts */
  detail: string;
  /** A project named in `detail`, to link to its page */
  project?: { name: string; slug: string };
}

/** Roles in the homepage column. Lowercase, except names. */
export const roles: { heading: string; items: Role[] }[] = [
  {
    heading: "currently",
    items: [
      {
        title: "ai & quantum scientist co-op",
        company: "cibc",
        detail: "starting january 2027",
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
        detail:
          "led development of InterceptOS and the GEO product offering from the ground up.",
      },
      {
        title: "junior application developer",
        company: "waterloo",
        shortName: "waterloo",
        detail: "worked across the full stack of the AQuE platform.",
      },
      {
        title: "software development intern",
        company: "sylphia",
        shortName: "sylphia",
        detail:
          "built Nutrasmart and other full-stack applications from design to production.",
        project: { name: "Nutrasmart", slug: "nutrasmart" },
      },
    ],
  },
];
