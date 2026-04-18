import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code, Megaphone, Palette, Briefcase, Zap, Shield, HeartPulse, LineChart, Handshake, Users, Target } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Silk } from "@/components/ui/silk";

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
  { step: "01", icon: Zap, title: "Initial Conversation", desc: "Tell us about your idea. No pitch deck required. Let's see if there's a spark." },
  { step: "02", icon: Target, title: "Discovery Session", desc: "We dig deeper into the market, the core problem, and your overarching vision." },
  { step: "03", icon: Handshake, title: "Proposal & Agreement", desc: "We present a transparent equity proposal, define the scope, and sign mutual agreements." },
  { step: "04", icon: LineChart, title: "Build & Grow", desc: "We get to work. We build, launch, and scale your startup together." }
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

      {/* 4. WHY UPFRONT */}
      <section className="py-32 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full pattern-dots opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            <div className="lg:col-span-6 flex gap-8">
              <div className="hidden md:flex flex-col items-center">
                <div className="w-[1px] h-32 bg-border mb-6" />
                <h2 className="writing-vertical-rl text-sm font-bold text-accent tracking-[0.3em] uppercase rotate-180">Our Model</h2>
                <div className="w-[1px] h-32 bg-border mt-6" />
              </div>
              
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl font-display font-bold text-foreground mb-16"
                >
                  <span className="font-light">Why partner</span><br/>with UpFront?
                </motion.h2>

                <div className="space-y-12">
                  {[
                    "Zero Cash Upfront: We don't charge you money. We grow with your equity.",
                    "End-To-End: From tech build & UI/UX to Go-to-Market strategies, everything happens under one roof.",
                    "Skin In The Game: Our financial return depends entirely on our quality. When you win, we win.",
                    "Transparent Execution: No handshakes. Formal SAFEs, NDAs, and clear milestone-based sprints.",
                    "Guaranteed Revisions: We don't consider work 'done' until the founder is fully satisfied."
                  ].map((text, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="flex gap-6 group"
                    >
                      <span className="text-2xl font-display font-bold text-muted-foreground group-hover:text-accent transition-colors">0{i+1}</span>
                      <p className="text-lg font-medium text-foreground leading-relaxed pt-1">{text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] clip-diagonal-reverse overflow-hidden rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80 z-0"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80')] bg-cover bg-center mix-blend-overlay opacity-50 transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-white text-2xl font-serif italic mb-4 leading-relaxed">
                    "Every startup begins with an idea — but ends because of everything else. You don't have a team, no tech, no marketing. We exist to change that."
                  </p>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 5. SERVICES (HORIZONTAL SCROLL DESKTOP) */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">What We Do.</h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">We provide everything a founding team needs to go from an idea to a growing, funded company.</p>
            </motion.div>
            <Link href="/services" className="inline-flex items-center font-bold text-accent hover:text-primary transition-colors link-underline pb-1">
              View All Capabilities
            </Link>
          </div>

          <div className="flex overflow-x-auto pb-12 -mx-6 px-6 snap-x snap-mandatory gap-6 hide-scrollbar">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="snap-start flex-none w-[85vw] md:w-[380px] glass-card backdrop-blur-xl bg-white/40 border border-white/60 p-10 relative overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(245,105,61,0.2)] transition-all duration-300 rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-50 pointer-events-none rounded-2xl" />
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent/50 via-accent to-accent/50 group-hover:from-accent group-hover:to-accent transition-all duration-300" />
                
                <div className="absolute -right-4 -top-4 text-[120px] font-display font-black text-primary/[0.03] leading-none pointer-events-none group-hover:text-accent/[0.08] transition-colors">
                  {service.num}
                </div>

                <div className="relative z-10">
                  <service.icon className="w-10 h-10 text-primary mb-8 group-hover:text-accent transition-colors" />
                  <h3 className="text-2xl font-display font-bold text-foreground mb-6">{service.title}</h3>
                
                  <div className="overflow-hidden">
                    <p className="text-muted-foreground leading-relaxed text-sm h-24">
                      {service.desc}
                    </p>
                  </div>
                  
                  <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="py-32 bg-gradient-to-br from-[#020817] via-[#0a1628] to-[#020817] text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] float-animation" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px] float-animation" style={{ animationDelay: '3s' }} />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              The <span className="text-accent italic font-light">UpFront</span> Method.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white/60 text-xl max-w-2xl mx-auto"
            >
              How we take your idea from concept to a funded, growing reality.
            </motion.p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 -translate-y-1/2" />
            
            <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
              {PROCESS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="glass-card backdrop-blur-xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 hover:border-accent/50 transition-all duration-500 relative group rounded-2xl card-hover"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-white font-display font-black text-lg shadow-lg pulse-glow">
                    {step.step}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center text-accent mb-8 group-hover:from-accent group-hover:to-accent/80 group-hover:text-white transition-all duration-500 shadow-lg">
                      <step.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-accent transition-colors">{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed group-hover:text-white/80 transition-colors">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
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
