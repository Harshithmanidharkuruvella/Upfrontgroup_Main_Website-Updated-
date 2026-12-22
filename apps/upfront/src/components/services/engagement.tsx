import { useRef } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import ColorBends from "@/components/ui/color-bends";
import Velaris from "@/components/ui/velaris";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { riseLetters, riseLines } from "@/lib/reveal";
import { useScrollScene } from "@/hooks/use-scroll-scene";

const MODELS = [
  {
    tone: "dark",
    tag: "Recommended for early-stage",
    title: "Equity Partnership",
    description:
      "A zero-cash engagement where we invest our full development and growth capabilities in exchange for an agreed equity stake (SAFE or Founders Agreement).",
    features: [
      "Zero upfront cash requirements",
      "Complete alignment of incentives",
      "Full lifecycle product development",
      "Aggressive go-to-market execution",
      "Founder-level dedication & network access",
    ],
    action: "Discuss Equity Model",
  },
  {
    tone: "light",
    tag: "For ongoing needs",
    title: "Monthly Retainer",
    description:
      "Designed to protect your cap table. We provide long-term continuous development, design, or marketing support structured as a sustainable operational expense.",
    features: [
      "Predictable monthly expenditure",
      "Preserves your valuable startup equity",
      "Dedicated fractional team members",
      "Flexible scaling of resources on demand",
      "Continuous iteration and scale support",
    ],
    action: "Discuss Retainer Model",
  },
] as const;

const LIGHT_COLORS = ["#0a1f2e", "#1e4855", "#3f8aa0", "#78bfd0"];

function buildModels(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 82%" } });
  riseLines(q("[data-intro-text]")[0], { scrollTrigger: { trigger: q("[data-intro-text]")[0], start: "top 85%" } });

  gsap.utils.toArray<HTMLElement>("[data-model]", root).forEach((model) => {
    const inner = gsap.utils.selector(model);
    riseLetters(inner("h3")[0], { scrollTrigger: { trigger: model, start: "top 55%" } });
    gsap.from(inner("[data-item]"), {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "expo.out",
      stagger: 0.07,
      scrollTrigger: { trigger: model, start: "top 45%" },
    });
  });
}

/** Side by side does not fit two full stories, so the second slides over the first. */
function buildStack(root: HTMLElement) {
  const [first, second] = gsap.utils.toArray<HTMLElement>("[data-model]", root);
  gsap.to(first.querySelector("[data-surface]"), {
    scale: 0.9,
    rotationX: 5,
    opacity: 0.35,
    transformOrigin: "50% 0%",
    ease: "none",
    scrollTrigger: { trigger: second, start: "top bottom", end: "top top", scrub: true },
  });
}

const STACK_MEDIA = "(min-width: 1024px) and (min-height: 700px)";

export function EngagementModels() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildModels);
  useScrollScene(ref, buildStack, STACK_MEDIA);

  return (
    <section ref={ref} className="bg-[#04101a] pt-28 text-white md:pt-44">
      <div className="container mx-auto grid gap-7 px-6 pb-16 md:pb-28 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <h2
          data-intro
          className="font-display text-[clamp(3rem,8.4vw,8.5rem)] font-light leading-[0.9] tracking-[-0.045em]"
        >
          Engagement <b className="font-bold text-[#bfe4ef]">Models.</b>
        </h2>
        <p data-intro-text className="max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
          We structure our partnerships dynamically to align with your runway, keeping your immediate success as the
          shared primary objective.
        </p>
      </div>

      {MODELS.map((model) => {
        const dark = model.tone === "dark";
        return (
          <article key={model.title} data-model className="model-panel [perspective:1400px]">
            <div
              data-surface
              data-tone={model.tone}
              className={`relative flex h-full overflow-hidden rounded-t-[2rem] md:rounded-t-[3.5rem] ${
                dark ? "bg-[#0a1f2e] text-white" : "bg-[linear-gradient(160deg,#f4fbfd_0%,#d3ebf2_50%,#9fd3e3_100%)] text-[#0a1f2e]"
              }`}
            >
              {dark && (
                <div aria-hidden className="absolute inset-0">
                  <ColorBends
                    className="h-full w-full"
                    colors={LIGHT_COLORS}
                    rotation={60}
                    speed={0.2}
                    scale={1}
                    frequency={1}
                    warpStrength={1}
                    mouseInfluence={0.6}
                    noise={0.1}
                    parallax={0.4}
                    iterations={1}
                    intensity={1.2}
                    bandWidth={6}
                    transparent
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(4,16,26,0.35),rgba(4,16,26,0.82)_62%)]" />
                </div>
              )}
              <div className="container relative mx-auto grid gap-12 px-6 pb-16 pt-14 md:pb-20 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-32">
                <div className="flex flex-col">
                  <p className={`text-lg md:text-xl ${dark ? "text-[#bfe4ef]" : "text-[#1e4855]"}`}>{model.tag}</p>
                  <h3 className="mt-3 font-display text-[clamp(3rem,min(8vw,15svh),8.25rem)] font-bold leading-[0.9] tracking-[-0.045em]">
                    {model.title}
                  </h3>
                </div>
                <div className="flex flex-col lg:justify-end">
                  <p className={`text-pretty text-lg leading-relaxed md:text-xl ${dark ? "text-white/90" : "text-[#0a1f2e]/90"}`}>
                    {model.description}
                  </p>
                  <ul className="mb-9 mt-8">
                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        data-item
                        className={`border-t py-3.5 md:text-lg ${dark ? "border-white/25" : "border-[#0a1f2e]/20"}`}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`group inline-flex h-14 items-center gap-3 self-start rounded-full px-8 font-bold transition-colors ${
                      dark ? "bg-[#a7d9e8] text-[#04101a] hover:bg-white" : "bg-[#0a1f2e] text-white hover:bg-[#1e4855]"
                    }`}
                  >
                    {model.action}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function buildTogether(root: HTMLElement) {
  const letters = root.querySelectorAll("[data-letter]");
  riseLetters(root.querySelector("[data-stop]")!, { scrollTrigger: { trigger: root, start: "top 60%" } });
  // The letters of "alone" start scattered in depth and close ranks.
  gsap.from(letters, {
    x: (i) => (i - (letters.length - 1) / 2) * Math.min(window.innerWidth * 0.13, 190),
    y: (i) => (i % 2 ? 60 : -46),
    z: (i) => -260 - (i % 3) * 180,
    rotationY: (i) => (i % 2 ? 38 : -38),
    opacity: 0.2,
    ease: "power1.inOut",
    scrollTrigger: { trigger: root, start: "top 65%", end: "top 5%", scrub: 0.8 },
  });
}

export function TogetherCta() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildTogether);

  return (
    <section ref={ref} className="relative flex min-h-[80svh] items-center overflow-hidden bg-[#04101a] py-28 lg:min-h-svh lg:py-32 text-center text-white">
      <div aria-hidden className="absolute inset-0">
        <Velaris bg="#04101a" colors={["#2f7a91", "#1e4855", "#0a1f2e", "#04101a"]} speed={1.2} grain={0.25} height="100%" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#04101a] to-transparent" />
      <div className="container relative mx-auto px-6">
        <h2
          aria-label="Stop struggling alone."
          className="font-display text-[clamp(3.1rem,12.4vw,13rem)] leading-[0.9] tracking-[-0.045em]"
        >
          <span aria-hidden data-stop className="block font-light">
            Stop struggling
          </span>
          <span aria-hidden className="block font-bold text-[#d9f0f7] [perspective:900px]">
            {[..."alone."].map((letter, i) => (
              <span key={i} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </h2>
        <p className="mx-auto mt-10 max-w-2xl text-balance text-lg leading-relaxed text-white/85 md:text-xl">
          Get a full-stack partner who cares about your success as much as you do.
        </p>
        <div className="mt-10">
          <MagneticButton>
            <Link
              href="/contact"
              className="group inline-flex h-16 items-center gap-3 rounded-full bg-[#a7d9e8] px-10 text-lg font-bold text-[#04101a] transition-colors hover:bg-white"
            >
              Let&rsquo;s Build It
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
