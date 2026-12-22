import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { KeyField, type KeyCap } from "@/components/careers/key-field";
import Velaris from "@/components/ui/velaris";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { riseLetters, riseLines } from "@/lib/reveal";

const PILLARS = [
  { title: "Velocity", text: "We operate with urgency and precision. Startups don't have time for slow execution." },
  { title: "Autonomy", text: "We hire adults and treat them as such. True accountability breeds the best products." },
  {
    title: "Ownership",
    text: "Because we take equity in the startups we build, you effectively own a piece of everything you create.",
  },
  {
    title: "Craftsmanship",
    text: "Whether it's code, pixels, or copy, we accept nothing less than absolute aesthetic and functional excellence.",
  },
];

/** Each value is the key you would reach for: fast forward, escape, return, command. */
const KEYS: KeyCap[] = [
  { legend: "M13 19l9-7-9-7zM2 19l9-7-9-7z", path: true, color: "#12394a", ink: "#cfeaf3" },
  { legend: "esc", color: "#f7fbfc", ink: "#0a1f2e" },
  { legend: "return", color: "#eebf97", ink: "#3a2212" },
  { legend: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3", path: true, color: "#3f8aa0", ink: "#f1fafd" },
];

const BENEFITS = [
  "Top-tier health coverage",
  "Performance-based bonuses",
  "Profit-sharing & Equity pool",
  "Unlimited PTO policy",
  "Global remote flexibility",
  "Latest hardware provisions",
  "Home office stipend",
  "Annual team retreats",
];

function buildCulture(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("h2")[0], { stagger: 0.014, scrollTrigger: { trigger: q("h2")[0], start: "top 82%" } });
  riseLines(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%" } });
  gsap.from(q("[data-pillar]"), {
    y: 40,
    opacity: 0,
    duration: 1.1,
    ease: "expo.out",
    stagger: 0.1,
    scrollTrigger: { trigger: q("[data-pillars]")[0], start: "top 85%" },
  });
}

export function Culture() {
  const ref = useRef<HTMLElement>(null);
  const still = Boolean(useReducedMotion());
  const [held, setHeld] = useState<number | null>(null);
  useScrollScene(ref, buildCulture);

  return (
    <section
      ref={ref}
      data-tone="light"
      className="relative bg-[linear-gradient(175deg,#ffffff_0%,#e6f3f7_45%,#b9dde8_100%)] pb-24 pt-28 text-[#0a1f2e] md:pb-40 md:pt-44"
    >
      <div className="container mx-auto px-6">
        <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-[clamp(2.7rem,6.8vw,6.75rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Zero Bureaucracy. <b className="font-bold">Pure Execution.</b>
          </h2>
          <p data-intro className="max-w-xl leading-relaxed md:text-lg">
            Working at UpFront means touching multiple high-growth startups simultaneously. We move fast, build beautifully,
            and scale aggressively.
          </p>
        </div>
        <KeyField keys={KEYS} layout="row" held={held} still={still} className="mt-10 h-40 touch-pan-y sm:h-56 md:mt-16 lg:h-80" />
        <div data-pillars className="mt-4 grid gap-9 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-8">
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.title}
              data-pillar
              onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(i)}
              onPointerLeave={() => setHeld(null)}
              className="lg:text-center"
            >
              <h3 className="font-display text-3xl font-bold tracking-[-0.03em] xl:text-4xl">{pillar.title}</h3>
              <p className="mt-3 leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function buildBenefits(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("h2")[0], { scrollTrigger: { trigger: q("h2")[0], start: "top 80%" } });
  riseLines(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%" } });
  q("li").forEach((item) => {
    gsap
      .timeline({ scrollTrigger: { trigger: item, start: "top 90%" }, defaults: { ease: "expo.out" } })
      .from(item.querySelector("[data-rule]"), { scaleX: 0, duration: 1.3 }, 0)
      .from(item.querySelector("[data-name]"), { yPercent: 110, duration: 1.1 }, 0.05);
  });
}

export function Benefits() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildBenefits);
  return (
    <section ref={ref} data-tone="dark" className="relative bg-[#04101a] text-white">
      <div aria-hidden className="absolute inset-0 overflow-clip">
        <div className="sticky top-0 h-svh">
          <Velaris bg="#04101a" colors={["#1e4855", "#12394a", "#0a1f2e", "#04101a"]} speed={1.2} grain={0.25} height="100%" />
        </div>
      </div>
      <div className="container relative mx-auto grid gap-14 px-6 py-28 md:py-44 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h2 className="font-display text-[clamp(2.7rem,5.6vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            World-class support.
          </h2>
          <p data-intro className="mt-7 max-w-md leading-relaxed text-white/85 md:text-lg">
            For Upfront Core Team members, we provide the infrastructure needed to do your best work unconditionally.
          </p>
        </div>
        <ul>
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="relative overflow-hidden py-5 md:py-7">
              <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/30" />
              <span data-name className="block font-display text-[clamp(1.5rem,3.1vw,3rem)] font-medium leading-tight tracking-[-0.025em]">
                {benefit}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
