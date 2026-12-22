import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ArtefactStage } from "@/components/clients/artefact-stage";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { BACKDROP_CHANGE } from "@/hooks/use-backdrop-tone";
import { riseLetters, riseLines } from "@/lib/reveal";

export type ClientStory = {
  client: string;
  title: string;
  challenge: string;
  solution: string;
  /** The result shown behind the object: a figure, and what it counts. */
  figure: [string, string];
  metrics: [string, string][];
};

const SKIES = [
  "radial-gradient(75% 70% at 50% 88%, #2f7a91 0%, #12394a 42%, #04101a 100%)",
  "radial-gradient(60% 65% at 50% 50%, #17485a 0%, #0a1f2e 48%, #04101a 100%)",
  "radial-gradient(80% 90% at 50% 40%, #4b93a8 0%, #2a6a7f 45%, #12394a 100%)",
  "linear-gradient(165deg, #f4fbfd 0%, #cfe8f0 52%, #9fd0de 100%)",
];

const clamp = gsap.utils.clamp(0, 1);
const smooth = (x: number) => x * x * (3 - 2 * x);

/** The hero and the three client stories share one stage: the objects never leave the screen, only change places. */
export function ClientStories({ stories }: { stories: ClientStory[] }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const time = useRef(0);
  const still = Boolean(useReducedMotion());

  // Scroll position in stops; see ArtefactStage.
  useEffect(() => {
    const beats = [...ref.current!.querySelectorAll<HTMLElement>("[data-beat]")];
    const update = () => {
      const height = window.innerHeight;
      time.current = beats.reduce((sum, beat) => {
        const rest = beat.dataset.beat === "story" ? 0.22 : 0;
        return sum + clamp((height - beat.getBoundingClientRect().top) / (height * (1 - rest)));
      }, 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const onFrame = useCallback((shown: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    // Each sky fades in over the one before it as its client arrives.
    stage.querySelectorAll<HTMLElement>("[data-sky]").forEach((sky, i) => {
      sky.style.opacity = String(i === 0 ? 1 : smooth(clamp((shown - (i * 2 - 1.75)) / 0.6)));
    });
    stage.querySelectorAll<HTMLElement>("[data-figure]").forEach((figure, i) => {
      const from = shown - (i * 2 + 1);
      const near = Math.abs(from) < 0.95;
      figure.style.visibility = near ? "visible" : "hidden";
      if (!near) return;
      figure.querySelectorAll<HTMLElement>("[data-digit]").forEach((digit, n) => {
        const enter = smooth(clamp((from + 0.62 - n * 0.045) / 0.45));
        const leave = smooth(clamp((from - 0.12 - n * 0.03) / 0.5));
        digit.style.transform = `translateY(${(1 - enter) * 112 - leave * 112}%)`;
      });
      const label = figure.querySelector<HTMLElement>("[data-count]")!;
      label.style.opacity = String(smooth(clamp((from + 0.25) / 0.22)) * (1 - smooth(clamp((from - 0.08) / 0.25))));
    });
    const tone = shown > 4.55 ? "light" : "dark";
    if (stage.dataset.tone !== tone) {
      stage.dataset.tone = tone;
      window.dispatchEvent(new Event(BACKDROP_CHANGE));
    }
  }, []);

  const build = useCallback((root: HTMLElement) => {
    const q = gsap.utils.selector(root);
    q("[data-hero-line]").forEach((line, i) => riseLetters(line, { delay: 0.2 + i * 0.16, stagger: 0.016 }));
    riseLines(q("[data-hero-text]")[0], { delay: 0.75 });
    gsap.from(q("[data-stage-objects]"), { yPercent: 14, opacity: 0, duration: 1.8, delay: 0.15, ease: "expo.out" });
    gsap.to(q("[data-hero-copy]"), {
      yPercent: -22,
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: { trigger: q("[data-hero]")[0], start: "5% top", end: "48% top", scrub: true },
    });

    q("[data-beat='story']").forEach((story) => {
      const inner = gsap.utils.selector(story);
      riseLetters(inner("h3")[0], { stagger: 0.012, scrollTrigger: { trigger: inner("h3")[0], start: "top 80%" } });
      inner("[data-lines]").forEach((text) => riseLines(text, { scrollTrigger: { trigger: text, start: "top 86%" } }));
      gsap.from(inner("[data-metric]"), {
        yPercent: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: { trigger: inner("dl")[0], start: "top 88%" },
      });
    });
  }, []);
  useScrollScene(ref, build);

  return (
    <section ref={ref} className="relative bg-[#04101a] text-white">
      <div ref={stageRef} data-tone="dark" className="sticky top-0 h-svh overflow-hidden">
        {SKIES.map((background, i) => (
          <div key={background} data-sky aria-hidden className="absolute inset-0" style={{ background, opacity: i ? 0 : 1 }} />
        ))}
        {stories.map((story, i) => (
          <div
            key={story.client}
            data-figure
            aria-hidden
            // Short figures can stand larger on a phone.
            style={{ "--figure": `min(${Math.min(54, 172 / story.figure[0].length)}vw, 30svh)` } as CSSProperties}
            className={`invisible absolute inset-0 flex flex-col items-center pt-[max(15svh,7rem)] font-display lg:pt-[max(10svh,4.5rem)] ${i === 2 ? "text-[#0a1f2e]" : "text-white"}`}
          >
            <span className="flex overflow-hidden px-[0.08em] pb-[0.16em] text-[length:var(--figure)] font-bold leading-[1.02] tracking-[-0.06em] lg:text-[min(26vw,56svh)]">
              {[...story.figure[0]].map((digit, n) => (
                <span key={n} data-digit className="inline-block whitespace-pre">
                  {digit}
                </span>
              ))}
            </span>
            <span
              data-count
              className="absolute inset-x-6 bottom-[7svh] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-[clamp(1.35rem,2.5vw,2.5rem)] leading-tight md:inset-x-12"
            >
              <span className="font-bold">{story.figure[1]}</span>
              <span className="font-light lg:max-w-[9em] lg:text-right">Example: {story.client}</span>
            </span>
          </div>
        ))}
        <div data-stage-objects className="absolute inset-0">
          <ArtefactStage time={time} onFrame={onFrame} still={still} className="absolute inset-0" />
        </div>
      </div>

      <div className="pointer-events-none relative z-10 -mt-[100svh]">
        <header data-hero className="h-[115svh]">
          <div data-hero-copy className="container mx-auto px-6 pt-[clamp(7rem,17svh,10.5rem)] text-center">
            <h1 className="font-display text-[min(9.4vw,11svh)] md:text-[clamp(2.5rem,min(6.3vw,11svh),6.5rem)] leading-[0.95] tracking-[-0.045em]">
              <span data-hero-line className="block font-light">
                We do our best work
              </span>
              <span data-hero-line className="block font-bold text-[#cdeaf3]">
                with founders who are serious.
              </span>
            </h1>
            <p data-hero-text className="mx-auto mt-4 max-w-2xl text-balance leading-relaxed text-white/85 md:mt-6 md:text-lg">
              This page is less about who we can work with, and more about where our partnership model creates exceptional
              outcomes.
            </p>
          </div>
        </header>

        {stories.map((story, i) => (
          <article key={story.client} aria-label={story.client} className={i === 2 ? "text-[#0a1f2e]" : "text-white"}>
            <div data-beat="figure" className="h-[135svh]" />
            <div data-beat="story" className="container mx-auto flex min-h-[125svh] flex-col px-6 pb-[24svh] lg:pb-[40svh]">
              <div className={`lg:w-[47%] ${i === 1 ? "lg:ml-auto" : ""}`}>
                <p className={`text-lg md:text-xl ${i === 2 ? "text-[#1e4855]" : "text-[#bfe4ef]"}`}>Example project: {story.client}</p>
                <h3 className="mt-4 font-display text-[clamp(2.2rem,4.3vw,4.35rem)] font-bold leading-[1] tracking-[-0.035em]">
                  {story.title}
                </h3>
                <div className="mt-9 grid gap-7 leading-relaxed md:text-lg">
                  <div>
                    <h4 className="font-display text-xl font-bold">Challenge</h4>
                    <p data-lines className="mt-2 opacity-90">{story.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold">UpFront Role</h4>
                    <p data-lines className="mt-2 opacity-90">{story.solution}</p>
                  </div>
                </div>
                <dl className={`mt-10 grid grid-cols-3 gap-4 border-t pt-6 md:gap-6 ${i === 2 ? "border-[#0a1f2e]/25" : "border-white/30"}`}>
                  {story.metrics.map(([value, label]) => (
                    <div key={label} data-metric className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-sm leading-snug opacity-85 md:text-base">{label}</dt>
                      <dd className="font-display text-[clamp(1.55rem,2.9vw,2.9rem)] font-bold leading-none tracking-[-0.03em]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
