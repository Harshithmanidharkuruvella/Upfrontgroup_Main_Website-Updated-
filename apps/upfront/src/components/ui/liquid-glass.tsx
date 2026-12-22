import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type GlassTone = "on-dark" | "on-light" | "mixed";

const TINT: Record<GlassTone, string> = {
  "on-dark": "rgba(10,31,46,0.22)",
  "on-light": "rgba(255,255,255,0.38)",
  // Half dark, half light behind the bar: only a solid tint keeps text readable.
  mixed: "rgba(10,31,46,0.82)",
};

/** Without the bend the page shows through more plainly, so the tint does more of the work. */
const PLAIN_TINT: Record<GlassTone, string> = {
  "on-dark": "rgba(10,31,46,0.74)",
  "on-light": "rgba(255,255,255,0.84)",
  mixed: "rgba(10,31,46,0.86)",
};

/** Red encodes the sideways bend and blue the vertical one; mid grey is flat glass. */
function lensMap(width: number, height: number) {
  const radius = height / 2;
  const rim = Math.min(14, height * 0.2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <linearGradient id="x" x1="1" x2="0"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x1="0" x2="0" y1="1" y2="0"><stop stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#808080"/>
    <g style="isolation:isolate">
      <rect width="100%" height="100%" rx="${radius}" fill="url(#x)"/>
      <rect width="100%" height="100%" rx="${radius}" fill="url(#y)" style="mix-blend-mode:screen"/>
    </g>
    <rect x="${rim}" y="${rim}" width="${width - rim * 2}" height="${height - rim * 2}" rx="${radius - rim}" fill="#808080" style="filter:blur(${rim * 0.55}px)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/**
 * Glass surface that fills its (relative) parent. Chromium bends the page at
 * the rim; other browsers can't refract a backdrop, so they get clear blur.
 */
export function LiquidGlass({ tone, className }: { tone: GlassTone; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const filterId = `liquid-glass-${useId().replace(/[^\w-]/g, "")}`;
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const element = ref.current;
    // Bending the page on every scrolled frame is too much for a phone; there it gets the clear blur.
    if (!element || !/Chrome\//.test(navigator.userAgent) || !matchMedia("(pointer: fine)").matches) return;
    const observer = new ResizeObserver(() => {
      const width = Math.round(element.offsetWidth);
      const height = Math.round(element.offsetHeight);
      if (width && height) setSize({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Dimming bright streaks behind the bar keeps white text readable.
  const colour = tone === "on-light" ? "saturate(1.7)" : "saturate(1.7) brightness(0.62)";
  const backdropFilter = size ? `url(#${filterId}) blur(5px) ${colour}` : `blur(16px) ${colour}`;

  return (
    <>
      {size && (
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={size.width}
            height={size.height}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lensMap(size.width, size.height)}
              x="0"
              y="0"
              width={size.width}
              height={size.height}
              preserveAspectRatio="none"
              result="lens"
            />
            <feDisplacementMap in="SourceGraphic" in2="lens" scale="-90" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </svg>
      )}
      <div
        ref={ref}
        aria-hidden
        className={cn("liquid-glass pointer-events-none absolute inset-0 rounded-full", className)}
        style={{ backgroundColor: (size ? TINT : PLAIN_TINT)[tone], backdropFilter, WebkitBackdropFilter: backdropFilter }}
      />
    </>
  );
}
