import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { HERO_FORMATIONS } from "@/components/services/formations";
import { riseLetters, riseLines } from "@/lib/reveal";
import { SlabField } from "@/components/services/slab-field";
import { useScrollScene } from "@/hooks/use-scroll-scene";

export function ServicesHero() {
  const ref = useRef<HTMLElement>(null);
  const time = useRef(0);
  const still = Boolean(useReducedMotion());

  const build = useCallback((root: HTMLElement) => {
    const q = gsap.utils.selector(root);
    q("[data-hero-line]").forEach((line, i) => riseLetters(line, { delay: 0.25 + i * 0.18 }));
    riseLines(q("[data-hero-text]")[0], { delay: 0.8 });
    gsap.from(q("[data-hero-field]"), { opacity: 0, scale: 1.12, duration: 2, ease: "expo.out" });

    // Scrolling flies the camera through the middle of the turbine.
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          // On a phone the slabs are still flying as the next section arrives, so the screen is never empty.
          end: () => (window.innerWidth < 1024 ? "bottom 25%" : "bottom bottom"),
          invalidateOnRefresh: true,
          scrub: true,
        },
      })
      .to(time, { current: 1, duration: 1, ease: "power1.in" }, 0)
      .to(q("[data-hero-copy]"), { yPercent: -18, duration: 0.55 }, 0)
      .to(q("[data-hero-copy]"), { autoAlpha: 0, duration: 0.3 }, 0.22);
  }, []);
  useScrollScene(ref, build);

  return (
    <section ref={ref} className="relative bg-[#04101a] text-white motion-safe:h-[150svh] lg:motion-safe:h-[200svh]">
      <div data-tone="dark" className="sticky top-0 h-svh min-h-[360px] overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_65%_at_70%_45%,#2f7a91_0%,#12394a_38%,#04101a_100%)]" />
        <div data-hero-field className="absolute inset-0 max-lg:[@media(max-height:500px)]:left-1/2 max-lg:[@media(max-height:500px)]:top-[12%]">
          <SlabField formations={HERO_FORMATIONS} time={time} anchor={0.7} rise={0.34} still={still} className="h-full w-full" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,#04101a_8%,rgba(4,16,26,0.55)_48%,transparent)]" />

        <div data-hero-copy className="container relative mx-auto flex h-full flex-col justify-end px-6 pb-[7svh]">
          <h1 className="font-display text-[clamp(2.4rem,min(12vw,17svh),2.9rem)] md:text-[clamp(2.9rem,min(9.6vw,17svh),10rem)] leading-[0.92] tracking-[-0.045em]">
            <span data-hero-line className="block font-light">
              Everything you need.
            </span>
            <span data-hero-line className="block font-bold text-[#bfe4ef]">
              Under one roof.
            </span>
          </h1>
          <p data-hero-text className="mt-6 max-w-xl text-pretty leading-relaxed text-white/80 md:mt-9 md:text-xl">
            We provide comprehensive, end-to-end execution for early-stage startups, turning raw ideas into funded,
            growing companies.
          </p>
        </div>
      </div>
    </section>
  );
}
