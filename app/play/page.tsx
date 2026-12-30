import type { Metadata } from "next";
import Image from "next/image";
import BlurIn from "@/components/BlurIn";
import LinkArrow from "@/components/LinkArrow";
import PageShell from "@/components/PageShell";
import VinylPlayer from "@/components/VinylPlayer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Play",
  description: "Photos, music and creative experiments.",
  alternates: { canonical: "/play" },
};

const photos = [
  {
    src: "/photo5.jpg",
    alt: "Orange, white and black koi crowding rippled water",
  },
  {
    src: "/photo6.jpg",
    alt: "Tall reeds by a creek, with a long blue bridge behind them",
  },
  {
    src: "/photo4.jpg",
    alt: "Brick and glass buildings against evening clouds",
  },
  { src: "/photo2.jpg", alt: "A bright light over a road through a wet window" },
  { src: "/photo3.jpg", alt: "Trees and parked cars seen through a dark window" },
];

const experiments = projects.filter(({ category }) => category === "creative");

const outLink =
  "tap-area text-sm underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-custom hover:decoration-custom";

export default function PlayPage() {
  return (
    <PageShell className="px-8 pb-24 md:px-12 pt-4 md:pt-0">
      <BlurIn>
        {/* The navbar already says where this is */}
        <h1 className="sr-only">Play</h1>
        <div className="grid gap-x-[clamp(2.5rem,4.5vw,5rem)] gap-y-14 lg:grid-cols-[clamp(18rem,24vw,22rem)_minmax(0,1fr)]">
          <div className="grid content-start gap-x-12 gap-y-9 text-base leading-normal md:max-lg:grid-cols-2">
            <p className="max-w-[34em] text-base text-pretty text-black md:max-lg:col-span-2">
              a playground for all the things i love. still being built.
            </p>
            <section aria-labelledby="music" className="md:max-lg:col-span-2">
              <div className="mb-3 flex items-baseline justify-between gap-6">
                <h2 id="music" className="label">
                  music i made
                </h2>
                <a
                  href={links.soundcloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${outLink} shrink-0`}
                >
                  soundcloud
                  <LinkArrow className="ml-1 inline-block size-[0.65em]" />
                </a>
              </div>
              <VinylPlayer />
            </section>
          </div>

          <div className="min-w-0 space-y-14">
            <section aria-labelledby="photos">
              <div className="mb-3 flex items-baseline justify-between gap-6">
                <h2 id="photos" className="label">
                  photos, off the back of the camera
                </h2>
                <a
                  href={links.vsco}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${outLink} shrink-0`}
                >
                  vsco
                  <LinkArrow className="ml-1 inline-block size-[0.65em]" />
                </a>
              </div>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-6">
                {photos.map(({ src, alt }) => (
                  <li
                    key={src}
                    className="relative aspect-[4/3] first:col-span-2 md:col-span-2 md:nth-[n+4]:col-span-3"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 45vw, 90vw"
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="experiments">
              <h2
                id="experiments"
                className="mb-3 label"
              >
                creative experiments
              </h2>
              <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
                {experiments.map((project) => (
                  <li key={project.slug}>
                    <ProjectCard
                      project={project}
                      sizes="(min-width: 64rem) 34vw, (min-width: 48rem) 45vw, 90vw"
                    />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </BlurIn>
    </PageShell>
  );
}
