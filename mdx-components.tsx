import type { MDXComponents } from "mdx/types";
import { proseComponents } from "@/components/mdx/prose";
import { Bars, Figure, Flow, Shot } from "@/components/mdx/figures";
import CompanyTag from "@/components/CompanyTag";
import ProjectFigure from "@/components/figures";
import { BrowserArchitecture } from "@/components/mdx/BrowserArchitecture";

/** Everything here can be used in content/**\/*.mdx without an import. */
const components: MDXComponents = {
  ...proseComponents,
  Bars,
  BrowserArchitecture,
  CompanyTag,
  Figure,
  Flow,
  ProjectFigure,
  Shot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
