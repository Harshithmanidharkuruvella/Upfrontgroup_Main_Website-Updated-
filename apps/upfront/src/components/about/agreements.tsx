import { useRef } from "react";
import { gsap } from "gsap";
import { useScrollScene } from "@/hooks/use-scroll-scene";

const DEAL =
  "We believe in the power of your vision so deeply that we *don't* *charge* *money* *upfront* for the build. Instead, we invest our time, skills, and resources in exchange for an *agreed* *equity* *stake.*";

const OWNERSHIP = [
  ["Code", "Yours"],
  ["Designs", "Yours"],
  ["Copy", "Yours"],
  ["Strategies", "Yours"],
  ["Licensing rights we keep", "None"],
];

const OPEN_BOOK = [
  "A formal Founders Agreement or SAFE",
  "Regular progress updates",
  "Access to project tools",
  "Complete transparency into our processes",
];

function buildScene(root: HTMLElement) {
  gsap.from("[data-word]", {
    opacity: 0.14,
    stagger: 0.05,
    duration: 0.2,
    ease: "none",
    scrollTrigger: { trigger: "[data-deal]", start: "top 78%", end: "bottom 45%", scrub: 0.4 },
  });
  gsap.from("[data-after]", {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: "expo.out",
    scrollTrigger: { trigger: "[data-after]", start: "top 85%" },
  });

  // The agreement swings up flat, hinged on its top edge so it stays level with
  // the box beside it, then gets filled in and signed.
  gsap.from("[data-sheet]", {
    rotationX: -46,
    transformOrigin: "50% 0%",
    ease: "none",
    scrollTrigger: { trigger: "[data-sheet-stage]", start: "top bottom", end: "top 50%", scrub: 0.6 },
  });
  gsap
    .timeline({ scrollTrigger: { trigger: "[data-sheet-stage]", start: "top 45%" } })
    .from("[data-owned]", { opacity: 0, x: 24, duration: 0.6, ease: "expo.out", stagger: 0.12 })
    .fromTo(
      "[data-signature]",
      { strokeDashoffset: 1.05 },
      { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: 0.5 },
      "-=0.2",
    );

  const box = root.querySelector("[data-box]");
  gsap.set("[data-door]", { visibility: "visible" });
  // Stacked on a phone, the box opens as it comes into view; beside the agreement it waits its turn.
  const stacked = () => window.innerWidth < 1024;
  gsap
    .timeline({ scrollTrigger: { trigger: box, start: () => (stacked() ? "top 82%" : "top 45%"), end: () => (stacked() ? "top 38%" : "top 5%"), scrub: 0.6 } })
    .to("[data-door='left']", { rotationY: -104, ease: "power1.inOut" }, 0)
    .to("[data-door='right']", { rotationY: 104, ease: "power1.inOut" }, 0)
    .from("[data-inside]", { opacity: 0, scale: 0.9, ease: "power1.out" }, 0.1);
}

const doorClass =
  "invisible absolute inset-y-0 z-10 flex w-1/2 items-start overflow-hidden pt-24 lg:items-center lg:pt-0 bg-[linear-gradient(160deg,#0b0f13,#000_60%)] font-display text-[clamp(2.75rem,6.4vw,6.5rem)] font-bold tracking-tighter text-white/90 [backface-visibility:hidden]";

export function Agreements() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, buildScene);

  return (
    <section
      ref={ref}
      className="relative bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_30%,#cfe8f0_68%,#eef7fa_100%)] text-[#0a1f2e]"
    >
      <div className="container mx-auto px-6 pt-32 md:pt-52">
        <p
          data-deal
          className="max-w-6xl font-display text-[clamp(2rem,5.2vw,5rem)] font-light leading-[1.1] tracking-tight"
        >
          {DEAL.split(" ").map((word, i) => (
            <span key={i}>
              <span data-word className={word.startsWith("*") ? "font-bold text-[#1e4855]" : undefined}>
                {word.replaceAll("*", "")}
              </span>{" "}
            </span>
          ))}
        </p>
        <p
          data-after
          className="mt-14 max-w-xl text-lg leading-relaxed text-[#1e4855] md:ml-auto md:mt-24 md:text-xl"
        >
          If you need long-term operational support without diluting your equity further, we seamlessly transition into
          a monthly payment structure tailored to not burden your runway.
        </p>
      </div>

      <div className="container mx-auto grid gap-8 px-6 pb-32 pt-24 md:pb-44 md:pt-32 lg:grid-cols-2">
        <div data-sheet-stage className="[perspective:1400px]">
          <article
            data-sheet
            className="relative flex h-full flex-col bg-white p-7 shadow-[0_2px_4px_rgba(10,31,46,0.06),0_60px_90px_-40px_rgba(10,31,46,0.45)] sm:p-12"
          >
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.25rem)] font-bold leading-none tracking-tighter">
              It&rsquo;s Your Startup.
            </h2>
            <p className="mt-6 max-w-lg text-pretty leading-relaxed text-[#1e4855] md:text-lg">
              We sign a mutual Non-Disclosure Agreement (NDA) before any detailed discussions. Your intellectual
              property remains yours. All work created by Upfront belongs entirely to the startup entity upon formalization.
            </p>
            <dl data-ledger className="mt-10 border-t-2 border-[#0a1f2e]">
              {OWNERSHIP.map(([item, owner]) => (
                <div key={item} className="flex items-baseline justify-between gap-6 border-b border-[#0a1f2e]/15 py-3.5">
                  <dt className="md:text-lg">{item}</dt>
                  <dd data-owned className="font-display text-xl font-bold italic text-[#2f7a91] md:text-2xl">
                    {owner}
                  </dd>
                </div>
              ))}
            </dl>
            <div aria-hidden className="mt-auto grid grid-cols-2 gap-8 pt-10 text-sm text-[#1e4855]">
              {[
                { who: "You", d: "M6 44C18 10 30 6 28 26S14 58 24 50s20-34 30-32-10 30 2 30 14-22 24-22-2 22 8 22 14-16 24-18 6 14 18 12 24-10 40-14" },
                { who: "UpFront", d: "M8 20c-4 20-2 32 10 28s18-30 18-30-6 30 4 30 16-24 26-24 2 22-8 22 0-36 26-44-6 60-10 58 14-34 26-32 0 24 12 22 28-12 46-20" },
              ].map(({ who, d }) => (
                <div key={who}>
                  <svg viewBox="0 0 176 64" className="h-14 w-full" fill="none" preserveAspectRatio="xMinYMid meet">
                    <path
                      data-signature
                      d={d}
                      pathLength={1}
                      strokeDasharray="1 1.1"
                      stroke="#0a1f2e"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="border-t border-[#0a1f2e]/40 pt-2">{who}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="[perspective:1600px]">
          <article
            data-box
            className="relative flex h-full min-h-[540px] flex-col bg-[radial-gradient(90%_70%_at_50%_0%,#78bfd0_0%,#2f7a91_30%,#12303f_65%,#0a1f2e_100%)] p-7 text-white shadow-[0_60px_90px_-40px_rgba(10,31,46,0.7)] sm:p-12"
          >
            <div data-inside className="flex flex-1 flex-col">
              <h2 className="font-display text-[clamp(2.25rem,4.5vw,4.25rem)] font-bold leading-none tracking-tighter">
                No Black Boxes.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-white/85 md:text-lg lg:min-h-[6lh] xl:min-h-[4lh]">
                We maintain an open-book communication policy. Here is what you&rsquo;ll receive.
              </p>
              <ul className="mt-10 flex flex-1 flex-col">
                {OPEN_BOOK.map((item) => (
                  <li key={item} className="flex flex-1 items-center border-t border-white/25 py-4 md:text-xl">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden data-door="left" className={`${doorClass} left-0 origin-left justify-end pr-[0.12em]`}>
              black
            </div>
            <div aria-hidden data-door="right" className={`${doorClass} right-0 origin-right justify-start pl-[0.12em]`}>
              box
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
