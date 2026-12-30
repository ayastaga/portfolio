/** Marks a link that leaves the site. Sized in em; an SVG because phones may
    draw the "↗" character as an emoji. */
export default function LinkArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <path d="M2 10 10 2M3.5 2H10V8.5" />
    </svg>
  );
}
