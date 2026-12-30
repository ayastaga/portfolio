import Image from "next/image";
import LazyVideo from "@/components/LazyVideo";
import type { ProjectMedia as Media } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * A project's video or image in a 16:10 frame. Crops keep the left edge, where
 * the logos are, unless the project says otherwise with `position` or `backdrop`.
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
  const { position = "left", backdrop } = media;
  const fit = cn("object-cover", backdrop && "object-contain");

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden border border-foreground/10 bg-foreground/[0.03]",
        className,
      )}
      style={{ backgroundColor: backdrop }}
    >
      {media.type === "video" ? (
        <LazyVideo
          src={media.src}
          poster={media.poster}
          className={cn("h-full w-full", fit)}
          style={{ objectPosition: position }}
        />
      ) : (
        <Image
          src={media.src}
          alt=""
          fill
          sizes={sizes}
          className={cn(fit, backdrop && "p-[4%]")}
          style={{ objectPosition: position }}
        />
      )}
    </div>
  );
}
