"use client";
import { useState, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;
const distance = (x1: number, y1: number, x2: number, y2: number) =>
  Math.hypot(x2 - x1, y2 - y1);

interface TrailImage {
  id: number;
  src: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  zIndex: number;
  width: number;
  height: number;
}

const trailImageSources = [
  "/photo1.jpg",
  "/photo2.jpg",
  "/photo3.jpg",
  "/photo4.jpg",
  "/photo5.jpg",
];
const imageWidths = [180, 220, 160, 200, 190];

export default function Hero() {
  const [trailImages, setTrailImages] = useState<TrailImage[]>([]);
  const [trailEnabled, setTrailEnabled] = useState(true);
  const heroContainerRef = useRef<HTMLDivElement | null>(null);

  const mousePosRef = useRef({ x: 0, y: 0 });
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const cachMousePosRef = useRef({ x: 0, y: 0 });
  const imgPositionRef = useRef(0);
  const zIndexRef = useRef(1);
  const animationFrameRef = useRef<number | null>(null);
  const isMouseInsideRef = useRef(false);

  // Mouse tracking - only within Hero container
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroContainerRef.current) return;

      const rect = heroContainerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        isMouseInsideRef.current = true;
        mousePosRef.current = { x, y };
      } else {
        isMouseInsideRef.current = false;
      }
    };

    const handleMouseLeave = () => {
      isMouseInsideRef.current = false;
    };

    const container = heroContainerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  // Image trail effect
  useEffect(() => {
    if (!trailEnabled || prefersReducedMotion()) return;

    const threshold = 100;

    const render = () => {
      if (!isMouseInsideRef.current) {
        animationFrameRef.current = requestAnimationFrame(render);
        return;
      }

      const mousePos = mousePosRef.current;
      const lastMousePos = lastMousePosRef.current;
      const cacheMousePos = cachMousePosRef.current;

      const dist = distance(
        mousePos.x,
        mousePos.y,
        lastMousePos.x,
        lastMousePos.y,
      );

      cacheMousePos.x = lerp(cacheMousePos.x || mousePos.x, mousePos.x, 0.1);
      cacheMousePos.y = lerp(cacheMousePos.y || mousePos.y, mousePos.y, 0.1);

      if (dist > threshold) {
        const imgIndex = imgPositionRef.current;
        const id = Date.now() + Math.random();
        const imageWidth = imageWidths[imgIndex];
        const imageHeight = Math.round(imageWidth * 0.67);

        setTrailImages((prev) => [
          ...prev,
          {
            id,
            src: trailImageSources[imgIndex],
            startX: cacheMousePos.x,
            startY: cacheMousePos.y,
            endX: mousePos.x,
            endY: mousePos.y,
            zIndex: zIndexRef.current,
            width: imageWidth,
            height: imageHeight,
          },
        ]);

        setTimeout(() => {
          setTrailImages((prev) => prev.filter((img) => img.id !== id));
        }, 1000);

        zIndexRef.current++;
        imgPositionRef.current =
          (imgPositionRef.current + 1) % trailImageSources.length;
        lastMousePosRef.current = { ...mousePos };
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [trailEnabled]);

  return (
    <div
      ref={heroContainerRef}
      className="items-center relative overflow-x-clip"
    >
      {/* Trail Toggle Button */}
      <button
        onClick={() => setTrailEnabled(!trailEnabled)}
        className="absolute top-50 z-20 p-2 px-4 bg-custom text-white text-sm hover:bg-black transition-colors duration-200 whitespace-nowrap hidden md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        {trailEnabled ? "Disable Trail" : "Enable Trail"}
      </button>

      {/* Below the navbar, in front of the name */}
      <div className="hidden md:flex absolute inset-0 pointer-events-none z-40">
        {trailImages.map((img) => (
          <TrailImage
            key={img.id}
            src={img.src}
            startX={img.startX}
            startY={img.startY}
            endX={img.endX}
            endY={img.endY}
            zIndex={img.zIndex}
            width={img.width}
            height={img.height}
          />
        ))}
      </div>

      {/* Hero text. In short windows the name shrinks, so that the first projects
          are in view when the page opens. */}
      <div className="relative w-full h-full flex items-center justify-center pointer-events-none z-0">
        <h1
          style={{ animationDelay: "0.2s" }}
          className="hero-rise font-instrumentserif font-medium text-black leading-[1.4] tracking-[-0.02em] whitespace-nowrap -mt-[10vw] text-[clamp(48px,35vw,500px)] md:mt-[-0.374em] md:text-[clamp(240px,min(37vw,89svh-260px),540px)]"
        >
          agastya
        </h1>
      </div>

      {/* About me */}
      <div className="mt-4 mb-14 md:-mt-7 md:mb-12 font-ppmontreal max-w-[82%] mx-auto">
        <p
          style={{ animationDelay: "0.4s" }}
          className="hero-rise text-black max-w-3xl lg:max-w-none text-xl md:text-3xl xl:text-[min(2.5vw,2.25rem)] xl:leading-tight"
        >
          I&apos;m a machine learning engineer & software developer from
          Toronto, interested in inference, optimization, and RL. Seeking 2027
          internships.
        </p>
      </div>
    </div>
  );
}

interface TrailImageProps {
  src: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  zIndex: number;
  width: number;
  height: number;
}

function TrailImage({
  src,
  startX,
  startY,
  endX,
  endY,
  zIndex,
  width,
  height,
}: TrailImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const initialX = startX;
    // Never higher than the hero, where the navbar is
    const initialY = Math.max(0, startY - height);
    const finalX = endX;
    const finalY = Math.max(0, endY - height);

    img.style.opacity = "1";
    img.style.transform = `translate(${initialX}px, ${initialY}px) scale(1)`;
    img.style.zIndex = zIndex.toString();

    requestAnimationFrame(() => {
      if (img) {
        img.style.transition = "transform cubic-bezier(0.16, 1, 0.3, 1)";
        img.style.transform = `translate(${finalX}px, ${finalY}px)`;
      }
    });
  }, [startX, startY, endX, endY, zIndex, width, height]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt=""
      className="absolute top-0 left-0 object-cover"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        willChange: "transform",
      }}
    />
  );
}
