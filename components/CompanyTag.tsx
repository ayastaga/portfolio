import type { ReactNode } from "react";
import Image from "next/image";
import LinkArrow from "@/components/LinkArrow";
import { companies, type CompanyId } from "@/lib/companies";

/**
 * A company named in running text: its symbol and name on a pale tint. Sized in
 * em, so it fits any text. Children replace the name, as in "UWaterloo". It
 * multiplies, so the tint never hides letters from the line above.
 */
export default function CompanyTag({
  id,
  children,
}: {
  id: CompanyId;
  children?: ReactNode;
}) {
  const { name, href, mark, tint } = companies[id];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        backgroundColor: `color-mix(in srgb, ${tint} 60%, transparent)`,
      }}
      className="tap-area rounded-[0.25em] px-[0.35em] py-[0.02em] mix-blend-multiply whitespace-nowrap text-foreground"
    >
      <Image
        src={mark.src}
        alt=""
        width={mark.width}
        height={mark.height}
        sizes="4rem"
        className="mr-[0.3em] inline-block h-[0.85em] w-auto align-[-0.08em]"
      />
      {children ?? name}
      <LinkArrow className="link-arrow" />
    </a>
  );
}
