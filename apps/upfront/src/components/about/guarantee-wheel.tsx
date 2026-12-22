import { useRef } from "react";
import { gsap } from "gsap";
import { useScrollScene } from "@/hooks/use-scroll-scene";

const COMMITMENTS = [
  { title: "Skin in the Game", desc: "Because we work for equity, our financial return depends entirely on the quality of our work. Poor delivery hurts us directly." },
  { title: "Milestone Delivery", desc: "We structure every project into short milestones. You review and approve before we move to the next phase." },
  { title: "Revision Commitment", desc: "We don't consider something 'done' until you are satisfied. Our agreements specify guaranteed revision cycles." },
  { title: "Dedicated Contact", desc: "You are assigned a dedicated relationship manager who handles quality, timelines, and cross-functional communication." },
  { title: "Standard of Work", desc: "Our team isn't outsourced juniors. We are professionals with proven track records in engineering, design, and growth." },
  { title: "Post-Launch Support", desc: "We provide post-launch monitoring, bug fixes, and optimization to ensure your product performs gracefully in the wild." },
];

/** Degrees between neighbouring commitments on the wheel. */
const STEP = 24;
const LAST = COMMITMENTS.length - 1;

function buildWheel(root: HTMLElement) {
  const titles = gsap.utils.toArray<HTMLElement>("[data-title]", root);
  const details = gsap.utils.toArray<HTMLElement>("[data-detail]", root);
  const wheel = root.querySelector("[data-wheel]");
  const turn = { at: 0 };

  // Each title dwells at the needle, then the wheel turns. Done here rather
  // than with scroll snapping, which would fight the page's smooth scrolling.
  const dwell = gsap.parseEase("power3.inOut");

  const draw = () => {
    const from = Math.min(Math.floor(turn.at), LAST - 1);
    const at = from + dwell(turn.at - from);
    gsap.set(wheel, { rotation: -at * STEP });
    titles.forEach((title, i) => {
      const distance = Math.abs(i - at);
      gsap.set(title, { opacity: Math.max(0.16, 1 - distance * 0.95) });
      gsap.set(details[i], {
        autoAlpha: Math.max(0, 1 - distance * 2.4),
        y: (i - at) * 90,
      });
    });
  };

  draw();
  gsap.to(turn, {
    at: LAST,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    },
  });
}

export function GuaranteeWheel() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildWheel, "(min-width: 1024px)");

  return (
    <section
      ref={ref}
      aria-labelledby="guarantee-title"
      className="relative bg-[#04101a] text-white lg:motion-safe:h-[420svh]"
    >
      <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-[100svh] lg:motion-safe:overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60vh_60vh_at_30vw_50%,rgba(120,191,208,0.34),transparent_70%),radial-gradient(90vh_90vh_at_-8vh_50%,rgba(30,72,85,0.9),transparent_75%)]"
        />

        {/* Heading: the hub of the wheel on large screens */}
        <div className="container relative mx-auto px-6 pt-28 lg:motion-safe:absolute lg:motion-safe:left-0 lg:motion-safe:top-1/2 lg:motion-safe:w-[46vh] lg:motion-safe:-translate-y-1/2 lg:motion-safe:pl-[5vw] lg:motion-safe:pr-0 lg:motion-safe:pt-0">
          <h2
            id="guarantee-title"
            className="font-display text-[clamp(2.75rem,6.4vh,4.5rem)] leading-[0.98] tracking-tighter"
          >
            <span className="font-light">The Quality </span>
            <span className="font-bold italic text-[#a7d9e8]">Guarantee.</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/75">
            Trusting a partner with your startup requires immense confidence. Here is how we ensure extraordinary
            delivery.
          </p>
        </div>

        {/* Plain list: small screens, reduced motion and screen readers */}
        <ul className="container relative mx-auto grid gap-x-12 px-6 pb-28 pt-12 lg:grid-cols-2 lg:motion-safe:sr-only">
          {COMMITMENTS.map(({ title, desc }) => (
            <li key={title} className="border-t border-white/20 py-7">
              <h3 className="font-display text-3xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-white/75">{desc}</p>
            </li>
          ))}
        </ul>

        <div aria-hidden className="hidden lg:motion-safe:block">
          <div data-wheel className="guarantee-wheel">
            <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
              <circle r="100" stroke="#a7d9e8" strokeOpacity="0.4" strokeWidth="0.18" />
              {Array.from({ length: 180 }, (_, i) => (
                <line
                  key={i}
                  x1={i % 12 === 0 ? 94 : 97.5}
                  x2="100"
                  stroke="#a7d9e8"
                  strokeOpacity={i % 12 === 0 ? 0.9 : 0.35}
                  strokeWidth="0.2"
                  transform={`rotate(${i * 2})`}
                />
              ))}
            </svg>
            {COMMITMENTS.map(({ title }, i) => (
              <div
                key={title}
                className="absolute left-1/2 top-1/2 h-0 origin-left"
                style={{ transform: `rotate(${i * STEP}deg) translateX(calc(var(--wheel-r) + 3.5vh))` }}
              >
                <p
                  data-title
                  className="-translate-y-1/2 whitespace-nowrap font-display text-[clamp(2rem,3.7vw,4.25rem)] font-bold leading-none tracking-tighter"
                >
                  {title}
                </p>
              </div>
            ))}
          </div>
          {/* Needle marking the active commitment */}
          <span className="absolute left-[calc(54vh-0.45rem)] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_30px_8px_rgba(167,217,232,0.8)]" />
          <div className="absolute left-[73vw] right-[5vw] top-1/2">
            {COMMITMENTS.map(({ title, desc }) => (
              <div key={title} className="absolute inset-x-0 top-0 -translate-y-1/2">
                <p data-detail className="text-base leading-relaxed text-white/85 xl:text-lg">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
