import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  AppWindow,
  ArrowRight,
  Cpu,
  Globe,
  Handshake,
  HeartPulse,
  Landmark,
  Quote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import ColorBends from "@/components/ui/color-bends";

const TRUST_MARKERS = [
  {
    value: "Selective",
    label: "We only back founders where conviction, ethics, and execution quality all align.",
  },
  {
    value: "Operator-Led",
    label: "Product, design, growth, and strategy are handled as one commercial system.",
  },
  {
    value: "Long-Term",
    label: "Our model rewards durable outcomes, not quick handoffs or surface-level delivery.",
  },
];

const INDUSTRIES = [
  { name: "Tech & B2B SaaS", icon: Cpu, desc: "Enterprise platforms, vertical SaaS, and cloud-native products built for scale." },
  { name: "Consumer & Social", icon: Users, desc: "Mobile-first experiences, community products, and culture-aware consumer growth systems." },
  { name: "FinTech & Web3", icon: Landmark, desc: "Trust-first product design for payments, financial infrastructure, and emerging transaction layers." },
  { name: "HealthTech", icon: HeartPulse, desc: "Sensitive, high-trust digital health interfaces and operational systems with real-world clarity." },
  { name: "D2C & Commerce", icon: AppWindow, desc: "Premium storefronts, conversion systems, and full-funnel growth that protect brand equity." },
  { name: "Marketplaces", icon: Globe, desc: "Two-sided networks, local services, and marketplace mechanics that need disciplined execution." },
];

const CASE_STUDIES = [
  {
    client: "Clinical Imaging Platform",
    title: "From specialist insight to venture-scale HealthTech infrastructure.",
    challenge:
      "A solo clinical founder had deep domain credibility and a sharp product thesis, but no technical partner, no GTM engine, and no internal build team.",
    solution:
      "We stepped in as the operating partner, shaping the MVP, product narrative, investor materials, and early enterprise rollout in parallel.",
    metrics: ["24 days to MVP", "50 pilot institutions", "Series A secured"],
    image: "/images/executive-leader.png",
    accent: "from-[#b8dff1] to-[#6ca7bc]",
  },
  {
    client: "NeoBanking Marketplace",
    title: "A complete relaunch built around trust, speed, and better economics.",
    challenge:
      "The company had funding and early traction, but the product experience, infrastructure, and acquisition economics were all leaking value.",
    solution:
      "We rebuilt the experience from the inside out, tightening infrastructure, clarifying the interface, and engineering a stronger growth system.",
    metrics: ["40% CAC reduction", "8-week relaunch", "300% YoY growth"],
    image: "/images/office-hero.png",
    accent: "from-[#d2f1ff] to-[#7fb8cb]",
  },
  {
    client: "Sustainable Consumer Brand",
    title: "A D2C launch designed to feel premium before spend even scaled.",
    challenge:
      "The founders needed more than a storefront. They needed a brand world, a conversion architecture, and paid media that could scale without cheapening perception.",
    solution:
      "We handled the brand, site architecture, launch sequencing, and paid social system as one tightly controlled commercial experience.",
    metrics: ["4x ROAS", "30-day launch", "Top 5 category entrant"],
    image: "/images/team-meeting.png",
    accent: "from-[#c4ebf8] to-[#96d0e1]",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "UpFront didn't behave like a vendor for a single moment. They operated like internal leadership from the earliest strategic conversations onward.",
    author: "Rahul S.",
    role: "Founder, Clinical Imaging Platform",
  },
  {
    quote:
      "The difference was not only speed. It was judgment. Every product and growth decision felt commercially grounded, not performative.",
    author: "Amit Desai",
    role: "CEO, NeoBanking Marketplace",
  },
];

const FOUNDER_FIT = [
  {
    icon: Target,
    title: "You know the problem deeply",
    desc: "The strongest founders we back have domain clarity and commercial instinct, even if they do not yet have the full team around them.",
  },
  {
    icon: Rocket,
    title: "You want execution, not theatre",
    desc: "We fit best with teams that value sharp decisions, honest iteration, and real momentum over vanity milestones.",
  },
  {
    icon: Handshake,
    title: "You are ready for a real partnership",
    desc: "That means transparency, milestone discipline, and a willingness to build with people who care about the outcome as much as you do.",
  },
];

export default function Clients() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <section className="dark relative flex min-h-[100dvh] items-center overflow-hidden bg-[#071824] px-0 pt-28 pb-16 text-foreground md:pt-32">
        <div className="absolute inset-0 z-0">
          <ColorBends
            className="h-full w-full"
            colors={["#071824", "#103244", "#1e4855", "#78bfd0", "#d6f3ff"]}
            rotation={92}
            speed={0.22}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={0.8}
            noise={0.12}
            parallax={0.45}
            iterations={1}
            intensity={1.45}
            bandWidth={6}
            transparent
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,24,0.18)_0%,rgba(4,16,24,0.34)_55%,rgba(7,24,36,0.56)_100%)]" />
        </div>

        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-6xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mx-auto mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-5 py-2 backdrop-blur-sm"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium uppercase tracking-[0.22em] text-white/82">Clients & Founder Fit</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-8 max-w-5xl text-5xl font-display leading-[0.97] tracking-tighter md:text-7xl lg:text-[6.5rem]"
            >
              <span className="font-light text-white/90">We do our best work</span>
              <span className="mt-2 block font-bold text-white">with founders</span>
              <span className="block bg-gradient-to-r from-[#d9f4ff] via-[#b8e4f5] to-[#84c7dc] bg-clip-text font-bold italic text-transparent">
                who are serious.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white/68 md:text-2xl"
            >
              This page is less about who we can work with, and more about where our partnership model creates exceptional outcomes.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="mx-auto mt-16 grid max-w-6xl gap-5 md:grid-cols-3"
          >
            {TRUST_MARKERS.map((marker) => (
              <div
                key={marker.value}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 text-left shadow-[0_30px_90px_-55px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              >
                <p className="mb-4 text-3xl font-display font-bold text-white">{marker.value}</p>
                <p className="text-sm leading-relaxed text-white/62">{marker.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(30,72,85,0.06),_transparent_35%)]" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mb-18 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-accent">Where We Operate</p>
              <h2 className="text-4xl font-display font-bold leading-tight text-primary md:text-6xl">
                Cross-industry, but never generic.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Our frameworks travel well across categories, but the work never feels copy-pasted. Each company gets a tailored operating system, not a recycled playbook.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {INDUSTRIES.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.55 }}
                viewport={{ once: true, margin: "-100px" }}
                className="group rounded-[1.8rem] border border-border/70 bg-gradient-to-br from-white via-secondary/35 to-white p-8 shadow-[0_20px_70px_-45px_rgba(7,24,36,0.38)] transition-all duration-500 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_25px_90px_-45px_rgba(7,24,36,0.45)]"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/12">
                  <industry.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-2xl font-display font-bold text-primary">{industry.name}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#05131d] py-28 text-white">
        <div className="absolute inset-0 pattern-grid opacity-[0.08]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#78bfd0]/10 blur-[120px]" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mb-18 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-accent">Selected Mandates</p>
              <h2 className="text-4xl font-display font-bold leading-tight md:text-6xl">
                A closer look at how execution compounds.
              </h2>
            </div>
            <Link href="/contact" className="inline-flex items-center text-sm font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:text-white">
              Discuss your vision
              <ArrowRight className="ml-3 h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-10">
            {CASE_STUDIES.map((study, index) => (
              <motion.div
                key={study.client}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                viewport={{ once: true, margin: "-120px" }}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_35px_120px_-65px_rgba(0,0,0,0.95)] backdrop-blur-xl"
              >
                <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative min-h-[22rem] overflow-hidden">
                    <img src={study.image} alt={study.client} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05131d]/85 via-[#05131d]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">{study.client}</p>
                      <h3 className="max-w-xl text-3xl font-display font-bold leading-tight md:text-4xl">
                        {study.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-8 md:p-10 lg:p-12">
                    <div className="mb-10 grid gap-4 sm:grid-cols-3">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric}
                          className={`rounded-2xl border border-white/8 bg-gradient-to-br ${study.accent} p-[1px]`}
                        >
                          <div className="flex h-full min-h-24 items-end rounded-[calc(1rem-1px)] bg-[#081823] p-5">
                            <p className="text-sm font-semibold leading-snug text-white/90">{metric}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                      <div>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">Challenge</p>
                        <p className="text-base leading-relaxed text-white/64">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">UpFront Role</p>
                        <p className="text-base leading-relaxed text-white/64">{study.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-28">
        <div className="container mx-auto px-6">
          <div className="mb-18 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-accent">The Right Fit</p>
              <h2 className="text-4xl font-display font-bold leading-tight text-primary md:text-6xl">
                The founders we back tend to share a few things.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              We are at our best when the founder brings conviction, urgency, and a willingness to build with real operational discipline.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="grid gap-6">
              {FOUNDER_FIT.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="rounded-[1.6rem] border border-border/70 bg-gradient-to-br from-white via-secondary/30 to-white p-7 shadow-[0_18px_60px_-42px_rgba(7,24,36,0.25)]"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/10">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-2xl font-display font-bold text-primary">{item.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-[#071824] shadow-[0_35px_100px_-60px_rgba(7,24,36,0.55)]"
            >
              <img src="/images/team.png" alt="Founder collaboration" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071824]/92 via-[#071824]/42 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/84">Why It Works</span>
                </div>
                <p className="max-w-xl font-serif text-2xl italic leading-relaxed text-white/90 md:text-3xl">
                  “The right partnership creates leverage far earlier than most founders think possible.”
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eef5f8] py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(30,72,85,0.08),_transparent_35%)]" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-accent">What Founders Say</p>
            <h2 className="text-4xl font-display font-bold leading-tight text-primary md:text-6xl">
              Confidence comes from how the work feels.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                viewport={{ once: true }}
                className="rounded-[1.8rem] border border-primary/10 bg-white p-8 shadow-[0_20px_70px_-40px_rgba(7,24,36,0.22)] md:p-10"
              >
                <Quote className="mb-6 h-9 w-9 text-accent" />
                <p className="mb-8 text-xl font-light leading-relaxed text-foreground md:text-2xl">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-display text-xl font-bold text-primary">{testimonial.author}</p>
                  <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-28 text-center">
        <div className="absolute inset-0 pattern-dots opacity-20 mix-blend-multiply" />
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <h2 className="mb-6 text-4xl font-display font-bold text-white md:text-6xl">Think you fit the profile?</h2>
            <p className="mb-10 text-lg font-light leading-relaxed text-white/72 md:text-xl">
              We can usually tell very quickly whether the chemistry, ambition, and operating model are right for a serious partnership.
            </p>
            <MagneticButton>
              <Link
                href="/contact"
                className="group relative inline-flex h-16 items-center justify-center rounded-full bg-white px-10 text-lg font-bold text-primary shadow-2xl transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.32)]"
              >
                <span className="relative flex items-center gap-3">
                  Check if you qualify
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
