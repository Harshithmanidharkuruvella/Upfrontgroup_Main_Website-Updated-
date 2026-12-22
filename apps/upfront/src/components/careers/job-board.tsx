import { useEffect, useMemo, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { gsap } from "gsap";
import { Link } from "wouter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JOBS } from "@/lib/jobs";
import { useScrollScene } from "@/hooks/use-scroll-scene";
import { riseLetters, riseLines } from "@/lib/reveal";

const DEPARTMENTS = [...new Set(JOBS.map((job) => job.department))].sort();
const LOCATIONS = [...new Set(JOBS.map((job) => job.location))].sort();

function build(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  riseLetters(q("h2")[0], { scrollTrigger: { trigger: q("h2")[0], start: "top 82%" } });
  riseLines(q("[data-intro]")[0], { scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 85%" } });
}

export function JobBoard() {
  const ref = useRef<HTMLElement>(null);
  const [term, setTerm] = useState("");
  const [department, setDepartment] = useState("all");
  const [location, setLocation] = useState("all");
  useScrollScene(ref, build);
  // The dark slab glides to whichever role the pointer or keyboard is on.
  const [slab, setSlab] = useState<{ id: number | string; top: number; height: number } | null>(null);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = matchMedia("(min-width: 768px) and (hover: hover)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => setSlab(null), [term, department, location, desktop]);
  const light = (id: number | string, row: HTMLElement | null) =>
    desktop && row && setSlab({ id, top: row.offsetTop, height: row.offsetHeight });

  const jobs = useMemo(() => {
    const text = term.trim().toLowerCase();
    return JOBS.filter(
      (job) =>
        `${job.title} ${job.company}`.toLowerCase().includes(text) &&
        (department === "all" || job.department === department) &&
        (location === "all" || job.location === location),
    );
  }, [term, department, location]);
  const clear = () => {
    setTerm("");
    setDepartment("all");
    setLocation("all");
  };

  return (
    <section ref={ref} id="open-roles" data-tone="light" className="scroll-mt-0 bg-[linear-gradient(180deg,#ffffff,#e6f3f7)] py-28 text-[#0a1f2e] md:py-44">
      <div className="container mx-auto px-6">
        <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-[clamp(2.7rem,6.8vw,6.75rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Start building <b className="font-bold">today.</b>
          </h2>
          <p data-intro className="max-w-xl leading-relaxed md:text-lg">
            Roles are split between the UpFront Core Team (building multiple startups) and dedicated full-time roles embedded
            within our Partner Startups.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-[1fr_16rem]">
          <label className="relative block">
            <span className="sr-only">Search titles or companies</span>
            <Search aria-hidden className="pointer-events-none absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2" />
            <input
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search titles or companies..."
              className="h-16 w-full rounded-full border border-[#0a1f2e]/25 bg-white pl-14 pr-6 text-lg outline-none transition-[border-color,box-shadow] placeholder:text-[#4a6875] focus:border-[#1e4855] focus:shadow-[0_0_0_4px_rgba(47,122,145,0.2)]"
            />
          </label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger aria-label="Location" className="h-16 rounded-full border-[#0a1f2e]/25 bg-white px-6 text-lg">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-2xl">
              <SelectItem value="all">All Locations</SelectItem>
              {LOCATIONS.map((name) => (
                <SelectItem key={name} value={name}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div role="group" aria-label="Department" className="mt-5 flex flex-wrap gap-2">
          {["all", ...DEPARTMENTS].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={department === name}
              onClick={() => setDepartment(name)}
              className={`h-11 rounded-full px-5 font-medium transition-colors ${
                department === name ? "bg-[#0a1f2e] text-white" : "bg-[#cfe6ee] text-[#0a1f2e] hover:bg-[#a7d9e8]"
              }`}
            >
              {name === "all" ? "All Departments" : name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-10 md:mt-14">
          {jobs.length} open {jobs.length === 1 ? "role" : "roles"}
        </p>

        {jobs.length > 0 ? (
          <ul className="relative mt-4" onPointerLeave={() => setSlab(null)}>
            <AnimatePresence>
              {slab && (
                <motion.li
                  key="slab"
                  role="presentation"
                  aria-hidden
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -inset-x-4 z-[1] rounded-[1.75rem] bg-[linear-gradient(115deg,#0a1f2e_30%,#1e4855_100%)] shadow-[0_30px_60px_-28px_rgba(10,31,46,0.75)] transition-[top,height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:-inset-x-8"
                  style={{ top: slab.top, height: slab.height }}
                />
              )}
            </AnimatePresence>
            <AnimatePresence initial={false} mode="popLayout">
              {jobs.map((job) => {
                const lit = slab?.id === job.id;
                return (
                <motion.li
                  key={job.id}
                  layout="position"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-[#0a1f2e]/20 last:border-b"
                >
                  <Link
                    href={`/contact?job=${job.id}`}
                    aria-label={`Apply for ${job.title}, ${job.company}`}
                    onPointerEnter={(event: PointerEvent<HTMLElement>) => light(job.id, event.currentTarget.closest("li"))}
                    onFocus={(event: FocusEvent<HTMLElement>) =>
                      event.currentTarget.matches(":focus-visible") && light(job.id, event.currentTarget.closest("li"))
                    }
                    onBlur={() => setSlab(null)}
                    className={`relative z-[2] grid gap-x-10 gap-y-4 py-7 transition-[color,opacity,scale] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e4855] active:scale-[0.985] md:py-9 lg:grid-cols-[1.7fr_1fr_auto] lg:items-center ${
                      lit ? "text-white" : slab ? "opacity-55" : ""
                    }`}
                  >
                    <span className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${lit ? "translate-x-3" : ""}`}>
                      <span className="block font-display text-[clamp(1.75rem,3.3vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.035em]">
                        {job.title}
                      </span>
                      <span className={`mt-2 block transition-colors duration-300 md:text-lg ${lit ? "text-[#a7d9e8]" : ""}`}>
                        {job.company}, {job.department}
                      </span>
                    </span>
                    <span className="leading-relaxed md:text-lg">
                      <span className="block">{job.location}, {job.type}</span>
                      <span className="block font-bold">{job.salary}</span>
                    </span>
                    <span
                      className={`inline-flex h-12 items-center gap-2 justify-self-start rounded-full px-6 font-bold transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        lit ? "-translate-x-1 scale-105 bg-[#a7d9e8] text-[#04101a]" : "bg-[#0a1f2e] text-white"
                      }`}
                    >
                      Apply Now
                      {/* The arrow flies out and a fresh one follows it in. */}
                      <span aria-hidden className="relative h-5 w-5 overflow-hidden">
                        <ArrowUpRight className={`absolute inset-0 h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${lit ? "translate-x-full -translate-y-full" : ""}`} />
                        <ArrowUpRight className={`absolute inset-0 h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${lit ? "" : "-translate-x-full translate-y-full"}`} />
                      </span>
                    </span>
                  </Link>
                </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="mt-4 border-y border-[#0a1f2e]/20 py-20">
            <h3 className="font-display text-3xl font-bold tracking-[-0.03em] md:text-5xl">No open roles match your filters</h3>
            <p className="mt-4 max-w-xl leading-relaxed md:text-lg">
              Try adjusting your filters, or submit a general application to stay in touch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={clear} className="h-14 rounded-full bg-[#0a1f2e] px-8 font-bold text-white transition-colors hover:bg-[#1e4855]">
                Clear All Filters
              </button>
              <Link href="/contact?job=general" className="inline-flex h-14 items-center rounded-full bg-[#a7d9e8] px-8 font-bold transition-colors hover:bg-[#8fcbdc]">
                General application
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
