import { motion } from "framer-motion";
import { Link } from "wouter";
import { Briefcase, LineChart, Target, Globe, ArrowRight, CheckCircle2, ChevronRight, Zap, Shield, Award } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const SERVICES = [
  {
    id: "executive-search",
    icon: Briefcase,
    title: "Executive Search",
    subtitle: "The Flagship Mandate",
    description: "We identify, engage, and secure transformative C-suite and VP-level leadership that aligns precisely with your strategic vision and corporate culture. We don't just fill seats; we engineer the leadership teams that dictate market dominance.",
    features: [
      "Comprehensive global market mapping and intelligence",
      "Rigorous behavioral and technical competency assessment",
      "Confidential, partner-led outreach to passive candidates",
      "Sophisticated offer structuring and negotiation",
      "100-day integration and onboarding support"
    ],
    theme: "dark",
    image: "/images/interview-scene.png"
  },
  {
    id: "talent-advisory",
    icon: LineChart,
    title: "Talent Advisory",
    subtitle: "Strategic Architecture",
    description: "Comprehensive consulting to optimize your organizational structure, compensation strategy, and overall talent acquisition processes. We help you build the infrastructure required to attract and retain elite performers at scale.",
    features: [
      "Organizational design and restructuring guidance",
      "Executive compensation benchmarking and equity modeling",
      "Employer brand consulting for competitive markets",
      "Leadership assessment and succession planning",
      "Diversity, Equity, and Inclusion strategy development"
    ],
    theme: "light",
    image: "/images/executive-leader.png"
  },
  {
    id: "workforce-planning",
    icon: Target,
    title: "Workforce Planning",
    subtitle: "Future-Ready Teams",
    description: "Data-driven approaches to forecast talent needs, identify critical skill gaps, and build resilient teams capable of executing your long-term business strategy in a rapidly evolving macro environment.",
    features: [
      "Predictive talent modeling and capacity planning",
      "Critical skills gap analysis and mitigation strategies",
      "Scalability frameworks for hyper-growth phases",
      "Internal mobility and leadership pipeline development",
      "Market disruption scenario planning"
    ],
    theme: "dark",
    image: "/images/team-meeting.png"
  },
  {
    id: "rpo",
    icon: Globe,
    title: "RPO Solutions",
    subtitle: "Embedded Scale",
    description: "End-to-end Recruitment Process Outsourcing for organizations facing rapid, sustained growth. We embed our senior experts directly within your team to scale your hiring capabilities without sacrificing the quality of your talent.",
    features: [
      "Dedicated, embedded elite talent acquisition teams",
      "Complete recruitment lifecycle management",
      "Technology stack optimization and implementation",
      "Metrics-driven performance and ROI reporting",
      "Agile scaling up or down based on hiring volume"
    ],
    theme: "light",
    image: "/images/careers-culture.png"
  }
];

export default function Services() {
  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-[#020817] text-white pt-32 pb-24 clip-diagonal">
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
            <span className="font-light">Architecting the </span>
            <span className="font-bold text-accent italic">modern enterprise.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive talent solutions designed for organizations operating at the absolute highest levels of their industry.
          </motion.p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16">
        {SERVICES.map((service, index) => {
          const isDark = service.theme === "dark";
          return (
            <div key={service.id} className={`w-full ${isDark ? 'bg-[#020817] text-white' : 'bg-white text-foreground'} py-32 relative overflow-hidden`}>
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
                      <div className={`w-20 h-20 flex items-center justify-center mb-8 border ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-secondary border-border text-primary'}`}>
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
                        <Link href="/contact" className={`group inline-flex h-14 px-8 items-center justify-center font-bold transition-colors ${isDark ? 'bg-accent text-white hover:bg-white hover:text-primary' : 'bg-primary text-white hover:bg-accent'}`}>
                          Start a Search <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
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
                      className="relative aspect-square md:aspect-[4/3] overflow-hidden group"
                    >
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ filter: "contrast(1.05) saturate(0.9)" }}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-[#020817]/80 to-transparent' : 'from-white/40 to-transparent'}`} />
                    </motion.div>
                  </div>
                  
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Methodology */}
      <section className="py-32 bg-secondary relative clip-diagonal-reverse">
        <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24 max-w-4xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Methodology</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-8"
            >
              The Science of Selection.
            </motion.h3>
            <p className="text-xl text-muted-foreground leading-relaxed">Our proprietary search process eliminates the variables of traditional recruitment, relying instead on rigorous data, deep networks, and behavioral science.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", icon: Target, title: "Discovery & Blueprinting", desc: "We conduct an immersive organizational audit to define not just the technical requirements, but the behavioral competencies needed to succeed within your specific culture." },
              { step: "02", icon: Globe, title: "Market Mapping", desc: "Our research team constructs an exhaustive map of the relevant talent landscape, identifying both active candidates and the passive elite who are not actively looking." },
              { step: "03", icon: Shield, title: "Rigorous Assessment", desc: "Candidates undergo multi-stage behavioral and technical evaluations, referencing our proprietary framework to ensure alignment with your strategic mandate." },
              { step: "04", icon: Award, title: "Execution & Integration", desc: "We manage the entire offer process, navigating complex compensation structures, and provide a 100-day integration plan to ensure immediate impact." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-10 border border-border relative hover-glow group"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <div className="text-5xl font-display font-black text-primary/5 absolute right-6 top-6">{item.step}</div>
                
                <div className="w-14 h-14 bg-secondary flex items-center justify-center mb-8 border border-border group-hover:border-accent transition-colors">
                  <item.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                
                <h4 className="text-2xl font-display font-bold mb-4 text-foreground relative z-10">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm relative z-10">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Model */}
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
              Partnership Models.
            </motion.h2>
            <p className="text-lg text-muted-foreground">We structure our engagements to align entirely with your objectives, prioritizing quality and long-term retention over quick, transactional placements.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Retained */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-[#020817] text-white p-12 border border-[#020817] relative overflow-hidden group hover-glow"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl mix-blend-screen" />
              <div className="absolute inset-0 pattern-grid opacity-10" />
              
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-accent text-white text-xs font-bold uppercase tracking-widest mb-6">Recommended for C-Suite</div>
                <h3 className="text-4xl font-display font-bold mb-6">Retained Search</h3>
                <p className="text-white/70 mb-10 leading-relaxed text-lg">A dedicated, exclusive partnership ensuring absolute priority and guaranteed execution for your most critical leadership mandates.</p>
                
                <ul className="space-y-4 mb-12">
                  {[
                    "Guaranteed dedicated resources until placement",
                    "Exclusive access to proprietary market mapping",
                    "Deep behavioral and psychometric assessments",
                    "Comprehensive 1-year replacement guarantee",
                    "Weekly detailed progress reporting"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <MagneticButton className="w-full">
                  <Link href="/contact" className="block w-full py-4 text-center bg-accent font-bold text-white hover:bg-white hover:text-primary transition-colors">
                    Discuss Retained Engagement
                  </Link>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Contingent / Container */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-secondary p-12 border border-border flex flex-col justify-between group hover-glow"
            >
              <div>
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">For Director & VP Level</div>
                <h3 className="text-4xl font-display font-bold text-primary mb-6">Container Search</h3>
                <p className="text-muted-foreground mb-10 leading-relaxed text-lg">A hybrid model balancing the dedicated focus of retained search with the performance-based structure of contingent models.</p>
                
                <ul className="space-y-4 mb-12">
                  {[
                    "Priority resource allocation",
                    "Targeted active market outreach",
                    "Standard behavioral interviewing",
                    "90-day replacement guarantee",
                    "Bi-weekly milestone updates"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <MagneticButton className="w-full">
                <Link href="/contact" className="block w-full py-4 text-center border-2 border-primary font-bold text-primary hover:bg-primary hover:text-white transition-colors">
                  Discuss Container Engagement
                </Link>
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
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Elevate your leadership.</h2>
            <MagneticButton>
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-white px-10 text-lg font-bold text-primary overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all">
                <span className="relative flex items-center gap-3">
                  Initiate a Mandate <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
