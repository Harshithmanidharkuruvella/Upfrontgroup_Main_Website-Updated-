import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BarChart3, Users, Building2, Briefcase, CheckCircle2, Star, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TESTIMONIALS = [
  {
    quote: "UpFront didn't just fill a role; they fundamentally understood our culture and found a leader who transformed our engineering division.",
    author: "Sarah Jenkins",
    role: "CEO, TechNova Solutions"
  },
  {
    quote: "The caliber of candidates presented was exceptional. They streamlined our executive search process, saving us months of time.",
    author: "David Chen",
    role: "VP Human Resources, GlobalCorp"
  },
  {
    quote: "A true partnership. Their market intelligence and candidate assessment methodology is unmatched in the industry.",
    author: "Elena Rodriguez",
    role: "Founder, Venture Capital Partners"
  }
];

const FAQS = [
  {
    q: "How long does a typical executive search take?",
    a: "Our average time-to-hire for C-suite and VP-level roles is 60-90 days, though this can vary based on market conditions and role specificity."
  },
  {
    q: "What industries do you specialize in?",
    a: "We have deep expertise in Technology, Healthcare, Financial Services, and Manufacturing, but our methodology translates effectively across most corporate sectors."
  },
  {
    q: "Do you offer retained or contingent search?",
    a: "We primarily operate on a retained search model for executive placements to ensure dedicated resources and guaranteed outcomes for our partners."
  },
  {
    q: "How do you assess cultural fit?",
    a: "We use a proprietary assessment framework that evaluates behavioral competencies, leadership style, and core values alongside technical qualifications."
  }
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden bg-foreground">
        <div className="absolute inset-0">
          <img src="/images/office-hero.png" alt="Office" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-foreground/80"></div>
        </div>
        
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 origin-bottom-left skew-x-[-15deg] translate-x-32 hidden lg:block backdrop-blur-sm border-l border-white/10"></div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-20">
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent mr-2"></span>
              The Premier Executive Search Firm
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold font-display leading-[1.05] tracking-tight mb-6"
            >
              When Leadership <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#FF8558]">Matters Most.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 mb-10 max-w-lg font-light leading-relaxed"
            >
              We connect exceptional talent with visionary companies. The strategic search partner for organizations that demand excellence.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-md bg-accent px-8 text-base font-semibold text-white shadow-[0_0_20px_rgba(255,107,53,0.3)] transition-all hover:bg-accent/90 hover:-translate-y-1">
                Partner With Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/services" className="inline-flex h-14 items-center justify-center rounded-md border border-white/20 bg-white/5 px-8 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:-translate-y-1">
                Explore Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-background relative z-20 -mt-12 mx-6 lg:mx-auto max-w-7xl rounded-2xl shadow-2xl border border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
            {[
              { label: "Executive Placements", value: "500+", icon: Users },
              { label: "Retention Rate", value: "98%", icon: BarChart3 },
              { label: "Years Experience", value: "15+", icon: Briefcase },
              { label: "Active Partners", value: "200+", icon: Building2 },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center px-4"
              >
                <stat.icon className="h-8 w-8 text-primary mb-4 opacity-80" />
                <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-muted-foreground font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3 flex items-center gap-2">
                <span className="w-8 h-px bg-accent"></span> Our Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
                Strategic talent solutions designed for scale and impact.
              </h3>
            </motion.div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Executive Search",
                desc: "Identifying and securing transformative C-suite leadership that aligns with your strategic vision and corporate culture.",
                features: ["Retained Search", "Board Directors", "C-Suite & VP"]
              },
              {
                title: "Talent Advisory",
                desc: "Comprehensive consulting to optimize your organizational structure, compensation strategy, and talent acquisition processes.",
                features: ["Market Mapping", "Comp Analysis", "Org Design"]
              },
              {
                title: "Workforce Planning",
                desc: "Data-driven approaches to forecast talent needs, identify skill gaps, and build resilient, future-ready teams.",
                features: ["Succession Planning", "Skills Assessment", "Growth Strategy"]
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                  <Briefcase className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4">{service.title}</h4>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">{service.desc}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm font-medium">
                      <CheckCircle2 className="h-4 w-4 text-accent mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link href="/services" className="inline-flex items-center text-primary font-bold hover:text-primary/80 transition-colors uppercase tracking-wider text-sm mt-auto pt-6 border-t border-border">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image / Vision Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <img src="/images/team.png" alt="Executive Team" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Our Vision</h2>
              <h3 className="text-4xl font-display font-bold text-foreground mb-6">Building the teams that build the future.</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We believe that the right leader in the right role can fundamentally alter the trajectory of a company. Our mission is to engineer those pivotal connections through rigorous methodology, deep market intelligence, and uncompromising standards.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                At UpFront, we don't just fill seats. We act as an extension of your brand, carefully curating talent that possesses both the technical acumen and cultural alignment necessary for long-term success.
              </p>
              
              <Link href="/about" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-semibold text-primary-foreground shadow transition-all hover:bg-primary/90 hover:-translate-y-1">
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img src="/images/abstract-bg.png" alt="Abstract Background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Client Success</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Trusted by Industry Leaders</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
              >
                <div className="flex gap-1 text-accent mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-lg leading-relaxed mb-8 font-light text-white/90">"{test.quote}"</p>
                <div>
                  <p className="font-bold text-white font-display">{test.author}</p>
                  <p className="text-sm text-white/60">{test.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Questions & Answers</h2>
            <h3 className="text-4xl font-display font-bold">Frequently Asked Questions</h3>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-md transition-all">
                <AccordionTrigger className="hover:no-underline font-display font-bold text-lg text-left py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#004182] rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Ready to elevate your leadership team?</h2>
            <p className="text-xl opacity-90 mb-10 font-light">Partner with UpFront to secure the talent that will define your company's future.</p>
            <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-md bg-white px-10 text-base font-bold text-primary shadow-xl transition-all hover:bg-white/90 hover:-translate-y-1 hover:shadow-2xl">
              Start Your Search
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
