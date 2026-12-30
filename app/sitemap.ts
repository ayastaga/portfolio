import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/work` },
    { url: `${site.url}/play` },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
  ];
}
