import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code, Megaphone, Palette, Briefcase, Zap, LineChart, Handshake, Users, Target } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Silk } from "@/components/ui/silk";
import { HeroScrollDemo } from "@/components/ui/hero-scroll-demo";
import { LaptopCarousel } from "@/components/ui/laptop-carousel";

const TICKER_ITEMS = [
  "B2B SaaS", "D2C Brands", "HealthTech", "FinTech", 
  "EdTech", "Web3 Solutions", "Consumer Social", "AI & ML", 
  "E-commerce", "Marketplaces"
];

const STATS = [
  { value: 100, suffix: "%", label: "Skin in the Game", desc: "We operate on an equity partnership model. We win when you win." },
  { value: 5, suffix: "", label: "Core Pillars", desc: "Tech, Marketing, Design, Strategy, and Talent all under one roof." },
  { value: 0, suffix: " ₹", label: "Upfront Cash Required", desc: "We invest our resources for equity, protecting your precious runway." },
  { value: 24, suffix: "/7", label: "Dedicated Partnership", desc: "You get a dedicated relationship manager and an open-book policy." }
];

const SERVICES = [
  {
    num: "01",
    title: "Technology & Product",
    desc: "End-to-end product development. From MVP design and architecture to full-stack engineering, APIs, and ongoing iteration.",
    icon: Code
  },
  {
    num: "02",
    title: "Marketing & Growth",
    desc: "Go-to-market strategy, digital marketing, content strategy, and aggressive user acquisition to scale.",
    icon: Megaphone
  },
  {
    num: "03",
    title: "Design & Branding",
    desc: "Premium brand identity, UX/UI product design, pitch deck crafting, and highly aesthetic marketing collateral.",
    icon: Palette
  },
  {
    num: "04",
    title: "Business Strategy",
    desc: "Business model validation, financial modelling, operations setup, and fundraising strategy for the long term.",
    icon: Briefcase
  },
  {
    num: "05",
    title: "Team & Talent",
    desc: "Access to our core team of builders, fractional CXO support, and elite network introductions.",
    icon: Users
  }
];

const PROCESS = [
  {
    step: "01",
    icon: Zap,
    title: "Clarity Before Commitment",
    desc: "We begin with the founder, the market, and the tension worth solving before anyone starts talking about scale.",
    note: "No inflated promises. No performative pitch theatre."
  },
  {
    step: "02",
    icon: Target,
    title: "Pressure-Test The Opportunity",
    desc: "We challenge the idea from every angle until the signal is strong enough to build around with confidence.",
    note: "The goal is conviction, not comfort."
  },
  {
    step: "03",
    icon: Handshake,
    title: "Build The Core Engine",
    desc: "Once alignment is real, we shape the brand, design the product, and build the operating core together.",
    note: "Execution across product, design, growth, and strategy."
  },
  {
    step: "04",
    icon: LineChart,
    title: "Scale With Precision",
    desc: "After launch, we refine what works, remove what doesn't, and grow the company with deliberate discipline.",
    note: "Momentum is earned through iteration."
  }
];

const FAQS = [
  { q: "How does the equity model actually work?", a: "We invest our time, skills, and resources into your startup in exchange for an agreed equity stake. Or, for long-term operational needs without burning equity, we offer a sustainable monthly payment structure. We transparently negotiate based on your stage and scope." },
  { q: "Do you charge money upfront?", a: "To build a true partnership, we strongly prefer equity engagements—meaning we don't charge money upfront for the build. If your preference is to preserve equity for later stage operational needs, we also accommodate long-term monthly retainers." },
  { q: "What happens to the Intellectual Property (IP)?", a: "Everything we create—code, designs, copy, strategies—belongs 100% to your startup entity upon formalization of our agreement. We retain no licensing rights over deliverables." },
  { q: "Do you work with anyone?", a: "No. We are highly selective because our resources are limited. We partner specifically with committed, coachable founders (solo or team) who have a validatable idea. We do not work with unethical or harmful business models." }
];

function useCountUp(end: number, duration: number = 1500, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
}

const StatCounter = ({ end, suffix }: { end: number, suffix: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useCountUp(end, 2000, isInView);
  
  return (
    <motion.span ref={ref} animate={{ opacity: isInView ? 1 : 0 }} initial={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      {count}{suffix}
    </motion.span>
  );
};

export default function Home() {
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 1000], [0, 150]);
  const skyscraperY = useTransform(scrollY, [1500, 3000], [0, 150]);

  return (
    <div className="w-full overflow-hidden bg-background">
      
      {/* 1. HERO SECTION */}
      <section className="dark relative min-h-[100dvh] flex items-center bg-[#0a1f2e] text-foreground pt-24 pb-12 overflow-hidden">
        {/* Silk Background Component - Main Layer */}
        <div className="absolute inset-0 w-full h-full">
          <Silk
            speed={45}
            scale={1.5}
            color="#1e4855"
            noiseIntensity={0}
            rotation={1.6}
            className="opacity-90"
          />
        </div>
        
        {/* Additional Silk layer with different settings for depth */}
        <div className="absolute inset-0 w-full h-full">
          <Silk
            speed={38}
            scale={1}
            color="#0d3544"
            noiseIntensity={0}
            rotation={1.2}
            className="opacity-70"
          />
        </div>
        
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

        <div className="container mx-auto px-6 relative z-10 flex items-center justify-center min-h-[100dvh]">
          
          <motion.div className="text-center max-w-5xl" style={{ y: heroTextY }}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl lg:text-[8rem] font-display leading-[0.95] tracking-tighter mb-8"
            >
              <span className="font-light block mb-2 text-white/90">Your Startup</span>
              <span className="font-bold block mb-2 text-white">Partner &</span>
              <span className="font-bold bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent italic">Growth Engine.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/70 font-light max-w-3xl mx-auto leading-relaxed mb-12"
            >
              We don't just support startups. We become a part of them. We build alongside you, scale alongside you, and grow alongside you.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <MagneticButton>
                <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-gradient-to-r from-accent to-accent/90 px-12 text-lg font-bold text-accent-foreground overflow-hidden hover-glow rounded-full shadow-lg shadow-accent/30">
                  <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full" />
                  <span className="relative flex items-center gap-3 group-hover:text-primary transition-colors">
                    Start Building <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </MagneticButton>
              <Link href="/services" className="group inline-flex h-16 items-center justify-center border-2 border-white/30 bg-white/5 backdrop-blur-sm px-12 text-lg font-bold text-white hover:bg-white/10 hover:border-white/50 transition-all rounded-full">
                Explore Services
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 2. CLIENTS & INDUSTRIES TICKER */}
      <section className="bg-[#01040a] py-8 border-b border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap opacity-50 relative">
          <div className="animate-marquee inline-block">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="text-2xl font-display font-bold text-white mx-8 uppercase tracking-wider">
                {item} <span className="text-accent mx-8">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="py-32 bg-gradient-to-br from-white via-gray-50 to-white relative z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full pattern-dots opacity-5" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
            {STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`relative px-8 group ${i !== STATS.length - 1 ? 'lg:border-r border-border' : ''}`}
              >
                <div className="absolute top-0 left-8 w-12 h-[3px] bg-gradient-to-r from-accent to-accent/50 group-hover:w-20 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-accent/10 transition-all duration-500 rounded-lg" />
                
                <div className="pt-8 relative z-10">
                  <h3 className="text-7xl md:text-[6rem] font-display font-black bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent leading-none mb-6 tracking-tighter group-hover:from-accent group-hover:to-accent/70 transition-all duration-500">
                    <StatCounter end={stat.value} suffix={stat.suffix} />
                  </h3>
                  <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">{stat.label}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[200px]">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY UPFRONT (SCROLL ANIMATION) */}
      <HeroScrollDemo />


      {/* 5. SERVICES */}
      <section className="py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pattern-dots opacity-[0.03]" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">What We Do.</h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">We provide everything a founding team needs to go from an idea to a growing, funded company.</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: 5 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            style={{ perspective: "1200px" }}
          >
            <LaptopCarousel services={SERVICES} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link href="/services" className="group inline-flex items-center gap-3 text-lg font-bold text-accent hover:text-primary transition-colors">
              View All Capabilities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="py-32 md:py-40 bg-gradient-to-b from-[#020817] via-[#06101e] to-[#020817] text-white relative overflow-hidden">
        {/* Ambient background effects */}
        <div className="absolute inset-0 pattern-grid opacity-[0.04]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/[0.07] rounded-full blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[150px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-28 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.34em] text-accent/70">The UpFront Method</p>
              <h2 className="text-4xl font-display font-bold leading-[0.95] md:text-7xl mb-8">
                From founder conviction to a company built with signal.
              </h2>
              <p className="max-w-2xl mx-auto text-lg leading-relaxed text-white/50 md:text-xl">
                This is not an agency handoff. It is a deliberate partnership model designed to sharpen decisions, create clarity, and build the right engine before chasing growth.
              </p>
            </motion.div>
          </div>

          {/* Timeline Steps */}
          <div className="max-w-6xl mx-auto relative">
            {/* Vertical timeline line */}
            <div className="absolute left-6 md:left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent hidden md:block" />

            {PROCESS.map((step, i) => {
              const Icon = step.icon;
              const isLast = i === PROCESS.length - 1;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: "-80px" }}
                  className={`relative grid grid-cols-1 md:grid-cols-[80px_1fr] gap-6 md:gap-12 ${!isLast ? 'mb-12 md:mb-20' : ''}`}
                >
                  {/* Timeline node */}
                  <div className="hidden md:flex flex-col items-center relative z-10">
                    <div className="relative group/node">
                      {/* Outer glow ring */}
                      <div className="absolute -inset-2 rounded-full bg-accent/10 opacity-0 group-hover/node:opacity-100 blur-md transition-all duration-700" />
                      {/* Node circle */}
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0a1628] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                        <Icon className="h-5 w-5 text-accent/70" strokeWidth={1.5} />
                      </div>
                    </div>
                    {/* Vertical connector segment */}
                    {!isLast && (
                      <div className="w-px flex-1 mt-4 bg-gradient-to-b from-accent/20 to-transparent" />
                    )}
                  </div>

                  {/* Content card */}
                  <div className="group relative">
                    {/* Massive background step number */}
                    <div className="absolute -top-6 -right-2 md:-top-8 md:right-4 select-none pointer-events-none">
                      <span className="font-display text-[8rem] md:text-[12rem] font-black leading-none text-white/[0.02] group-hover:text-accent/[0.04] transition-colors duration-700">
                        {step.step}
                      </span>
                    </div>

                    {/* Card container */}
                    <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm overflow-hidden transition-all duration-500 group-hover:border-white/[0.12] group-hover:bg-white/[0.035] group-hover:shadow-[0_30px_100px_-30px_rgba(0,0,0,0.5)]">
                      {/* Top accent line */}
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                      <div className="p-8 md:p-12 relative z-10">
                        {/* Mobile icon + step row */}
                        <div className="flex md:hidden items-center gap-4 mb-6">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                            <Icon className="h-5 w-5 text-accent/70" strokeWidth={1.5} />
                          </div>
                          <span className="font-display text-sm font-bold text-accent/40 uppercase tracking-[0.2em]">Step {step.step}</span>
                        </div>

                        {/* Main content area */}
                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">
                          {/* Left: Title + Description */}
                          <div>
                            <div className="hidden md:flex items-center gap-3 mb-5">
                              <span className="font-display text-xs font-bold text-accent/40 uppercase tracking-[0.25em]">Step {step.step}</span>
                              <div className="h-px w-10 bg-gradient-to-r from-accent/30 to-transparent" />
                            </div>

                            <h3 className="text-2xl md:text-4xl font-display font-bold text-white leading-[1.1] mb-5 group-hover:text-white transition-colors">
                              {step.title}
                            </h3>
                            
                            <p className="text-base md:text-lg leading-relaxed text-white/50 max-w-xl group-hover:text-white/60 transition-colors duration-500">
                              {step.desc}
                            </p>
                          </div>

                          {/* Right: Design Principle callout */}
                          <div className="lg:w-72 flex-shrink-0">
                            <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 group-hover:border-accent/[0.15] group-hover:bg-accent/[0.02] transition-all duration-500">
                              {/* Left accent bar */}
                              <div className="absolute left-0 top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />
                              
                              <div className="pl-4">
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent/50 mb-3 group-hover:text-accent/70 transition-colors">
                                  Design Principle
                                </p>
                                <p className="text-sm leading-relaxed text-white/40 group-hover:text-white/60 transition-colors duration-500 italic">
                                  "{step.note}"
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Why It Works - Bottom statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="mx-auto mt-28 max-w-4xl text-center"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-accent/30" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/60">
                Why It Works
              </p>
              <div className="h-px w-8 bg-accent/30" />
            </div>
            <p className="text-xl md:text-2xl leading-relaxed text-white/50 font-light">
              The strongest outcomes come from fewer handoffs, sharper judgment, and a partner that helps make the hard decisions early — not after time and money have already been spent.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-28" id="cta">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(30,72,85,0.08),_transparent_55%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-primary/10 bg-gradient-to-br from-[#091826] via-[#0f2434] to-[#132f42] px-8 py-12 text-white shadow-[0_40px_100px_-50px_rgba(10,31,46,0.65)] md:px-12 md:py-16">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent/70">Next Step</p>
                <h2 className="max-w-3xl text-4xl font-display font-bold leading-tight md:text-5xl">
                  If the idea is real, the first conversation should feel clear.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/68">
                  Tell us what you are building, where you are stuck, and what kind of partner you actually need. We will tell you quickly if there is a fit.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:items-end">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="group inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-sm font-bold uppercase tracking-[0.18em] text-primary transition-all hover:bg-accent hover:text-primary-foreground"
                  >
                    Start The Conversation
                    <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </MagneticButton>
                <Link
                  href="/services"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 text-sm font-semibold uppercase tracking-[0.18em] text-white/80 transition-all hover:border-white/35 hover:bg-white/10 hover:text-white"
                >
                  Review Our Capabilities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="py-32 bg-white relative border-t border-border">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-primary mb-6"
            >
              Frequently Asked Questions.
            </motion.h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem value={`item-${i}`} className="border-b border-border py-2">
                  <AccordionTrigger className="text-left text-lg md:text-xl font-display font-bold hover:no-underline hover:text-accent transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-4 pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

    </div>
  );
}
