import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Target, Shield, Compass, Users, CheckCircle2, TrendingUp, Handshake, CheckSquare, HeartHandshake, Zap, Scale } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

export default function About() {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);
  
  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="dark relative min-h-[70vh] flex items-center bg-[#0a1f2e] text-foreground pt-32 pb-24 clip-diagonal overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroBgY }}
        >
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Startup Team" 
            className="w-full h-[120%] object-cover object-top opacity-30 grayscale mix-blend-screen"
            style={{ filter: "contrast(1.1) saturate(0.9)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f2e]/80 via-[#0a1f2e]/60 to-[#0a1f2e]" />
        </motion.div>
        
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Every startup begins with an idea...</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-4xl mx-auto"
          >
            <span className="font-light">But ends because of </span>
            <span className="font-bold text-accent italic">everything else.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed"
          >
            You don't have a team, no tech, no marketing, no funding. This is where most people quit. <strong className="text-white">Upfront exists to change that.</strong>
          </motion.p>
        </div>
      </section>

      {/* The UpFront Difference */}
      <section className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <span className="text-accent font-bold tracking-widest uppercase text-sm">Our Philosophy</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-8">
                Not a vendor. Not a consultant. A <span className="font-light italic text-muted-foreground">partner.</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We are a startup enablement company that becomes a genuine part of your journey. We build alongside you, scale alongside you, and grow alongside you.
                </p>
                <p>
                  We believe in the power of your vision so deeply that we don't charge money upfront for the build. Instead, we invest our time, skills, and resources in exchange for an agreed equity stake. 
                </p>
                <p>
                  If you need long-term operational support without diluting your equity further, we seamlessly transition into a monthly payment structure tailored to not burden your runway.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-secondary border border-border relative overflow-hidden group rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Partnership" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                  style={{ filter: "contrast(1.05) saturate(0.9)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/90 via-[#020817]/60 to-transparent" />
                
                <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
                  <div className="space-y-12 border-l-2 border-accent/40 pl-8 ml-4">
                    {[
                      { year: "Build", text: "End-to-end product architecture, UI/UX, and engineering." },
                      { year: "Grow", text: "Go-to-market strategies, user acquisition, and branding." },
                      { year: "Scale", text: "Financial modelling, operations, and talent recruitment." }
                    ].map((item, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.5 }}
                        className="relative"
                      >
                        <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-accent shadow-sm" />
                        <h4 className="text-2xl font-display font-bold text-white mb-2">{item.year}</h4>
                        <p className="text-white/70">{item.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-32 bg-secondary relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-16 border border-border relative overflow-hidden hover-glow group rounded-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-sm font-bold text-accent tracking-widest uppercase mb-6">Confidentiality & IP</h3>
              <h4 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-8">It's Your Startup.</h4>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We sign a mutual Non-Disclosure Agreement (NDA) before any detailed discussions. Your intellectual property remains yours. All work created by Upfront—code, designs, copy, strategies—belongs entirely to the startup entity upon formalization. We retain no licensing rights.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#020817] text-white p-12 md:p-16 border border-[#020817] relative overflow-hidden hover-glow group rounded-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 pattern-grid opacity-10" />
              <h3 className="text-sm font-bold text-accent tracking-widest uppercase mb-6 relative z-10">Formal Agreements</h3>
              <h4 className="text-3xl md:text-5xl font-display font-bold mb-8 relative z-10">No Black Boxes.</h4>
              <p className="text-lg text-white/60 leading-relaxed relative z-10">
                All equity arrangements are documented through a formal Founders Agreement or SAFE. We maintain an open-book communication policy. You'll receive regular progress updates, access to project tools, and complete transparency into our processes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Quality Guarantee */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Our Commitment</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary"
            >
              The Quality Guarantee.
            </motion.h3>
            <p className="mt-6 text-xl text-muted-foreground font-light px-8">
              Trusting a partner with your startup requires immense confidence. Here is how we ensure extraordinary delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[
              { icon: Scale, title: "Skin in the Game", desc: "Because we work for equity, our financial return depends entirely on the quality of our work. Poor delivery hurts us directly." },
              { icon: Target, title: "Milestone Delivery", desc: "We structure every project into short milestones. You review and approve before we move to the next phase." },
              { icon: CheckSquare, title: "Revision Commitment", desc: "We don't consider something 'done' until you are satisfied. Our agreements specify guaranteed revision cycles." },
              { icon: Users, title: "Dedicated Contact", desc: "You are assigned a dedicated relationship manager who handles quality, timelines, and cross-functional communication." },
              { icon: Zap, title: "Standard of Work", desc: "Our team isn't outsourced juniors. We are professionals with proven track records in engineering, design, and growth." },
              { icon: Shield, title: "Post-Launch Support", desc: "We provide post-launch monitoring, bug fixes, and optimization to ensure your product performs gracefully in the wild." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group"
              >
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-8 border border-border group-hover:border-accent transition-colors rounded-xl">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 text-foreground">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy with Premium Image */}
      <section className="py-32 bg-[#020817] text-white relative clip-diagonal-reverse overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Strategy Meeting" 
            className="w-full h-full object-cover opacity-20 mix-blend-screen grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/80 to-[#020817]" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-12">
              <Handshake className="w-10 h-10 text-accent" />
            </div>
            <blockquote className="text-3xl md:text-5xl lg:text-6xl font-serif italic font-light leading-tight mb-12">
              "We do not take on competing startups. We do not make decisions without founder approval. We operate with honesty."
            </blockquote>
            <div className="font-display font-bold text-2xl tracking-wide uppercase">The UpFront Priority</div>
            <div className="text-accent mt-2">Code of Conduct</div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-secondary text-center relative z-10">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8">Ready to bring it to life?</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">Let's set up an initial conversation. Tell us your idea. We rarely require a pitch deck—we just want to see the spark.</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <MagneticButton>
                <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-primary px-10 text-lg font-bold text-white overflow-hidden hover-glow rounded-full">
                  <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover:w-full" />
                  <span className="relative flex items-center gap-3">
                    Reach Out <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </MagneticButton>
              <Link href="/services" className="group inline-flex h-16 items-center justify-center border-2 border-primary bg-transparent px-10 text-lg font-bold text-primary hover:bg-primary hover:text-white transition-colors rounded-full">
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
