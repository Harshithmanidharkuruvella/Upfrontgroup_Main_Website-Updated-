import { motion } from "framer-motion";
import { Link } from "wouter";
import { Briefcase, Building2, LineChart, Network, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    id: "executive-search",
    icon: Briefcase,
    title: "Executive Search",
    description: "Our flagship service. We identify, engage, and secure transformative C-suite and VP-level leadership that aligns precisely with your strategic vision and corporate culture.",
    features: [
      "Comprehensive market mapping and intelligence",
      "Rigorous competency and behavioral assessment",
      "Confidential and discreet outreach",
      "Offer negotiation and onboarding support"
    ]
  },
  {
    id: "talent-advisory",
    icon: LineChart,
    title: "Talent Advisory",
    description: "Strategic consulting to optimize your organizational structure, compensation strategy, and overall talent acquisition processes.",
    features: [
      "Organizational design and restructuring",
      "Executive compensation benchmarking",
      "Employer brand consulting",
      "Leadership assessment and development"
    ]
  },
  {
    id: "workforce-planning",
    icon: Building2,
    title: "Workforce Planning",
    description: "Data-driven approaches to forecast talent needs, identify critical skill gaps, and build resilient, future-ready teams that can execute your business strategy.",
    features: [
      "Succession planning framework development",
      "Skills gap analysis and mitigation",
      "Scalability and growth modeling",
      "Diversity and inclusion strategy"
    ]
  },
  {
    id: "rpo",
    icon: Network,
    title: "RPO Solutions",
    description: "Recruitment Process Outsourcing for organizations facing rapid growth. We embed our experts within your team to scale your hiring capabilities efficiently.",
    features: [
      "End-to-end recruitment lifecycle management",
      "Dedicated, embedded talent acquisition teams",
      "Technology stack optimization",
      "Metrics-driven performance reporting"
    ]
  }
];

export default function Services() {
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
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-background/80 font-light leading-relaxed"
          >
            Comprehensive talent solutions designed to build high-performing organizations.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="space-y-24">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 lg:gap-20 items-center`}
              >
                <div className="flex-1 w-full">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">{service.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-foreground font-medium">
                        <div className="mr-4 mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex items-center text-primary font-bold hover:text-primary/80 transition-colors">
                    Discuss your needs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                
                <div className="flex-1 w-full bg-secondary rounded-3xl p-8 lg:p-12 border border-border flex items-center justify-center min-h-[400px] shadow-sm">
                   {/* Abstract representation placeholder */}
                   <div className="relative w-full max-w-sm aspect-square bg-gradient-to-tr from-primary/5 to-accent/5 rounded-full blur-3xl opacity-50 absolute"></div>
                   <div className="relative z-10 text-center">
                     <service.icon className="h-32 w-32 text-primary/20 mx-auto" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Methodology</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-16">The UpFront Process</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
             {/* Connection line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2 z-0"></div>
            
            {[
              { step: "01", title: "Discover", desc: "Deep dive into your culture, needs, and strategic goals." },
              { step: "02", title: "Map", desc: "Extensive market research and target candidate identification." },
              { step: "03", title: "Assess", desc: "Rigorous vetting of technical skills and cultural alignment." },
              { step: "04", title: "Secure", desc: "Offer negotiation and comprehensive onboarding support." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center"
              >
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-6 shadow-md shadow-primary/20">
                  {item.step}
                </div>
                <h4 className="font-display font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
