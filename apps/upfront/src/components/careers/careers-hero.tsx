import { useCallback, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { KeyField, type KeyCap } from "@/components/careers/key-field";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { riseLetters, riseLines } from "@/lib/reveal";

const KEYS: KeyCap[] = [
  { legend: "B", color: "#eef7fa", ink: "#0a1f2e" },
  { legend: "U", color: "#2f7a91", ink: "#f1fafd" },
  { legend: "I", color: "#0f2c3a", ink: "#a7d9e8" },
  { legend: "L", color: "#8fcbdc", ink: "#0a1f2e" },
  { legend: "D", color: "#eebf97", ink: "#3a2212" },
];

function build(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("[data-line]")[0], { delay: 0.7 });
  riseLines(q("[data-text]")[0], { delay: 1 });
  gsap.from(q("[data-actions]"), { y: 24, opacity: 0, duration: 1, delay: 1.25, ease: "expo.out" });
  gsap.to(q("[data-copy]"), {
    yPercent: 16,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
  });
}

/** The first word of the headline is five keys that can be clicked, tapped or typed. */
export function CareersHero() {
  const ref = useRef<HTMLElement>(null);
  const still = Boolean(useReducedMotion());
  const [flat, setFlat] = useState(false);
  const fail = useCallback(() => setFlat(true), []);
  useScrollScene(ref, build);

  return (
    <section
      ref={ref}
      data-tone="dark"
      className="relative flex min-h-svh flex-col justify-end pt-28 overflow-hidden bg-[radial-gradient(75%_60%_at_50%_34%,#2f7a91_0%,#12394a_45%,#04101a_100%)] text-white"
    >
      {!flat && (
        <KeyField
          keys={KEYS}
          layout="stage"
          typed="BUILD"
          still={still}
          onFail={fail}
          className="relative z-10 min-h-32 flex-1 touch-pan-y"
        />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#04101a] via-[#04101a]/70 to-transparent" />
      <div data-copy className="container pointer-events-none relative mx-auto px-6 pb-[7svh] pt-4 text-center md:pt-8">
        <h1 aria-label="Build the next big thing." className="font-display text-[clamp(2.4rem,min(8.6vw,14svh),8.75rem)] leading-[0.95] tracking-[-0.045em]">
          {flat && <span aria-hidden className="block font-bold">Build</span>}
          <span aria-hidden data-line className="block font-bold">
            the next big thing.
          </span>
        </h1>
        <div className="mt-5 flex flex-col items-center gap-7 md:mt-7">
          <p data-text className="max-w-2xl text-balance leading-relaxed text-white/85 md:text-lg">
            We are hiring elite builders for the Upfront Core Team, and placing top talent into our rapid-growth Partner
            Startups.
          </p>
          <div data-actions>
            <a
              href="#open-roles"
              className="group pointer-events-auto inline-flex h-14 items-center gap-3 rounded-full bg-[#a7d9e8] px-8 font-bold text-[#04101a] transition-colors hover:bg-white"
            >
              View Open Roles
              <ArrowRight className="h-5 w-5 rotate-90 transition-transform group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
