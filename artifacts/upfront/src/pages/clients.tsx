import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Building, Microscope, Globe, Cpu, HeartPulse, Landmark } from "lucide-react";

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
    challenge: "Needed a visionary CTO to lead a complete digital transformation of legacy systems within 18 months.",
    solution: "Placed an executive from a top-tier tech firm who successfully modernized the architecture and reduced operational costs by 30%.",
    metric: "30% Cost Reduction"
  },
  {
    title: "Scaling a Healthcare Unicorn",
    client: "MediTech Innovators",
    challenge: "Required an experienced VP of Sales to scale revenue from $20M to $100M leading up to an IPO.",
    solution: "Secured a sales leader with a proven track record of taking two previous healthcare startups public.",
    metric: "$80M Revenue Growth"
  },
  {
    title: "Manufacturing Turnaround",
    client: "Apex Industries",
    challenge: "Needed a Chief Operations Officer to revitalize a struggling supply chain and improve margins.",
    solution: "Recruited a supply chain veteran who optimized logistics and improved delivery times by 45%.",
    metric: "45% Faster Delivery"
  }
];

export default function Clients() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="pt-40 pb-20 bg-foreground text-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Partners in Success
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-background/80 font-light leading-relaxed"
          >
            We are trusted by the world's most ambitious organizations to find the leaders who will define their future.
          </motion.p>
        </div>
      </div>

      {/* Industries */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Sectors We Serve</h2>
            <h3 className="text-4xl font-display font-bold text-foreground">Deep Industry Expertise</h3>
            <p className="text-muted-foreground mt-4 text-lg">Our partners bring specialized knowledge across key sectors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all hover:-translate-y-1 group"
              >
                <industry.icon className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-display font-bold mb-3 text-foreground">{industry.name}</h4>
                <p className="text-muted-foreground">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Proven Impact</h2>
              <h3 className="text-4xl font-display font-bold text-foreground">Case Studies</h3>
            </div>
            <Link href="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary/80">
              Discuss your needs <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="p-8 flex-grow">
                  <div className="text-xs font-bold text-accent tracking-wider uppercase mb-2">{study.client}</div>
                  <h4 className="text-2xl font-display font-bold mb-6 text-foreground">{study.title}</h4>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <strong className="block text-sm text-foreground mb-1">The Challenge:</strong>
                      <p className="text-muted-foreground text-sm leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <strong className="block text-sm text-foreground mb-1">The Solution:</strong>
                      <p className="text-muted-foreground text-sm leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-primary/5 p-6 border-t border-border/50 flex items-center justify-between">
                  <span className="font-bold text-primary">{study.metric}</span>
                  <ChevronRight className="h-5 w-5 text-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Image section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">The UpFront Guarantee</h2>
              <h3 className="text-4xl font-display font-bold text-foreground mb-6">Built on enduring partnerships.</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We measure our success not by the number of placements we make, but by the tenure and impact of the leaders we place. Our commitment extends far beyond the start date.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When you partner with UpFront, you gain an extension of your brand in the market, operating with the same care, discretion, and strategic intent as your own executive team.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img src="/images/handshake.png" alt="Corporate Partnership" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
