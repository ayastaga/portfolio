"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/** Muted loop that loads and plays only while on screen. */
export default function LazyVideo({
  src,
  poster,
  label,
  className,
  style,
}: {
  src: string;
  poster?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects when it is interrupted by a pause; nothing to handle
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      muted
      loop
      playsInline
      preload="none"
      className={className}
      style={style}
    />
  );
}
