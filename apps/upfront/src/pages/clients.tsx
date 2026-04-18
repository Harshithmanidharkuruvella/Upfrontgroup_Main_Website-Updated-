import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Cpu, HeartPulse, Landmark, Building, AppWindow, Globe, Star, Users, Rocket, Target } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const INDUSTRIES = [
  { name: "Tech & B2B SaaS", icon: Cpu, desc: "Scalable platforms, enterprise software, and cloud-native archtiecture." },
  { name: "Consumer & Social", icon: Users, desc: "Mobile-first consumer applications and community-driven platforms." },
  { name: "FinTech & Web3", icon: Landmark, desc: "Payment gateways, DeFi, and blockchain applications." },
  { name: "HealthTech", icon: HeartPulse, desc: "Digital health, telemedicine, and medical management systems." },
  { name: "D2C Brands", icon: AppWindow, desc: "Direct-to-consumer digital storefronts and aggressive performance marketing." },
  { name: "Marketplaces", icon: Globe, desc: "Two-sided networks, hyper-local delivery, and gig-economy platforms." }
];

const CASE_STUDIES = [
  {
    title: "From Setup to Series A in 14 Months",
    client: "HealthTech AI Platform",
    challenge: "A solo clinical founder with a vision for AI medical imaging, but zero technical co-founders or growth marketing experience.",
    solution: "Upfront stepped in as the equity tech partner. We architected the MVP, built the Go-to-Market strategy, and acquired the first 50 enterprise hospital pilots.",
    metric: "Series A Secured",
    time: "24 Days to MVP",
    retention: "100k+ Scans Processed"
  },
  {
    title: "Scaling a Fintech Marketplace",
    client: "NeoBanking Startup",
    challenge: "The founding team had initial funding but struggled with severe performance bottlenecks and a high customer acquisition cost (CAC).",
    solution: "We completely rebuilt the cloud infrastructure for scale, redesigned the UI for trust, and implemented new growth marketing funnels.",
    metric: "40% CAC Reduction",
    time: "8 Weeks to Relaunch",
    retention: "300% YoY Growth"
  },
  {
    title: "D2C Brand Explosion",
    client: "Sustainable Consumer Goods",
    challenge: "Needed a premium brand identity, a highly-aesthetic Shopify architecture, and an aggressive paid social roadmap to break out in a crowded market.",
    solution: "We ran the entire digital operation on a monthly retainer, handling design, development, and scaling their Meta/TikTok ad spend profitably.",
    metric: "4x ROAS on Paid Media",
    time: "30 Days to Launch",
    retention: "Top 5 Category Leader"
  }
];

const TESTIMONIALS = [
  {
    quote: "Upfront is fundamentally different. They didn't just build our app; they sat in on investor meetings with us. They are true co-founders when it counts.",
    author: "Rahul S.",
    role: "Solo Founder",
    company: "HealthTech AI",
    initials: "RS"
  },
  {
    quote: "Their skin-in-the-game model changes everything. Because they operate on equity, their code quality and growth strategies are built for the absolute long term.",
    author: "Amit Desai",
    role: "CEO",
    company: "NeoBanking App",
    initials: "AD"
  }
];

export default function Clients() {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);
  const handshakeY = useTransform(scrollY, [1500, 3000], [0, 100]);

  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="dark relative min-h-[70vh] flex items-center bg-[#0a1f2e] text-foreground pt-32 pb-24 overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroBgY }}
        >
          <img 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Startup Team" 
            className="w-full h-[120%] object-cover object-top opacity-30 grayscale mix-blend-screen"
            style={{ filter: "contrast(1.1) saturate(0.9)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f2e]/80 via-[#0a1f2e]/60 to-[#0a1f2e]" />
        </motion.div>
        
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Who We Work With</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-5xl mx-auto"
          >
            <span className="font-light">The founders </span>
            <span className="font-bold text-accent italic">we back.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed"
          >
            We are highly selective. We partner with committed visionaries who demand excellence and need a full-stack execution engine.
          </motion.p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-32 bg-white relative">
        <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Agnostic Excellence</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-8"
            >
              Startups across all domains.
            </motion.h3>
            <p className="text-xl text-muted-foreground leading-relaxed">Our execution frameworks apply across almost any high-growth consumer or business landscape.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-secondary p-10 border border-border relative group hover-glow rounded-2xl overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <div className="w-16 h-16 bg-white flex items-center justify-center mb-8 border border-border shadow-sm rounded-xl">
                  <industry.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 text-foreground">{industry.name}</h4>
                <p className="text-muted-foreground leading-relaxed">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-32 bg-[#020817] text-white relative clip-diagonal-reverse overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Growth Pattern" 
            className="w-full h-full object-cover opacity-10 mix-blend-screen"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Our Portfolio</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-white">Execution at scale.</h3>
            </motion.div>
            <Link href="/contact" className="inline-flex items-center font-bold text-accent hover:text-white transition-colors link-underline pb-1">
              Discuss your vision
            </Link>
          </div>

          <div className="space-y-16">
            {CASE_STUDIES.map((study, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-10 md:p-16 relative overflow-hidden group rounded-3xl"
              >
                <div className="absolute top-0 left-0 w-[2px] h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
                
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-4">
                    <div className="text-sm font-bold text-accent tracking-widest uppercase mb-4">{study.client}</div>
                    <h4 className="text-3xl md:text-4xl font-display font-bold mb-8">{study.title}</h4>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60">Execution Speed</span>
                        <span className="font-bold text-accent">{study.time}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60">Key Outcome</span>
                        <span className="font-bold text-accent">{study.metric}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/60">Long-term Result</span>
                        <span className="font-bold text-accent">{study.retention}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-8 lg:border-l border-white/10 lg:pl-12">
                    <div className="grid md:grid-cols-2 gap-12">
                      <div>
                        <h5 className="font-display font-bold text-xl mb-4 text-white">The Challenge</h5>
                        <p className="text-white/60 leading-relaxed">{study.challenge}</p>
                      </div>
                      <div>
                        <h5 className="font-display font-bold text-xl mb-4 text-white">Our Solution</h5>
                        <p className="text-white/60 leading-relaxed">{study.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Ideal Founder */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Partnership Criteria</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8">The Ideal UpFront Founder.</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Because we invest our own resources and take equity, we cannot work with everyone. We look for specific traits in the founders we back.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">First-time or Early-stage</h4>
                    <p className="text-muted-foreground">You have a validatable idea, deep domain expertise, but lack the technical/growth team.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Rocket className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Committed & Coachable</h4>
                    <p className="text-muted-foreground">You are completely obsessed with the problem space and willing to adapt the product to market feedback.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Handshake className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Ready for Partnership</h4>
                    <p className="text-muted-foreground">You are willing to formalize the partnership in writing and respect clear operational milestones.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                <h4 className="font-bold text-primary mb-2">Who we do NOT work with</h4>
                <p className="text-muted-foreground text-sm">Ideas requiring unethical, illegal, or harmful business models. Founders who are secretive to the point of hindering discovery, or those unwilling to formalize partnerships.</p>
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] clip-diagonal overflow-hidden rounded-3xl"
              >
                <motion.img 
                  style={{ y: handshakeY, filter: "contrast(1.05) saturate(0.9)" }}
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Founder Partnership" 
                  className="absolute inset-0 w-full h-[120%] object-cover grayscale opacity-90 mix-blend-overlay max-w-none origin-top" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-primary/20" />
                
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-white/90 italic font-serif text-2xl leading-relaxed">
                    "Finding a technical and growth partner who believes in your vision enough to build it for equity is like catching lightning in a bottle."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-32 bg-primary relative text-center">
        <div className="absolute inset-0 pattern-dots opacity-20 mix-blend-multiply" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Ready to scale?</h2>
            <MagneticButton>
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-white px-10 text-lg font-bold text-primary overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all rounded-full">
                <span className="relative flex items-center gap-3">
                  Check if you qualify <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
