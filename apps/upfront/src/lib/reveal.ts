import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/** Letters rise out of their own line. Re-splits by itself when the text reflows. */
export function riseLetters(target: Element, vars: gsap.TweenVars = {}) {
  return SplitText.create(target, {
    type: "lines,words,chars",
    mask: "lines",
    linesClass: "rise-line",
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.chars, { yPercent: 115, rotation: 7, duration: 1.15, ease: "expo.out", stagger: 0.022, ...vars }),
  });
}

/** Paragraph lines slide up one after another. */
export function riseLines(target: Element, vars: gsap.TweenVars = {}) {
  return SplitText.create(target, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit: (split) => gsap.from(split.lines, { yPercent: 105, duration: 1, ease: "expo.out", stagger: 0.08, ...vars }),
  });
}
