import { useRef } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { MagneticButton } from "@/components/ui/magnetic-button";
import Velaris from "@/components/ui/velaris";
import { useScrollScene } from "@/hooks/use-scroll-scene";

const AURORA = ["#78bfd0", "#3f8aa0", "#1e4855", "#04101a"];

const VOWS = [
  "We do not take on competing startups.",
  "We do not make decisions without founder approval.",
  "We operate with honesty.",
];

function buildVows(root: HTMLElement) {
  gsap.utils.toArray<HTMLElement>("[data-vow]", root).forEach((vow) => {
    gsap.fromTo(
      vow,
      { backgroundPositionX: "100%" },
      {
        backgroundPositionX: "0%",
        ease: "none",
        scrollTrigger: { trigger: vow, start: "top 88%", end: "bottom 48%", scrub: 0.5 },
      },
    );
  });
}

/** Three promises that light up, left to right, as they are read. */
export function Conduct() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useScrollScene(ref, buildVows);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#04101a] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80">
        <Velaris bg="#0a1f2e" colors={AURORA} speed={reducedMotion ? 0 : 1.6} grain={0.3} height="100%" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#04101a_0%,rgba(4,16,26,0.35)_30%,rgba(4,16,26,0.35)_75%,#04101a_100%)]" />
      </div>
      <div className="container relative mx-auto px-6 py-32 md:py-56">
        <h2 className="mb-12 font-display text-xl font-medium tracking-normal text-[#a7d9e8] md:mb-20 md:text-2xl">
          The UpFront Priority: our code of conduct
        </h2>
        <div className="space-y-14 md:space-y-28">
          {VOWS.map((vow, i) => (
            <p
              key={vow}
              data-vow
              className={`conduct-vow max-w-[15em] md:max-w-[10.5em] pb-[0.1em] font-display text-[clamp(2.5rem,7.4vw,7.5rem)] font-bold leading-[1] tracking-tighter ${
                i === 1 ? "md:ml-auto" : ""
              }`}
            >
              {vow}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function buildSpark(root: HTMLElement) {
  gsap.from("[data-spark]", {
    scale: 0.04,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top 80%", end: "bottom 95%", scrub: 0.6 },
  });
}

export function SparkCta() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildSpark);

  return (
    <section ref={ref} className="relative overflow-hidden bg-white text-[#0a1f2e]">
      <div
        aria-hidden
        data-spark
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#e6f6fb_14%,#a7d9e8_38%,rgba(167,217,232,0.4)_55%,transparent_70%)]"
      />
      <div className="container relative mx-auto flex min-h-[90svh] flex-col items-center justify-center px-6 py-32 text-center">
        <h2 className="max-w-5xl font-display text-[clamp(3rem,9vw,9rem)] leading-[0.95] tracking-tighter">
          <span className="font-light">Ready to bring </span>
          <span className="whitespace-nowrap font-bold italic text-[#1e4855]">it to life?</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#1e4855] md:text-xl">
          Let&rsquo;s set up an initial conversation. Tell us your idea. We rarely require a pitch deck. We just want to
          see the spark.
        </p>
        <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row">
          <MagneticButton>
            <Link
              href="/contact"
              className="group inline-flex h-16 items-center gap-3 rounded-full bg-[#0a1f2e] px-10 text-lg font-bold text-white transition-colors hover:bg-[#1e4855]"
            >
              Reach Out
              <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
          <Link
            href="/services"
            className="inline-flex h-16 items-center rounded-full border-2 border-[#0a1f2e] px-10 text-lg font-bold transition-colors hover:bg-[#0a1f2e] hover:text-white"
          >
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
