import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Target, Shield, Compass, Users, CheckCircle2, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-[#020817] text-white pt-32 pb-24 overflow-hidden clip-diagonal">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Our Story</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-4xl mx-auto"
          >
            <span className="font-light">We place the leaders who </span>
            <span className="font-bold text-accent italic">define the future.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Founded on the singular belief that human capital is the ultimate competitive advantage in a complex global economy.
          </motion.p>
        </div>
      </section>

      {/* Timeline / Founding Story */}
      <section className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <span className="text-accent font-bold tracking-widest uppercase text-sm">The UpFront Difference</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-8">
                Disrupting an industry built on <span className="font-light italic text-muted-foreground">transactions.</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  UpFront was established to challenge a recruitment industry that had become increasingly commoditized. We recognized that true executive search shouldn't rely on keyword matching or broad resume distribution—it demands a deep, consultative partnership.
                </p>
                <p>
                  Today, we serve as trusted advisors to Fortune 500 boards, high-growth startups, and leading private equity firms. Our methodology fuses rigorous data science with unparalleled human intuition, guaranteeing that every placement is engineered for enduring impact.
                </p>
                <p>
                  We operate with professional dynamism. We move with velocity, communicate with unvarnished transparency, and hold ourselves to the most exacting standards of integrity and excellence.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-secondary border border-border p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute inset-0 pattern-dots opacity-20" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="space-y-12 border-l-2 border-primary/20 pl-8 ml-4">
                    {[
                      { year: "2009", text: "Founded in New York with a mandate to elevate the executive search standard." },
                      { year: "2014", text: "Expanded operations to London, establishing our global financial services practice." },
                      { year: "2018", text: "Launched our proprietary behavioral assessment framework." },
                      { year: "2023", text: "Recognized as the premier search partner for Series B+ technology companies." }
                    ].map((item, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm" />
                        <h4 className="text-2xl font-display font-bold text-primary mb-2">{item.year}</h4>
                        <p className="text-muted-foreground">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-secondary relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-16 border border-border relative overflow-hidden hover-glow group"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-sm font-bold text-accent tracking-widest uppercase mb-6">Our Mission</h3>
              <h4 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-8">To engineer pivotal connections.</h4>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We exist to identify, engage, and secure the rare leadership talent that possesses both the technical acumen and the cultural alignment necessary to drive extraordinary business outcomes.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#020817] text-white p-12 md:p-16 border border-[#020817] relative overflow-hidden hover-glow group"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 pattern-grid opacity-10" />
              <h3 className="text-sm font-bold text-accent tracking-widest uppercase mb-6 relative z-10">Our Vision</h3>
              <h4 className="text-3xl md:text-5xl font-display font-bold mb-8 relative z-10">The undisputed standard.</h4>
              <p className="text-lg text-white/60 leading-relaxed relative z-10">
                To be universally recognized as the premier executive search firm—the first call made by visionary organizations when leadership matters most.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Core Principles</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold text-primary">The values that define us.</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[
              { icon: Target, title: "Precision", desc: "We reject volume in favor of absolute accuracy. Every candidate is meticulously vetted against your specific organizational demands." },
              { icon: Shield, title: "Integrity", desc: "We operate with unvarnished honesty. If a search is misaligned or a candidate isn't right, we deliver the hard truth immediately." },
              { icon: Compass, title: "Strategic Vision", desc: "We look beyond the immediate hire to understand how a placement fundamentally alters your long-term enterprise trajectory." },
              { icon: Users, title: "Human Connection", desc: "Beneath the data, we never lose sight of the fact that we are architecting people's careers and shaping companies' futures." },
              { icon: TrendingUp, title: "Velocity", desc: "We move with urgent purpose. Our established networks allow us to execute complex searches with unprecedented speed." },
              { icon: CheckCircle2, title: "Excellence", desc: "We accept nothing less than extraordinary in our execution, our candidates, and the outcomes we deliver." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-8 border border-border group-hover:border-accent transition-colors">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 text-foreground">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-32 bg-[#020817] text-white relative clip-diagonal-reverse">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-12">
              <Compass className="w-10 h-10 text-accent" />
            </div>
            <blockquote className="text-3xl md:text-5xl lg:text-6xl font-serif italic font-light leading-tight mb-12">
              "A company's ceiling is dictated entirely by the caliber of its leadership. We exist to shatter that ceiling."
            </blockquote>
            <div className="font-display font-bold text-2xl tracking-wide uppercase">Jonathan Hayes</div>
            <div className="text-accent mt-2">Managing Partner & Founder</div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-secondary text-center relative z-10">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8">Ready to define your future?</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">Whether you are looking to hire transformative talent or seeking to take the next step in your own career, we want to hear from you.</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-primary px-10 text-lg font-bold text-white overflow-hidden hover-glow">
                <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover:w-full" />
                <span className="relative flex items-center gap-3">
                  Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/careers" className="group inline-flex h-16 items-center justify-center border-2 border-primary bg-transparent px-10 text-lg font-bold text-primary hover:bg-primary hover:text-white transition-colors">
                View Opportunities
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
