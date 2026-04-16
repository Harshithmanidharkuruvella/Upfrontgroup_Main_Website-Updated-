import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Cpu, HeartPulse, Landmark, Building, Microscope, Globe, Star } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const INDUSTRIES = [
  { name: "Technology", icon: Cpu, desc: "SaaS, AI/ML, E-commerce, and Deep Tech" },
  { name: "Healthcare", icon: HeartPulse, desc: "Biotech, Pharmaceuticals, and Healthcare Services" },
  { name: "Financial Services", icon: Landmark, desc: "FinTech, Private Equity, and Investment Banking" },
  { name: "Manufacturing", icon: Building, desc: "Advanced Manufacturing and Supply Chain" },
  { name: "Life Sciences", icon: Microscope, desc: "Research, Clinical Trials, and Medical Devices" },
  { name: "Global Enterprise", icon: Globe, desc: "Multinational Conglomerates and Holding Companies" }
];

const CASE_STUDIES = [
  {
    title: "Global FinTech Transformation",
    client: "FinServe Global",
    challenge: "Needed a visionary CTO to lead a complete digital transformation of legacy systems within 18 months ahead of a planned IPO.",
    solution: "Placed an executive from a top-tier tech firm who successfully modernized the architecture, reduced operational costs by 30%, and built a high-performing engineering culture.",
    metric: "30% Cost Reduction",
    time: "24 Days to Shortlist",
    retention: "100% Exec Retention"
  },
  {
    title: "Scaling a Healthcare Unicorn",
    client: "MediTech Innovators",
    challenge: "Required an experienced VP of Sales to scale revenue from $20M to $100M in a highly regulated and competitive market.",
    solution: "Secured a sales leader with a proven track record of taking two previous healthcare startups public, bringing a complete GTM playbook.",
    metric: "$80M Revenue Growth",
    time: "18 Days to Shortlist",
    retention: "4+ Years Tenure"
  },
  {
    title: "Manufacturing Turnaround",
    client: "Apex Industries",
    challenge: "Needed a Chief Operations Officer to revitalize a struggling global supply chain, improve margins, and navigate complex geopolitical tariffs.",
    solution: "Recruited a supply chain veteran from a top-3 competitor who optimized logistics networks and improved global delivery times by 45%.",
    metric: "45% Faster Delivery",
    time: "30 Days to Shortlist",
    retention: "Promoted to CEO"
  }
];

const TESTIMONIALS = [
  {
    quote: "UpFront is fundamentally different. They don't just send resumes; they send business partners. Every candidate they presented for our CFO search was capable of taking us public.",
    author: "Marcus Vance",
    role: "CEO",
    company: "Vance Capital",
    initials: "MV"
  },
  {
    quote: "The rigor of their assessment process gave our board immense confidence in the final hire. Their diligence is unmatched in the industry.",
    author: "Elise Montgomery",
    role: "Board Chair",
    company: "Nexus Health",
    initials: "EM"
  }
];

export default function Clients() {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);
  const handshakeY = useTransform(scrollY, [1500, 3000], [0, 100]);

  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-[#020817] text-white pt-32 pb-24 clip-diagonal overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroBgY }}
        >
          <img 
            src="/images/partnership-handshake.png" 
            alt="Handshake" 
            className="w-full h-[120%] object-cover object-top opacity-30 grayscale mix-blend-screen"
            style={{ filter: "contrast(1.1) saturate(0.9)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/80 via-[#020817]/60 to-[#020817]" />
        </motion.div>
        
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Partners in Success</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-5xl mx-auto"
          >
            <span className="font-light">Trusted by the world's </span>
            <span className="font-bold text-accent italic">visionaries.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed"
          >
            We partner with organizations that demand excellence, placing leaders who fundamentally alter their trajectory.
          </motion.p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-32 bg-white relative">
        <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Sectors We Serve</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-8"
            >
              Deep Industry Expertise.
            </motion.h3>
            <p className="text-xl text-muted-foreground leading-relaxed">Our partners bring specialized, practitioner-level knowledge across key global sectors, ensuring deep market credibility.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-secondary p-10 border border-border relative group hover-glow"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <div className="w-16 h-16 bg-white flex items-center justify-center mb-8 border border-border shadow-sm">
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
            src="/images/hero-bg-pattern.png" 
            alt="Pattern" 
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
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Proven Impact</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-white">Execution at scale.</h3>
            </motion.div>
            <Link href="/contact" className="inline-flex items-center font-bold text-accent hover:text-white transition-colors link-underline pb-1">
              Discuss your mandate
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
                className="bg-white/5 border border-white/10 p-10 md:p-16 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-[2px] h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
                
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-4">
                    <div className="text-sm font-bold text-accent tracking-widest uppercase mb-4">{study.client}</div>
                    <h4 className="text-3xl md:text-4xl font-display font-bold mb-8">{study.title}</h4>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <span className="text-white/60">Time to Slate</span>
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

      {/* Testimonials & Guarantee */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">The UpFront Guarantee</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8">Built on enduring partnerships.</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We measure our success not by the number of placements we make, but by the tenure and impact of the leaders we place. Our commitment extends far beyond the candidate's start date.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                When you partner with UpFront, you gain an extension of your brand in the market, operating with the same care, discretion, and strategic intent as your own executive team.
              </p>
              
              <div className="space-y-8">
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} className="bg-secondary p-8 border border-border">
                    <div className="flex text-accent mb-4">
                      {Array(5).fill(0).map((_,j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-foreground font-medium leading-relaxed mb-6">"{t.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-bold font-display text-sm">
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-display font-bold text-primary text-sm">{t.author}</div>
                        <div className="text-xs text-muted-foreground">{t.role}, {t.company}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] clip-diagonal overflow-hidden"
              >
                <motion.img 
                  style={{ y: handshakeY }}
                  src="/images/partnership-handshake.png" 
                  alt="Corporate Partnership" 
                  className="w-full h-[120%] object-cover grayscale opacity-90 mix-blend-multiply origin-top" 
                  style={{ filter: "contrast(1.05) saturate(0.9)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-24 bg-secondary border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-12">Organizations Built By UpFront</h3>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale">
            {["Vanguard", "Stripe", "Palantir", "Blackstone", "OpenAI", "Snowflake"].map((company, i) => (
              <div key={i} className="text-2xl md:text-4xl font-display font-bold text-foreground tracking-tighter">
                {company}
              </div>
            ))}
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
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-white px-10 text-lg font-bold text-primary overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all">
                <span className="relative flex items-center gap-3">
                  Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
