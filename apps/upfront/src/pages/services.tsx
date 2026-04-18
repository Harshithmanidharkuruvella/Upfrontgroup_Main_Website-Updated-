import { motion } from "framer-motion";
import { Link } from "wouter";
import { Briefcase, LineChart, Target, Globe, ArrowRight, CheckCircle2, ChevronRight, Zap, Shield, Award, Code, Megaphone, Palette, Users, Scale } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const SERVICES = [
  {
    id: "tech-product",
    icon: Code,
    title: "Technology & Product",
    subtitle: "End-to-End Build",
    description: "We don't just write code; we engineer scalable products. From conceptualizing the Minimum Viable Product (MVP) to architecting complex cloud infrastructure, our engineering teams build platforms ready for millions of users.",
    features: [
      "Web apps, mobile apps, and SaaS platforms",
      "MVP design, prototyping, and fast-tracked build",
      "Robust architecture planning and technical strategy",
      "UI/UX frontend design and back-end APIs",
      "Ongoing technical support, iteration, and scaling"
    ],
    theme: "dark",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "marketing-growth",
    icon: Megaphone,
    title: "Marketing & Growth",
    subtitle: "User Acquisition",
    description: "A great product dies without distribution. We craft and execute aggressive go-to-market strategies, leveraging modern digital marketing and growth hacking techniques to build your audience and capture market share.",
    features: [
      "Comprehensive go-to-market strategy and execution",
      "Brand positioning, identity, and core messaging",
      "Digital marketing (SEO, paid ads, social media)",
      "Community building and organic audience development",
      "Growth hacking and aggressive user acquisition funnels"
    ],
    theme: "light",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "design-branding",
    icon: Palette,
    title: "Design & Branding",
    subtitle: "Aesthetic Excellence",
    description: "First impressions are everything in a crowded market. Our design team creates premium brand identities and flawless user interfaces that command trust, communicate authority, and convert users instantly.",
    features: [
      "Complete brand identity (logos, color systems, typography)",
      "High-fidelity product design and UX workflows",
      "Consumer psychology and user research",
      "Pitch deck and investor presentation design",
      "Marketing collateral and visual asset creation"
    ],
    theme: "dark",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "business-strategy",
    icon: Briefcase,
    title: "Business Strategy",
    subtitle: "Operational Rigor",
    description: "We help you navigate the chaos of early-stage growth. From validating your business model to preparing for institutional funding, our strategists ensure your foundation is solid enough to support hyper-growth.",
    features: [
      "Business model design, testing, and validation",
      "Competitive analysis and market research",
      "Financial modelling, unit economics, and runway planning",
      "Operational setup (processes, tools, compliance)",
      "Fundraising strategy and investor relations support"
    ],
    theme: "light",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "team-talent",
    icon: Users,
    title: "Team & Talent",
    subtitle: "Scaling Human Capital",
    description: "As your partner, we give you immediate access to our core talent pool. As you grow, we help you transition into hiring your own full-time executive and operational leaders through our elite network.",
    features: [
      "Access to Upfront's core builders, designers, and marketers",
      "Fractional CTO, CMO, or COO support on demand",
      "Network introductions to potential co-founders",
      "Connections to domain experts and board advisors",
      "Full-scale recruitment once venture funding is secured"
    ],
    theme: "dark",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  }
];

export default function Services() {
  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-[#0a1f2e] text-white pt-32 pb-24 clip-diagonal">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-primary/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Capabilities</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-5xl mx-auto"
          >
            <span className="font-light">Everything you need. </span>
            <span className="font-bold text-accent italic">Under one roof.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed"
          >
            We provide comprehensive, end-to-end execution for early-stage startups, turning raw ideas into funded, growing companies.
          </motion.p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16">
        {SERVICES.map((service, index) => {
          const isDark = service.theme === "dark";
          return (
            <div key={service.id} className={`w-full ${isDark ? 'dark bg-[#0a1f2e] text-foreground' : 'bg-white text-foreground'} py-32 relative overflow-hidden`}>
              {isDark && <div className="absolute inset-0 pattern-grid opacity-10" />}
              {!isDark && <div className="absolute inset-0 pattern-dots opacity-[0.03]" />}
              
              <div className="container mx-auto px-6 relative z-10">
                <div className={`grid lg:grid-cols-12 gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                  
                  <div className={`lg:col-span-6 ${index % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <div className={`w-20 h-20 flex items-center justify-center mb-8 border rounded-2xl ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-secondary border-border text-primary'}`}>
                        <service.icon className={`w-10 h-10 ${isDark ? 'text-accent' : 'text-primary'}`} />
                      </div>
                      
                      <div className={`text-sm font-bold tracking-widest uppercase mb-4 ${isDark ? 'text-accent' : 'text-accent'}`}>
                        {service.subtitle}
                      </div>
                      
                      <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
                        {service.title}
                      </h2>
                      
                      <p className={`text-lg leading-relaxed mb-12 ${isDark ? 'text-white/70' : 'text-muted-foreground'}`}>
                        {service.description}
                      </p>

                      <ul className="space-y-4 mb-12">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 className={`w-6 h-6 mr-4 flex-shrink-0 mt-0.5 ${isDark ? 'text-accent' : 'text-primary'}`} />
                            <span className={`text-lg ${isDark ? 'text-white/80' : 'text-foreground/80'}`}>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <MagneticButton>
                        <Link href="/contact" className={`group inline-flex h-14 px-8 items-center justify-center font-bold transition-colors rounded-full ${isDark ? 'bg-accent text-white hover:bg-white hover:text-primary' : 'bg-primary text-white hover:bg-accent'}`}>
                          Discuss this capability <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                        </Link>
                      </MagneticButton>
                    </motion.div>
                  </div>
                  
                  <div className={`lg:col-span-6 ${index % 2 !== 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="relative md:aspect-[4/3] h-[500px] overflow-hidden group rounded-3xl"
                    >
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ filter: "contrast(1.05) saturate(0.9)" }}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#0a1f2e]/80 to-transparent' : 'from-white/40 to-transparent'}`} />
                    </motion.div>
                  </div>
                  
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Engagement Models */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-primary mb-6"
            >
              Engagement Models.
            </motion.h2>
            <p className="text-lg text-muted-foreground">We structure our partnerships dynamically to align with your runway, keeping your immediate success as the shared primary objective.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Equity Partner */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-[#020817] text-white p-12 border border-[#020817] relative overflow-hidden group hover-glow rounded-3xl z-10"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl mix-blend-screen" />
              <div className="absolute inset-0 pattern-grid opacity-10" />
              
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-accent text-white text-xs font-bold uppercase tracking-widest mb-6 rounded-full">Recommended for Early-Stage</div>
                <h3 className="text-4xl font-display font-bold mb-6">Equity Partnership</h3>
                <p className="text-white/70 mb-10 leading-relaxed text-lg">A zero-cash engagement where we invest our full development and growth capabilities in exchange for an agreed equity stake (SAFE or Founders Agreement).</p>
                
                <ul className="space-y-4 mb-12">
                  {[
                    "Zero upfront cash requirements",
                    "Complete alignment of incentives",
                    "Full lifecycle product development",
                    "Aggressive go-to-market execution",
                    "Founder-level dedication & network access"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <MagneticButton className="w-full">
                  <Link href="/contact" className="block w-full py-4 text-center bg-accent font-bold text-white hover:bg-white hover:text-primary transition-colors rounded-xl">
                    Discuss Equity Model
                  </Link>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Monthly Retainer */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-secondary p-12 border border-border flex flex-col justify-between group hover-glow rounded-3xl"
            >
              <div>
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 rounded-full">For Ongoing Needs</div>
                <h3 className="text-4xl font-display font-bold text-primary mb-6">Monthly Retainer</h3>
                <p className="text-muted-foreground mb-10 leading-relaxed text-lg">Designed to protect your cap table. We provide long-term continuous development, design, or marketing support structured as a sustainable operational expense.</p>
                
                <ul className="space-y-4 mb-12">
                  {[
                    "Predictable monthly expenditure",
                    "Preserves your valuable startup equity",
                    "Dedicated fractional team members",
                    "Flexible scaling of resources on demand",
                    "Continuous iteration and scale support"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <MagneticButton className="w-full">
                <Link href="/contact" className="block w-full py-4 text-center border-2 border-primary font-bold text-primary hover:bg-primary hover:text-white transition-colors rounded-xl">
                  Discuss Retainer Model
 मुलायम</Link>
              </MagneticButton>
            </motion.div>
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
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Stop struggling alone.</h2>
            <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-2xl mx-auto">Get a full-stack partner who cares about your success as much as you do.</p>
            <MagneticButton>
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-white px-10 text-lg font-bold text-primary overflow-hidden rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all">
                <span className="relative flex items-center gap-3">
                  Let's Build It <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
