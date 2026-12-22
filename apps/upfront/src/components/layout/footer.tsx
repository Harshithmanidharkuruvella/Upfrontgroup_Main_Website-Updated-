import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowUp } from "lucide-react";
import { gsap } from "gsap";
import { MagneticButton } from "@/components/ui/magnetic-button";
import Velaris from "@/components/ui/velaris";

const BACKDROP_COLORS = ["#78bfd0", "#3f8aa0", "#1e4855", "#04101a"];

const EMAIL = "buildwithupfront@gmail.com";

/** `hash` values match the section ids on the services page. */
const SERVICES = [
  { label: "Technology & Product", hash: "tech-product" },
  { label: "Marketing & Growth", hash: "marketing-growth" },
  { label: "Design & Branding", hash: "design-branding" },
  { label: "Business Strategy", hash: "business-strategy" },
  { label: "Team & Talent", hash: "team-talent" },
];

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Clients", href: "/clients" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Add real profile URLs here and the links appear in the footer. */
const SOCIALS: { label: string; href: string }[] = [];

/** Vector version of /logo.png, one path per letter so each can animate. */
const LETTERS = [
  { id: "u", d: "M12 59H30a4 4 0 0 1 4 4V120a25.4 25.4 0 0 0 50.8 0V63a4 4 0 0 1 4-4H106.200a4 4 0 0 1 4 4V120a51 51 0 0 1-102.2 0V63a4 4 0 0 1 4-4Z" },
  { id: "p", d: "M121 114.700A56.3 56.3 0 1 1 147.2 162.300V207.500a4 4 0 0 1-4 4H125a4 4 0 0 1-4-4ZM177.5 84.300a30.6 30.6 0 1 0 0 61.200a30.6 30.6 0 1 0 0-61.200Z" },
  { id: "f", d: "M243 58A50 50 0 0 1 293 8H297a4 4 0 0 1 4 4V29.700a4 4 0 0 1-4 4H293.500A24.5 24.5 0 0 0 269 59.200H289.200a4 4 0 0 1 4 4V81a4 4 0 0 1-4 4H269V167a4 4 0 0 1-4 4H247a4 4 0 0 1-4-4Z" },
  { id: "r", d: "M300.5 162.700V112A53.5 53.5 0 0 1 350.3 58.700a4 4 0 0 1 4.2 4V80.700a4 4 0 0 1-3.6 4A27.8 27.8 0 0 0 326 112V152.700a4 4 0 0 1-2.2 3.600L305.8 165.900a3.6 3.6 0 0 1-5.3-3.200Z" },
  { id: "o", d: "M365 153A59 59 0 0 1 353.7 120.500A59 59 0 0 1 449.5 74.200Q450.5 76.3 448.5 76.800L417.5 84.200L406 88Q404 88.8 404 91V97.500Q404 100.7 407 100.700C414 100.6 421 99 427.8 96.500L399.9 143.500Q398.6 145.5 397.3 143.500L391.5 133.500C387.5 127.5 379 127.5 375.4 134L366.5 151.500Q365.7 153.5 365 153ZM453.5 78.500A59 59 0 0 1 454.3 162.200A59 59 0 0 1 375 166Q373.5 163.5 374.8 161L382.3 148.300Q383.8 146 385.2 148.500L390.3 159C393.5 166.3 401.5 166.3 405.3 159.500L438 106.500Q439.7 104 439.8 107L440.8 119C441.3 125.5 444 128.6 448.5 128.600C452.3 128.6 453.8 127 453.8 123Z" },
  { id: "n", d: "M479.5 167V110a51.8 51.8 0 0 1 103.6 0V167a4 4 0 0 1-4 4H561a4 4 0 0 1-4-4V110a25.8 25.8 0 0 0-51.6 0V167a4 4 0 0 1-4 4H483.500a4 4 0 0 1-4-4Z" },
  { id: "t", d: "M598 27.500H615.500a4 4 0 0 1 4 4V59.200H649.500a4 4 0 0 1 4 4V81a4 4 0 0 1-4 4H619.500V120A25.5 25.5 0 0 0 645 145.500H649.500a4 4 0 0 1 4 4V167a4 4 0 0 1-4 4H645A51 51 0 0 1 594 120V31.500a4 4 0 0 1 4-4Z" },
];

const focusClass =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a7d9e8]";
const linkClass = `text-lg leading-snug text-white/85 transition-colors hover:text-[#a7d9e8] ${focusClass}`;
const legalClass = `py-2 transition-colors hover:text-white ${focusClass}`;
const headingClass = "mb-4 font-sans text-sm font-semibold tracking-normal text-[#a7d9e8]";

function Wordmark() {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const timeline = gsap
        .timeline({ paused: true })
        .from("[data-letter]", { y: 230, duration: 1.1, ease: "expo.out", stagger: 0.06 })
        // The "o" turns as it lands, so its arrow swings round to point up.
        .from(
          "[data-letter='o']",
          { rotation: -150, transformOrigin: "50% 50%", duration: 1.5, ease: "expo.out" },
          0.24,
        );

      // Light travels slowly across the letters, like the page backgrounds.
      const shimmer = gsap.to("[data-light]", {
        attr: { gradientTransform: "translate(1300 0)" },
        duration: 16,
        ease: "none",
        repeat: -1,
        paused: true,
      });

      // An observer, not ScrollTrigger: page heights above the footer change
      // with routes and accordions, which would leave trigger positions stale.
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= 0.25) timeline.play();
          shimmer.paused(!entry.isIntersecting);
        },
        { threshold: [0, 0.25] },
      );
      observer.observe(svg);
    }, svg);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="8 8 645.5 203.5"
      role="img"
      aria-label="UpFront"
      className="block w-full overflow-hidden"
      fill="url(#footer-wordmark-light)"
      fillRule="evenodd"
    >
      <defs>
        {/* Repeats every 1300 units, matching the shimmer distance above. */}
        <linearGradient
          id="footer-wordmark-light"
          data-light
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="650"
          y2="0"
          spreadMethod="reflect"
          gradientTransform="translate(0 0)"
        >
          <stop offset="0" stopColor="#f1fafd" />
          <stop offset="0.4" stopColor="#a7d9e8" />
          <stop offset="1" stopColor="#2f7a91" />
        </linearGradient>
      </defs>
      {LETTERS.map((letter) => (
        <path key={letter.id} data-letter={letter.id} d={letter.d} />
      ))}
    </svg>
  );
}

export default function Footer() {
  const [location] = useLocation();
  const reducedMotion = useReducedMotion();

  // The layout scrolls on route changes; this covers links to the current page.
  const scrollIfCurrent = (path: string, hash?: string) => {
    if (location !== path) return;
    const target = hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0 });
  };

  return (
    <footer className="dark relative z-10 overflow-hidden bg-[#04101a] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Velaris
          bg="#0a1f2e"
          colors={BACKDROP_COLORS}
          speed={reducedMotion ? 0 : 1.6}
          grain={0.3}
          height="100%"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,26,0.45)_0%,rgba(4,16,26,0.1)_30%,rgba(4,16,26,0.05)_70%,rgba(4,16,26,0.7)_100%)]" />
      </div>

      <div className="container relative mx-auto px-6 pt-24 pb-8 md:pt-36 md:pb-10">
        <div className="text-center">
          <h2 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[1] tracking-tighter">
            <span className="block font-light text-white/90">Bring the idea.</span>
            <span className="block bg-gradient-to-r from-[#e6f6fb] via-[#a7d9e8] to-[#84c7dc] bg-clip-text px-2 pb-[0.12em] font-bold italic text-transparent">
              We&rsquo;ll build <span className="whitespace-nowrap">it with you.</span>
            </span>
          </h2>
          <div className="mt-8 flex justify-center md:mt-10">
            <MagneticButton>
              <Link
                href="/contact"
                onClick={() => scrollIfCurrent("/contact")}
                className="group inline-flex h-16 items-center gap-3 rounded-full bg-accent px-10 text-lg font-bold text-accent-foreground shadow-lg shadow-accent/30 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Start the conversation
                <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 rounded-[2rem] border border-white/15 bg-[#04101a]/55 p-7 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:p-10 md:mt-24 lg:grid-cols-4 lg:p-12">
          <nav aria-label="Services" className="col-span-2">
            <h3 className={headingClass}>Services</h3>
            <ul className="grid gap-x-6 sm:grid-cols-2">
              {SERVICES.map(({ label, hash }) => (
                <li key={hash} className="py-2">
                  <Link
                    href={`/services#${hash}`}
                    onClick={() => scrollIfCurrent("/services", hash)}
                    className={linkClass}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="col-span-2 sm:col-span-1">
            <h3 className={headingClass}>Company</h3>
            <ul className="grid grid-cols-2 gap-x-6">
              {COMPANY.map(({ label, href }) => (
                <li key={href} className="py-2">
                  <Link href={href} onClick={() => scrollIfCurrent(href)} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <h3 className={headingClass}>Write to us</h3>
            <p className="py-2">
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                {EMAIL}
              </a>
            </p>
            {SOCIALS.length > 0 && (
              <ul className="flex flex-wrap gap-x-6">
                {SOCIALS.map(({ label, href }) => (
                  <li key={label} className="py-2">
                    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <Wordmark />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-white/75 md:mt-10">
          <p className="w-full py-2 sm:mr-auto sm:w-auto">© {new Date().getFullYear()} UpFront Group</p>
          <Link href="/privacy" onClick={() => scrollIfCurrent("/privacy")} className={legalClass}>
            Privacy
          </Link>
          <Link href="/terms" onClick={() => scrollIfCurrent("/terms")} className={legalClass}>
            Terms
          </Link>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className={`inline-flex items-center gap-2 ${legalClass}`}
          >
            Back to top
            <ArrowUp aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
