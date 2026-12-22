import { useEffect, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Late fonts and re-split headings change a page's height; this keeps every scroll scene in step with it. */
export function useScrollRefresh(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let height = root.offsetHeight;
    let timer = 0;
    const sizes = new ResizeObserver(() => {
      if (root.offsetHeight === height) return;
      height = root.offsetHeight;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    sizes.observe(root);
    return () => {
      window.clearTimeout(timer);
      sizes.disconnect();
    };
  }, [ref]);
}
