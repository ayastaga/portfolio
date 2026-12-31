import KoiPond from "@/components/KoiPond";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

const contacts = [
  { label: "X", href: links.x },
  { label: "Email", href: links.email },
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "CV", href: links.cv },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative flex cursor-default select-none min-h-[max(56vh,26rem)] md:min-h-[max(62vh,29rem)] w-full flex-col justify-end overflow-hidden bg-background text-black"
    >
      <KoiPond />

      <a
        href="#top"
        draggable={false}
        className="absolute top-6 right-8 z-20 flex h-11 items-center rounded-full border border-black/15 bg-white/90 px-4 font-ppmontreal text-sm transition-colors duration-500 ease-in-out hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:right-12"
      >
        Back to top ↑
      </a>

      {/* --title drives the pills too, so the lockup scales as one piece */}
      <div className="pointer-events-none relative z-10 px-8 pb-8 font-ppmontreal [--title:min(15.5vw,6rem)] md:px-12 md:pb-10 md:[--title:clamp(4rem,min(12vw,17vh),11rem)]">
        <h2
          data-koi-avoid
          className="-ml-[0.05em] w-fit whitespace-nowrap text-[length:var(--title)] leading-none tracking-[-0.01em]"
        >
          Get in touch
        </h2>

        <ul className="mt-[calc(var(--title)*0.16)] flex gap-[calc(var(--title)*0.07)] text-[length:calc(var(--title)*0.27)] leading-none whitespace-nowrap md:text-[length:max(1rem,calc(var(--title)*0.28))] md:gap-[calc(var(--title)*0.09)]">
          {contacts.map(({ label, href }) => (
            <li key={label} data-koi-avoid className="pointer-events-auto">
              <a
                href={href}
                draggable={false}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-[max(min(2.75rem,calc(var(--title)*0.72)),calc(var(--title)*0.46))] items-center justify-center rounded-full bg-black text-white transition-colors duration-200 hover:bg-custom focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black",
                  label === "X" ? "aspect-square" : "px-[0.66em] md:px-[0.8em]",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
