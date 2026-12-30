import Image from "next/image";
import LazyVideo from "@/components/LazyVideo";
import type { ProjectMedia as Media } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * A project's video or image, cropped to fill the box given by `className`.
 * Crops keep the left edge, where the logos are.
 */
export default function ProjectMedia({
  media,
  sizes,
  className,
}: {
  media: Media;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-foreground/10 bg-foreground/[0.03]",
        className,
      )}
    >
      {media.type === "video" ? (
        <LazyVideo
          src={media.src}
          poster={media.poster}
          className="h-full w-full object-cover object-left"
        />
      ) : (
        <Image
          src={media.src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover object-left"
        />
      )}
    </div>
  );
}
