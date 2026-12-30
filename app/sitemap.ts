import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
  ];
}
