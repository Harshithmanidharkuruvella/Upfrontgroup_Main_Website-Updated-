import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs a GSAP scene scoped to `ref`, and skips it for reduced motion, so the
 * markup must read well in its unanimated state. `build` must be stable.
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  build: (root: HTMLElement) => void,
  media = "all",
) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(`${media} and (prefers-reduced-motion: no-preference)`, () => build(root));
    return () => mm.revert();
  }, [ref, build, media]);
}
