import { useCallback, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { CloudWorld } from "@/components/about/cloud-world";
import { BACKDROP_CHANGE } from "@/hooks/use-backdrop-tone";
import { useScrollScene } from "@/hooks/use-scroll-scene";

const PILLARS = [
  { title: "Build", text: "End-to-end product architecture, UI/UX, and engineering." },
  { title: "Grow", text: "Go-to-market strategies, user acquisition, and branding." },
  { title: "Scale", text: "Financial modelling, operations, and talent recruitment." },
];

function buildScene(root: HTMLElement, dawn: { current: number }) {
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  // Without motion the stage rests on its last frame; start from the first.
  gsap.set(stage, { "--d": "46vmin", "--r": "29vmin" });
  gsap.set("[data-finale], [data-shade]", { autoAlpha: 0 });
  gsap.set("[data-beat]", { autoAlpha: 0 });
  gsap.set("[data-beat='vendor'], [data-ring], [data-label]", { autoAlpha: 1 });

  dawn.current = 0;

  // The menu bar reads this to switch between light and dark text.
  const setTone = (tone: "dark" | "light") => {
    if (stage.dataset.tone === tone) return;
    stage.dataset.tone = tone;
    window.dispatchEvent(new Event(BACKDROP_CHANGE));
  };
  setTone("dark");

  const leave = { autoAlpha: 0, yPercent: -45, filter: "blur(14px)", duration: 0.4, ease: "power2.in" };
  const arrive = { autoAlpha: 0, yPercent: 45, filter: "blur(14px)" };
  const settle = { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 0.45, ease: "power2.out" };

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
      onUpdate: () => setTone(dawn.current > 0.78 ? "light" : "dark"),
    })
    .to(stage, { "--d": "36vmin", duration: 1 }, 0)
    .fromTo("[data-strike='vendor']", { scaleX: 0 }, { scaleX: 1, duration: 0.35 }, 0.2)
    .to("[data-word='vendor']", { opacity: 0.4, duration: 0.3 }, 0.3)
    .to("[data-beat='vendor']", leave, 0.65)
    .fromTo("[data-beat='consultant']", arrive, settle, 1)
    .to(stage, { "--d": "27vmin", duration: 1 }, 1)
    .fromTo("[data-strike='consultant']", { scaleX: 0 }, { scaleX: 1, duration: 0.35 }, 1.5)
    .to("[data-word='consultant']", { opacity: 0.4, duration: 0.3 }, 1.6)
    .to("[data-beat='consultant']", leave, 1.95)
    .to("[data-label]", { autoAlpha: 0, duration: 0.3 }, 2.1)
    .to(stage, { "--d": "13vmin", duration: 0.9, ease: "power2.inOut" }, 2.05)
    .fromTo("[data-beat='partner']", { ...arrive, scale: 0.86 }, { ...settle, scale: 1, duration: 0.6 }, 2.45)
    .to("[data-beat='partner']", { autoAlpha: 0, scale: 1.3, filter: "blur(18px)", duration: 0.5 }, 3.4)
    .to(stage, { "--r": "150vmin", "--d": "0vmin", duration: 1, ease: "power2.in" }, 3.35)
    .to(dawn, { current: 1, duration: 1.25, ease: "power1.inOut" }, 3.35)
    .to("[data-ring]", { autoAlpha: 0, duration: 0.5 }, 3.7)
    .to("[data-shade]", { autoAlpha: 1, duration: 0.5 }, 4.15)
    .set("[data-finale]", { autoAlpha: 1 }, 4.35)
    .from("[data-rise]", { y: 60, autoAlpha: 0, duration: 0.45, stagger: 0.1, ease: "power2.out" }, 4.35)
    .to({}, { duration: 0.4 });
}

const beatClass =
  "absolute inset-x-0 px-6 text-center font-display text-[clamp(3rem,10.5vw,10.5rem)] leading-[1.05] tracking-tighter";

function Struck({ word }: { word: string }) {
  return (
    <span className="relative inline-block font-bold">
      <span data-word={word}>{word}</span>
      <span
        data-strike={word}
        className="absolute left-[-3%] top-[56%] h-[0.07em] w-[106%] origin-left rounded-full bg-[#a7d9e8]"
      />
    </span>
  );
}

/**
 * Two circles, the founder and UpFront, close in as you scroll. Their overlap
 * is a window onto another world: night at first, then the window opens, you
 * fly through it and the sun comes up.
 */
export function PartnerScene() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  // 0 is night, 1 is morning. Reduced motion simply rests on morning.
  const dawn = useRef(1);
  const build = useCallback((root: HTMLElement) => buildScene(root, dawn), []);
  useScrollScene(ref, build);

  return (
    <section
      ref={ref}
      aria-labelledby="philosophy-title"
      className="partner-scene relative bg-[#04101a] text-white motion-safe:h-[560svh]"
    >
      <div
        data-stage
        data-tone="light"
        className="sticky top-0 flex h-[100svh] min-h-[600px] items-center justify-center overflow-hidden"
      >
        <div className="partner-clip-a absolute inset-0">
          <div className="partner-clip-b absolute inset-0">
            <CloudWorld dawn={dawn} still={Boolean(reducedMotion)} />
          </div>
        </div>
        <div
          data-shade
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,rgba(255,255,255,0.5)_55%,rgba(255,255,255,0.82)_80%,#ffffff_100%)]"
        />

        <div data-ring aria-hidden className="partner-ring partner-ring-a invisible">
          <span data-label className="partner-label">Your idea</span>
        </div>
        <div data-ring aria-hidden className="partner-ring partner-ring-b invisible">
          <span data-label className="partner-label">Our team</span>
        </div>

        <div aria-hidden>
          <p data-beat="vendor" className={`${beatClass} invisible -translate-y-1/2`}>
            <span className="font-light">Not a </span>
            <Struck word="vendor" />
          </p>
          <p data-beat="consultant" className={`${beatClass} invisible -translate-y-1/2`}>
            <span className="font-light">Not a </span>
            <Struck word="consultant" />
          </p>
          <p data-beat="partner" className={`${beatClass} invisible -translate-y-1/2`}>
            <span className="font-light">A </span>
            <span className="bg-gradient-to-r from-white via-[#cfeaf3] to-[#a7d9e8] bg-clip-text pr-[0.08em] font-bold italic text-transparent">
              partner.
            </span>
          </p>
        </div>

        <div data-finale className="absolute text-[#0a1f2e] inset-x-0 bottom-0 pb-10 md:pb-16">
          <div className="container mx-auto px-6">
            <h2 id="philosophy-title" data-rise className="mb-5 text-base font-semibold tracking-normal text-[#1e4855] md:text-lg">
              Our Philosophy: not a vendor, not a consultant, a partner.
            </h2>
            <p
              data-rise
              className="max-w-5xl text-balance font-display text-[clamp(1.75rem,4.6vw,4.25rem)] font-light leading-[1.08] tracking-tight"
            >
              A startup enablement company that becomes{" "}
              <span className="font-bold italic text-[#1e4855]">a genuine part of your journey.</span>
            </p>
            <ul className="mt-8 grid gap-4 border-t border-[#0a1f2e]/25 pt-6 md:mt-12 md:grid-cols-3 md:gap-10 md:pt-8">
              {PILLARS.map(({ title, text }) => (
                <li key={title} data-rise className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-3 md:block">
                  <h3 className="font-display text-xl font-bold md:mb-2 md:text-3xl">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#0a1f2e]/85 md:max-w-xs md:text-base">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
