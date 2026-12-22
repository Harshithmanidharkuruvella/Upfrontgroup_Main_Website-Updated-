import { useEffect, useState, type RefObject } from "react";
import type { GlassTone } from "@/components/ui/liquid-glass";

/** Fire on window when a `data-tone` section changes without a scroll. */
export const BACKDROP_CHANGE = "backdropchange";

/** Lightness 0-1 of the first mostly opaque colour in a CSS value, if any. */
function lightnessOf(css: string): number | null {
  for (const [, space, body] of css.matchAll(/(rgba?|oklab|oklch)\(([^)]+)\)/g)) {
    const parts = body.split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    if ((parts[3] ?? 1) < 0.5) continue;
    if (space.startsWith("ok")) return parts[0];
    return (0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]) / 255;
  }
  return null;
}

function isDarkAt(x: number, y: number, bar: Element): boolean {
  for (const element of document.elementsFromPoint(x, y)) {
    if (bar.contains(element) || element.contains(bar)) continue;
    // Animated sections state their own tone.
    const declared = element.closest<HTMLElement>("[data-tone]")?.dataset.tone;
    if (declared) return declared === "dark";
    // Every photo and animated background on the site is dark.
    if (/^(IMG|CANVAS|VIDEO)$/.test(element.tagName)) return true;
    const style = getComputedStyle(element);
    if (style.position === "fixed" || style.backgroundClip === "text") continue;
    const lightness = lightnessOf(style.backgroundImage) ?? lightnessOf(style.backgroundColor);
    if (lightness !== null) return lightness < 0.55;
  }
  return false;
}

/** Tells a fixed bar whether the page behind it is dark, light or split. */
export function useBackdropTone(ref: RefObject<HTMLElement | null>, routeKey: string): GlassTone {
  const [tone, setTone] = useState<GlassTone>("on-dark");

  useEffect(() => {
    let timer = 0;
    const measure = () => {
      timer = 0;
      const bar = ref.current;
      if (!bar) return;
      // offset* ignores the entrance animation's transform.
      const { left, width } = bar.getBoundingClientRect();
      const y = (bar.offsetParent?.getBoundingClientRect().top ?? 0) + bar.offsetTop + bar.offsetHeight / 2;
      const samples = [0.1, 0.35, 0.65, 0.9].map((at) => isDarkAt(left + width * at, y, bar));
      setTone(samples.every(Boolean) ? "on-dark" : samples.some(Boolean) ? "mixed" : "on-light");
    };
    const schedule = () => {
      // A few looks a second is enough, and keeps scrolling free.
      timer ||= window.setTimeout(measure, 90);
    };

    schedule();
    // Accordions, images and route content change the page without a scroll.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener(BACKDROP_CHANGE, schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(BACKDROP_CHANGE, schedule);
    };
  }, [ref, routeKey]);

  return tone;
}
