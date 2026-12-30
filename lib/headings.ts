import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";

export interface Heading {
  id: string;
  text: string;
}

/** The `##` headings of an MDX file, with the same ids rehype-slug gives them. */
export function getHeadings(file: string): Heading[] {
  const slugger = new GithubSlugger();
  const source = fs
    .readFileSync(path.join(process.cwd(), "content", file), "utf8")
    .replace(/^```[\s\S]*?^```/gm, "");
  return Array.from(source.matchAll(/^(#{1,6})\s+(.+)$/gm), ([, level, raw]) => {
    const text = raw.replace(/[`*_]/g, "").trim();
    // Every heading takes a slug, so that duplicates are numbered alike
    return { id: slugger.slug(text), text, level: level.length };
  })
    .filter((heading) => heading.level === 2)
    .map(({ id, text }) => ({ id, text }));
}
