import { useRef, type MouseEvent } from "react";
import { motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Velaris from "@/components/ui/velaris";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Step = {
  step: string;
  title: string;
  desc: string;
  note: string;
};

const PROCESS: Step[] = [
  {
    step: "01",
    title: "Clarity Before Commitment",
    desc: "We begin with the founder, the market, and the tension worth solving before anyone starts talking about scale.",
    note: "No inflated promises. No performative pitch theatre.",
  },
  {
    step: "02",
    title: "Pressure-Test The Opportunity",
    desc: "We challenge the idea from every angle until the signal is strong enough to build around with confidence.",
    note: "The goal is conviction, not comfort.",
  },
  {
    step: "03",
    title: "Build The Core Engine",
    desc: "Once alignment is real, we shape the brand, design the product, and build the operating core together.",
    note: "Execution across product, design, growth, and strategy.",
  },
  {
    step: "04",
    title: "Scale With Precision",
    desc: "After launch, we refine what works, remove what doesn't, and grow the company with deliberate discipline.",
    note: "Momentum is earned through iteration.",
  },
];

// Site teal palette (from the hero), tuned for a black canvas
const AURORA_COLORS = ["#9fd3e3", "#3f8aa0", "#1e4855", "#000000"];
const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function StepNode({ active }: { active: boolean }) {
  return (
    <div
      className={`h-3 w-3 rounded-full border transition-all duration-700 ${
        active
          ? "border-[#9fd3e3] bg-[#9fd3e3] shadow-[0_0_16px_rgba(159,211,227,0.6)]"
          : "border-white/25 bg-black"
      }`}
    />
  );
}

function StepCard({ step }: { step: Step }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const active = useInView(ref, { margin: "-35% 0px -35% 0px" });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
      viewport={{ once: true, margin: "-80px" }}
      className="relative grid grid-cols-1 gap-6 md:grid-cols-[80px_1fr] md:gap-12"
    >
      <div className="relative z-10 hidden justify-center pt-[50px] md:flex">
        <StepNode active={active} />
      </div>

      <div
        onMouseMove={onMove}
        className={`group relative overflow-hidden rounded-[28px] border bg-[#04080b] transition-[border-color,background-color,box-shadow] duration-700 ${
          active
            ? "border-[#9fd3e3]/20 bg-[#070d12] shadow-[0_40px_120px_-40px_rgba(63,138,160,0.45)]"
            : "border-white/[0.07]"
        }`}
      >
        {/* Cursor spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(159,211,227,0.08), transparent 60%)",
          }}
        />
        {/* Top edge light */}
        <div
          aria-hidden
          className={`absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#9fd3e3]/60 to-transparent transition-opacity duration-700 ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Outlined step number */}
        <span
          aria-hidden
          className={`pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[9rem] font-black leading-none text-transparent transition-opacity duration-700 md:-bottom-12 md:right-6 md:text-[12rem] ${
            active ? "opacity-100" : "opacity-50"
          }`}
          style={{ WebkitTextStroke: "1px rgba(159,211,227,0.09)" }}
        >
          {step.step}
        </span>

        <div className="relative p-7 md:p-12">
          <p className="mb-6 font-display text-xs font-semibold uppercase tracking-[0.28em] text-[#9fd3e3]/70">
            Step {step.step}
          </p>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_280px] lg:gap-16">
            <div>
              <h3 className="mb-5 font-display text-2xl font-bold leading-[1.1] text-white md:text-4xl">
                {step.title}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-white/55 md:text-lg">{step.desc}</p>
            </div>

            <figure className="relative border-l border-[#9fd3e3]/25 pl-5">
              <figcaption className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35">
                Design principle
              </figcaption>
              <blockquote className="font-display text-base leading-snug text-white/80 md:text-lg">
                “{step.note}”
              </blockquote>
            </figure>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Closing statement: scroll-linked reveal, faint to light teal        */
/* ------------------------------------------------------------------ */

const WHY_TEXT =
  "Fewer handoffs. Sharper judgment. A partner who helps make the hard calls early, not after the time and money are already spent.";
const WHY_WORDS = WHY_TEXT.split(" ");

function WhyWord({ progress, index, total, text }: { progress: MotionValue<number>; index: number; total: number; text: string }) {
  const start = (index / total) * 0.85;
  const end = start + 0.15;
  const from = "#0d3544";
  const color = useTransform(progress, [start, end], [from, index < total * 0.6 ? "#e6f6fb" : "#9fd3e3"]);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ color, opacity }} className="inline-block whitespace-pre">
      {text}{" "}
    </motion.span>
  );
}

function WhyItWorks() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "center 50%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const total = WHY_WORDS.length;

  return (
    <div ref={ref} className="mx-auto mt-28 max-w-6xl md:mt-36 md:pl-[128px]">
      <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-10 md:grid-cols-[180px_1fr] md:gap-12 md:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9fd3e3]/50">Why it works</p>
        <p className="max-w-3xl font-display text-2xl font-light leading-snug md:text-[2rem]">
          {WHY_WORDS.map((w, i) => (
            <WhyWord key={i} progress={progress} index={i} total={total} text={w} />
          ))}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function UpFrontMethodSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const headTop = useTransform(fill, (v) => `${v * 100}%`);

  return (
    <section className="relative overflow-hidden bg-black py-32 text-white md:py-40">
      <div className="container relative z-10 mx-auto px-6">
        {/* ---------- Header with aurora + horizon ---------- */}
        <div className="relative mx-auto mb-[250px] max-w-4xl text-center md:mb-[290px]">
          {/* Aurora rising from behind the horizon */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-10%] h-[calc(110%+260px)] w-[min(1500px,240vw)] -translate-x-1/2 opacity-45 md:opacity-100"
            style={{
              maskImage: "radial-gradient(ellipse 50% 60% at 50% 75%, black 20%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 50% 75%, black 20%, transparent 75%)",
            }}
          >
            <Velaris bg="#000000" colors={AURORA_COLORS} speed={1.6} grain={0.35} height="100%" />
          </div>

          {/* Planet horizon: the curve sits in the space above the cards */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[calc(100%+70px)] aspect-square w-[2200px] -translate-x-1/2 rounded-full"
            style={{
              background: "linear-gradient(to bottom, #000 0, #000 240px, rgba(0,0,0,0.85) 420px, transparent 700px)",
              boxShadow:
                "0 -1px 0 rgba(230,246,251,0.55), 0 -12px 40px -6px rgba(159,211,227,0.45), 0 -60px 160px -20px rgba(63,138,160,0.55)",
            }}
          >
            <div
              className="absolute inset-0 hidden rounded-full p-px md:block animate-[spin_28s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 330deg, #e6f6fb 350deg, transparent 360deg)",
                mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            viewport={{ once: true }}
            className="relative"
          >
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.34em] text-[#9fd3e3]/75">
              The UpFront Method
            </p>

            <h2 className="mb-8 font-display text-4xl font-bold leading-[0.98] tracking-tight md:text-7xl">
              From founder conviction to a company built with{" "}
              <span className="bg-gradient-to-r from-[#e6f6fb] via-[#9fd3e3] to-[#3f8aa0] bg-clip-text text-transparent">
                signal.
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl md:text-white/75">
              This is not an agency handoff. It is a deliberate partnership model designed to sharpen decisions,
              create clarity, and build the right engine before chasing growth.
            </p>
          </motion.div>
        </div>

        {/* ---------- Timeline ---------- */}
        <div ref={timelineRef} className="relative mx-auto max-w-6xl space-y-10 md:space-y-16">
          {/* Spine + scroll-linked fill */}
          <div aria-hidden className="absolute bottom-0 left-10 top-0 hidden w-px bg-white/[0.08] md:block">
            <motion.div
              className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-[#9fd3e3] via-[#3f8aa0] to-[#9fd3e3]"
              style={{ scaleY: fill }}
            />
            <motion.div
              className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6f6fb]"
              style={{ top: headTop }}
            />
          </div>

          {PROCESS.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </div>

        {/* ---------- Closing statement: fades in and lights up with scroll ---------- */}
        <WhyItWorks />
      </div>
    </section>
  );
}
