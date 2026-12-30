import { cn } from "@/lib/utils";

/** Marks a link that leaves the site, or with `down`, one that scrolls the page.
    Sized in em; an SVG because phones may draw the "↗" character as an emoji. */
export default function LinkArrow({
  className,
  down,
}: {
  className?: string;
  down?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={cn(down && "rotate-[135deg]", className)}
    >
      <path d="M2 10 10 2M3.5 2H10V8.5" />
    </svg>
  );
}
