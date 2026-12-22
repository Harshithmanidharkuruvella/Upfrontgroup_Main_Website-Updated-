import { useCallback, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICE_FORMATIONS } from "@/components/services/formations";
import { riseLetters, riseLines } from "@/lib/reveal";
import { SlabField } from "@/components/services/slab-field";
import { useScrollScene } from "@/hooks/use-scroll-scene";

export type Service = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
};

/** The words scroll; the same forty-eight slabs rebuild themselves beside them. */
export function ServiceStory({ services }: { services: Service[] }) {
  const ref = useRef<HTMLElement>(null);
  const still = Boolean(useReducedMotion());
  const time = useRef(still ? 1 : 0);

  const build = useCallback((root: HTMLElement) => {
    const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]", root);

    // Each chapter carries the shape one step on as it reaches reading height.
    const update = () => {
      const wide = window.innerWidth >= 1024;
      const from = window.innerHeight * (wide ? 0.9 : 1);
      const to = window.innerHeight * (wide ? 0.2 : 0.55);
      time.current = chapters.reduce(
        (sum, chapter) => sum + gsap.utils.clamp(0, 1, (from - chapter.getBoundingClientRect().top) / (from - to)),
        0,
      );
    };
    ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });

    chapters.forEach((chapter) => {
      const q = gsap.utils.selector(chapter);
      const enter = (start = "top 78%") => ({ trigger: chapter.querySelector("h2"), start });
      riseLetters(q("h2")[0], { scrollTrigger: enter() });
      riseLines(q("[data-lead]")[0], { scrollTrigger: enter("top 66%") });
      const list = { trigger: q("ul")[0], start: "top 84%" };
      gsap.from(q("[data-rule]"), { scaleX: 0, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: list });
      gsap.from(q("[data-item]"), { y: 22, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, scrollTrigger: list });
    });
  }, []);
  useScrollScene(ref, build);

  return (
    <section ref={ref} className="relative bg-[#04101a] text-white">
      <div data-tone="dark" className="sticky top-0 z-10 h-[48svh] overflow-hidden max-lg:[@media(max-height:500px)]:relative max-lg:[@media(max-height:500px)]:h-svh lg:h-svh">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,#1e4855_0%,#0a1f2e_50%,#04101a_100%)] lg:bg-[radial-gradient(48%_70%_at_74%_50%,#1e4855_0%,#0a1f2e_48%,#04101a_100%)]" />
        <SlabField
          formations={SERVICE_FORMATIONS}
          time={time}
          anchor={0.74}
          still={still}
          className="absolute inset-x-0 bottom-0 top-20 lg:top-0"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#04101a] to-transparent lg:hidden" />
      </div>

      <div className="lg:pointer-events-none lg:relative lg:z-20 lg:-mt-[100svh] lg:[&_a]:pointer-events-auto">
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            data-chapter
            className="container mx-auto flex scroll-mt-[48svh] flex-col justify-center px-6 py-14 md:py-20 lg:min-h-[150svh] lg:scroll-mt-0 lg:py-32"
          >
            <div className="lg:w-[50%] xl:w-[47%]">
              <p className="text-lg text-[#9fd3e3] md:text-xl">{service.subtitle}</p>
              <h2 className="mt-3 font-display text-[clamp(2.75rem,6.6vw,6.75rem)] font-bold leading-[0.93] tracking-[-0.045em]">
                {service.title}
              </h2>
              <p data-lead className="mt-7 max-w-xl leading-relaxed text-white/80 md:text-lg">
                {service.description}
              </p>
              <ul className="mt-9 max-w-xl">
                {service.features.map((feature) => (
                  <li key={feature} className="relative py-3.5 md:text-lg">
                    <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/20" />
                    <span data-item className="block text-white/90">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="group mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-[#a7d9e8] px-8 font-bold text-[#04101a] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a7d9e8]"
              >
                Discuss this capability
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
