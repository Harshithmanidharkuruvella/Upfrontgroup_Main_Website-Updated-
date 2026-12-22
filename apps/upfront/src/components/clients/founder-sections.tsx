import { useCallback, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Velaris from "@/components/ui/velaris";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { riseLetters, riseLines } from "@/lib/reveal";

type Entry = { title: string; text: string };

/** Every industry at full size; the one at reading height opens. */
export function Industries({ items }: { items: Entry[] }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  const build = useCallback((root: HTMLElement) => {
    const q = gsap.utils.selector(root);
    riseLetters(q("h2")[0], { stagger: 0.014, scrollTrigger: { trigger: q("h2")[0], start: "top 82%" } });
    riseLines(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%" } });
    // Even steps through the list, so opening a row never moves the trigger points.
    const list = q("ul")[0];
    ScrollTrigger.create({
      trigger: list,
      start: "top 62%",
      end: "bottom 62%",
      onUpdate: ({ progress }) => setOpen(Math.min(items.length - 1, Math.floor(progress * items.length))),
    });
  }, [items.length]);
  useScrollScene(ref, build);

  return (
    <section
      ref={ref}
      data-tone="light"
      className="relative z-20 -mt-8 rounded-t-[2rem] bg-[linear-gradient(170deg,#ffffff_0%,#e6f3f7_45%,#b9dde8_100%)] py-28 text-[#0a1f2e] md:-mt-14 md:rounded-t-[3.5rem] md:py-44"
    >
      <div className="container mx-auto px-6">
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-[clamp(2.6rem,6.6vw,6.5rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Cross-industry, but <b className="font-bold">never generic.</b>
          </h2>
          <p data-intro className="max-w-xl leading-relaxed md:text-lg">
            Our frameworks travel well across categories, but the work never feels copy-pasted. Each company gets a tailored
            operating system, not a recycled playbook.
          </p>
        </div>
        <ul className="mt-16 md:mt-28">
          {items.map((item, i) => (
            <li
              key={item.title}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
              className="grid items-center gap-x-12 border-t border-[#0a1f2e]/20 py-5 last:border-b md:py-7 lg:min-h-[8.75rem] lg:grid-cols-[1.35fr_1fr]"
            >
              <h3
                className={`font-display text-[clamp(2rem,5.6vw,5.4rem)] font-bold leading-none tracking-[-0.04em] transition-[color,translate] duration-500 ease-out ${
                  open === i ? "text-[#0a1f2e] lg:translate-x-4" : "text-[#4d8496]"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-3 leading-relaxed transition-[opacity,translate] duration-500 ease-out md:text-lg lg:mt-0 ${
                  open === i ? "" : "lg:translate-y-3 lg:opacity-0"
                }`}
              >
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function buildFit(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("h2")[0], { stagger: 0.012, scrollTrigger: { trigger: q("h2")[0], start: "top 80%" } });
  riseLines(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%" } });
  gsap.from(q("[data-trait]"), {
    y: 70,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out",
    stagger: 0.12,
    scrollTrigger: { trigger: q("[data-traits]")[0], start: "top 80%" },
  });
}

/** Founders check themselves against the profile, and the room brightens with every yes. */
export function FounderFit({ traits, markers }: { traits: Entry[]; markers: Entry[] }) {
  const ref = useRef<HTMLElement>(null);
  const [yes, setYes] = useState<string[]>([]);
  useScrollScene(ref, buildFit);
  const all = yes.length === traits.length;

  return (
    <section ref={ref} data-tone="dark" className="relative overflow-hidden bg-[#04101a] py-28 text-white md:py-44">
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: 0.25 + (yes.length / traits.length) * 0.75 }}
      >
        <Velaris bg="#04101a" colors={["#2f7a91", "#1e4855", "#12394a", "#04101a"]} speed={1.2} grain={0.25} height="100%" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#04101a_0%,rgba(4,16,26,0.35)_30%,rgba(4,16,26,0.35)_70%,#04101a_100%)]" />
      <div className="container relative mx-auto px-6">
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-[clamp(2.6rem,6.2vw,6rem)] font-light leading-[0.97] tracking-[-0.045em]">
            The founders we back tend to <b className="font-bold text-[#cdeaf3]">share a few things.</b>
          </h2>
          <p data-intro className="max-w-xl leading-relaxed text-white/85 md:text-lg">
            We are at our best when the founder brings conviction, urgency, and a willingness to build with real operational
            discipline.
          </p>
        </div>

        <div data-traits className="mt-14 grid gap-4 md:mt-24 lg:grid-cols-3 lg:gap-5">
          {traits.map((trait) => {
            const on = yes.includes(trait.title);
            return (
              <div key={trait.title} data-trait>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setYes(on ? yes.filter((title) => title !== trait.title) : [...yes, trait.title])}
                  className={`group flex h-full w-full flex-col rounded-[1.75rem] p-7 text-left transition-[background-color,color,scale] duration-500 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a7d9e8] md:p-9 lg:min-h-[27rem] ${
                    on ? "bg-[#d9f0f7] text-[#0a1f2e]" : "bg-[#12303f]/85 text-white hover:bg-[#1e4855]"
                  }`}
                >
                  <span className="font-display text-[clamp(1.9rem,2.9vw,2.9rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    {trait.title}
                  </span>
                  <span className="mt-4 leading-relaxed opacity-90 md:text-lg lg:mt-6">{trait.text}</span>
                  <span className="mt-8 flex items-center gap-3 font-bold lg:mt-auto lg:pt-8">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                        on ? "border-[#0a1f2e] bg-[#0a1f2e] text-white" : "border-white/60 group-hover:border-white"
                      }`}
                    >
                      <Check className={`h-5 w-5 transition-[opacity,scale] duration-300 ${on ? "" : "scale-50 opacity-0"}`} />
                    </span>
                    That&rsquo;s me
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-20 flex flex-col gap-9 md:mt-32 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl">
            <h2 aria-live="polite" className="font-display text-[clamp(2.5rem,5.6vw,5.25rem)] font-bold leading-[0.97] tracking-[-0.04em]">
              {all ? "You fit the profile." : "Think you fit the profile?"}
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-white/85 md:text-lg">
              We can usually tell very quickly whether the chemistry, ambition, and operating model are right for a serious
              partnership.
            </p>
          </div>
          <Link
            href="/contact"
            className={`group inline-flex h-16 shrink-0 items-center gap-3 self-start whitespace-nowrap rounded-full px-9 text-lg font-bold text-[#04101a] transition-[background-color,box-shadow] duration-700 hover:bg-white lg:self-auto ${
              all ? "bg-white shadow-[0_0_90px_10px_rgba(167,217,232,0.55)]" : "bg-[#a7d9e8]"
            }`}
          >
            {all ? "Let’s talk" : "Check if you qualify"}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <dl className="mt-20 grid gap-8 border-t border-white/25 pt-9 md:mt-32 md:grid-cols-3 md:gap-10">
          {markers.map((marker) => (
            <div key={marker.title}>
              <dt className="font-display text-2xl font-bold md:text-3xl">{marker.title}</dt>
              <dd className="mt-3 leading-relaxed text-white/85">{marker.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
