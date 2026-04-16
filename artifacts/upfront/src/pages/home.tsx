import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, CheckCircle2, Building, Target, Globe, Award, Briefcase, Zap, Shield, HeartPulse, LineChart } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const TICKER_ITEMS = [
  "Goldman Sachs", "McKinsey", "Salesforce", "General Atlantic", 
  "Vista Equity", "Blackstone", "Andreessen Horowitz", "Palantir", 
  "OpenAI", "Stripe"
];

const STATS = [
  { value: 500, suffix: "+", label: "Executive Placements", desc: "Across Fortune 500 and high-growth startups globally." },
  { value: 98, suffix: "%", label: "Retention Rate", desc: "Two-year retention rate on retained executive searches." },
  { value: 40, suffix: "k+", label: "Proprietary Network", desc: "Active relationships with passive, elite candidates." },
  { value: 15, suffix: "+", label: "Years Excellence", desc: "Defining the standard in executive recruitment since 2009." }
];

const SERVICES = [
  {
    num: "01",
    title: "Executive Search",
    desc: "Identifying and securing transformative C-suite leadership that aligns with your strategic vision and corporate culture. We specialize in finding the unfindable.",
    icon: Briefcase
  },
  {
    num: "02",
    title: "Talent Advisory",
    desc: "Comprehensive consulting to optimize your organizational structure, compensation strategy, and talent acquisition processes for maximum scale.",
    icon: LineChart
  },
  {
    num: "03",
    title: "Workforce Planning",
    desc: "Data-driven approaches to forecast talent needs, identify skill gaps, and build resilient, future-ready teams capable of executing your business strategy.",
    icon: Target
  },
  {
    num: "04",
    title: "RPO Solutions",
    desc: "End-to-end Recruitment Process Outsourcing for organizations facing rapid growth, embedding our experts within your team to scale efficiently.",
    icon: Globe
  }
];

const PROCESS = [
  { step: "01", icon: Target, title: "Discovery", desc: "Deep architectural review of your organization, culture, and the strategic mandate of the role." },
  { step: "02", icon: Zap, title: "Assessment", desc: "Rigorous behavioral and technical evaluation of our proprietary network and market map." },
  { step: "03", icon: Shield, title: "Engagement", desc: "Discreet, compelling outreach to passive candidates who meet our exacting standards." },
  { step: "04", icon: Award, title: "Placement", desc: "Expert negotiation, offer structuring, and comprehensive 100-day onboarding support." }
];

const FAQS = [
  { q: "How does your retained search methodology differ from contingency?", a: "Retained search guarantees our dedicated focus and resources until the placement is successfully made. It allows for deeper market mapping, more rigorous assessment, and access to passive candidates who will not engage with contingent recruiters." },
  { q: "What is your typical time-to-hire for a C-suite role?", a: "While complex searches vary, our average time to present a finalized shortlist is 21 days, with typical completion from kickoff to accepted offer within 60-90 days. We prioritize precision over speed, but execute with extraordinary velocity." },
  { q: "How do you assess cultural fit alongside technical competence?", a: "We utilize a proprietary behavioral assessment framework developed alongside organizational psychologists. We evaluate candidates against your specific corporate values, operational tempo, and leadership demands." },
  { q: "Do you offer guarantees on your executive placements?", a: "Yes. We stand behind our rigorous methodology with an industry-leading guarantee. Should an executive depart within the guarantee period (typically 12 months for C-suite), we will conduct a replacement search at no additional professional fee." }
];

const TESTIMONIALS = [
  {
    quote: "UpFront didn't just fill a role; they fundamentally understood our culture and found a leader who transformed our engineering division in ways we hadn't imagined.",
    author: "Sarah Jenkins",
    role: "CEO",
    company: "TechNova Solutions",
    initials: "SJ",
    rating: 5
  },
  {
    quote: "The caliber of candidates presented was exceptional. They streamlined our executive search process, saving us months of time.",
    author: "David Chen",
    role: "VP Human Resources",
    company: "GlobalCorp",
    initials: "DC",
    rating: 5
  },
  {
    quote: "A true partnership. Their market intelligence and candidate assessment methodology is unmatched in the industry.",
    author: "Elena Rodriguez",
    role: "Founder",
    company: "Venture Capital Partners",
    initials: "ER",
    rating: 5
  }
];

// Counting hook for stats
function useCountUp(end: number, duration: number = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return count;
}

const StatCounter = ({ end, suffix }: { end: number, suffix: string }) => {
  const count = useCountUp(end);
  return <>{count}{suffix}</>;
};

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-background">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center bg-[#020817] text-white pt-24 pb-12 overflow-hidden clip-diagonal">
        {/* Animated grid/stars background */}
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020817]/50 to-[#020817]" />
        
        {/* Abstract glow */}
        <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase text-white/80">Premier Executive Search</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl lg:text-[7.5rem] font-display leading-[0.9] tracking-tighter mb-8"
            >
              <span className="font-light block mb-2">The Standard</span>
              <span className="font-bold block mb-2">In Executive</span>
              <span className="font-bold text-accent italic pr-4">Search.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/60 font-light max-w-xl leading-relaxed mb-12"
            >
              We engineer pivotal connections between extraordinary talent and visionary organizations.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link href="/contact" className="group relative inline-flex h-16 items-center justify-center bg-accent px-10 text-lg font-bold text-white overflow-hidden hover-glow">
                <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full" />
                <span className="relative flex items-center gap-3 group-hover:text-accent transition-colors">
                  Start a Search <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/services" className="group inline-flex h-16 items-center justify-center border border-white/20 bg-transparent px-10 text-lg font-bold text-white hover:bg-white/5 transition-colors">
                Explore Services
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            {/* Floating placement card */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 p-8 shadow-2xl w-[400px] z-20"
            >
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                <div className="text-xs font-bold text-accent tracking-widest uppercase">Recent Placement</div>
                <div className="text-xs text-white/40">14 days ago</div>
              </div>
              <h3 className="font-display font-bold text-2xl mb-2 text-white">Sarah Chen</h3>
              <p className="text-white/70 font-medium mb-6">Chief Technology Officer</p>
              <div className="bg-[#020817]/50 rounded p-4 flex items-center justify-between">
                <span className="text-sm text-white/60">Series C Fintech</span>
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
            </motion.div>

            {/* Floating metric badges */}
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -right-12 bottom-12 bg-white/5 backdrop-blur-sm border border-white/10 p-4 shadow-xl flex items-center gap-4 z-10"
            >
              <div className="w-12 h-12 bg-accent/20 flex items-center justify-center text-accent font-bold text-xl">21</div>
              <div className="text-sm font-medium text-white/80 leading-tight">Days to<br/>Shortlist</div>
            </motion.div>
            
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
              className="absolute left-12 top-12 bg-white/5 backdrop-blur-sm border border-white/10 p-4 shadow-xl flex items-center gap-4 z-10"
            >
              <div className="w-12 h-12 bg-white/10 flex items-center justify-center text-white font-bold text-xl">98%</div>
              <div className="text-sm font-medium text-white/80 leading-tight">Retention<br/>Rate</div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. CLIENTS TICKER */}
      <section className="bg-[#01040a] py-8 border-b border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap opacity-50 relative">
          {/* Double the array for seamless looping */}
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
      <section className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
            {STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`relative px-8 ${i !== STATS.length - 1 ? 'lg:border-r border-border' : ''}`}
              >
                <div className="absolute top-0 left-8 w-12 h-[2px] bg-accent" />
                <div className="pt-8">
                  <h3 className="text-7xl md:text-[6rem] font-display font-black text-primary leading-none mb-6 tracking-tighter">
                    <StatCounter end={stat.value} suffix={stat.suffix} />
                  </h3>
                  <h4 className="text-xl font-bold text-foreground mb-3">{stat.label}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[200px]">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY UPFRONT */}
      <section className="py-32 bg-secondary relative">
        <div className="absolute top-0 right-0 w-1/3 h-full pattern-dots opacity-5" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            <div className="lg:col-span-6 flex gap-8">
              <div className="hidden md:flex flex-col items-center">
                <div className="w-[1px] h-32 bg-border mb-6" />
                <h2 className="writing-vertical-rl text-sm font-bold text-accent tracking-[0.3em] uppercase rotate-180">Our Edge</h2>
                <div className="w-[1px] h-32 bg-border mt-6" />
              </div>
              
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl font-display font-bold text-foreground mb-16"
                >
                  <span className="font-light">Why partner</span><br/>with UpFront?
                </motion.h2>

                <div className="space-y-12">
                  {[
                    "Proprietary network of 40,000+ passive, elite candidates across major global markets.",
                    "Rigorous, data-backed assessment methodology developed with organizational psychologists.",
                    "Dedicated partner-led execution. We do not hand off your search to junior associates.",
                    "Industry-leading 98% two-year retention rate on all executive placements.",
                    "Uncompromising discretion and white-glove candidate experience."
                  ].map((text, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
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
                viewport={{ once: true }}
                className="relative aspect-[3/4] clip-diagonal-reverse"
              >
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80" 
                  alt="Executive Setting" 
                  className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-primary/10" />
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 5. SERVICES */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Capabilities.</h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">Comprehensive talent solutions designed for organizations operating at the highest levels of their industry.</p>
            </motion.div>
            <Link href="/services" className="inline-flex items-center font-bold text-accent hover:text-primary transition-colors link-underline pb-1">
              View All Services
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(255, 107, 53, 0.15)" }}
                className="bg-[#f8fafc] border border-border p-10 relative overflow-hidden group cursor-pointer transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-border group-hover:bg-accent transition-colors duration-300" />
                
                {/* Large faint number */}
                <div className="absolute -right-4 -top-4 text-[120px] font-display font-black text-primary/[0.03] leading-none pointer-events-none group-hover:text-accent/[0.05] transition-colors">
                  {service.num}
                </div>

                <service.icon className="w-10 h-10 text-primary mb-8 group-hover:text-accent transition-colors" />
                
                <h3 className="text-2xl font-display font-bold text-foreground mb-6">{service.title}</h3>
                
                <div className="overflow-hidden">
                  <motion.p 
                    className="text-muted-foreground leading-relaxed text-sm"
                  >
                    {service.desc}
                  </motion.p>
                </div>
                
                <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="py-32 bg-[#020817] text-white relative">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              The <span className="text-accent italic font-light">UpFront</span> Method.
            </motion.h2>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2" />
            
            <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
              {PROCESS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-[#020817] border border-white/10 p-8 hover:bg-white/5 transition-colors relative group"
                >
                  <div className="absolute -top-3 -right-3 text-4xl font-display font-black text-white/5">{step.step}</div>
                  <div className="w-14 h-14 bg-white/10 flex items-center justify-center text-white mb-8 group-hover:bg-accent group-hover:text-white transition-colors">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CASE STUDY HIGHLIGHT */}
      <section className="bg-background">
        <div className="grid lg:grid-cols-2">
          <div className="bg-primary text-white p-12 md:p-24 lg:p-32 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute inset-0 pattern-dots opacity-10" />
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="mb-12">
                <span className="text-accent font-bold tracking-widest uppercase text-sm">Featured Case Study</span>
              </div>
              <blockquote className="text-3xl md:text-5xl font-serif italic font-light leading-tight mb-12">
                "We tried three other firms. UpFront found our Head of Product in 21 days. The impact was immediate."
              </blockquote>
              <div className="font-display font-bold text-xl">Michael Chang</div>
              <div className="text-white/60">CEO, Nexus Health</div>
            </motion.div>
          </div>
          
          <div className="p-12 md:p-24 lg:p-32 bg-secondary flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
                <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center text-primary">
                  <HeartPulse className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-foreground">Nexus Health</h3>
                  <p className="text-muted-foreground">Digital Health Series B</p>
                </div>
              </div>
              
              <div className="space-y-8 mb-12">
                <div>
                  <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Role Placed</div>
                  <div className="text-2xl font-display font-bold text-primary">VP of Product</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">The Challenge</div>
                  <p className="text-foreground leading-relaxed">Needed a visionary product leader to pivot the company from a B2C model to an enterprise B2B SaaS platform ahead of a critical funding round.</p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-3xl font-display font-black text-accent mb-1">21</div>
                    <div className="text-sm font-medium text-muted-foreground">Days to Shortlist</div>
                  </div>
                  <div>
                    <div className="text-3xl font-display font-black text-accent mb-1">100%</div>
                    <div className="text-sm font-medium text-muted-foreground">Executive Retention</div>
                  </div>
                </div>
              </div>
              
              <Link href="/clients" className="inline-flex items-center font-bold text-primary hover:text-accent transition-colors link-underline pb-1">
                Read full case study
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary"
            >
              Reputation.
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Large Feature Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-[#020817] text-white p-12 md:p-16 flex flex-col justify-between hover-glow"
            >
              <div className="mb-12 text-accent">
                {Array(5).fill(0).map((_,i) => <span key={i} className="text-2xl mr-1">★</span>)}
              </div>
              <p className="text-2xl md:text-3xl font-light leading-relaxed mb-16">
                "{TESTIMONIALS[0].quote}"
              </p>
              <div className="flex items-center gap-6 mt-auto">
                <div className="w-16 h-16 bg-white/10 flex items-center justify-center font-display font-bold text-xl">
                  {TESTIMONIALS[0].initials}
                </div>
                <div>
                  <div className="font-display font-bold text-xl">{TESTIMONIALS[0].author}</div>
                  <div className="text-white/50">{TESTIMONIALS[0].role}, {TESTIMONIALS[0].company}</div>
                </div>
              </div>
            </motion.div>

            {/* Stacked Cards */}
            <div className="flex flex-col gap-6">
              {TESTIMONIALS.slice(1).map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + (i * 0.1) }}
                  className="bg-secondary p-10 flex-1 flex flex-col justify-between hover-glow"
                >
                  <p className="text-lg text-foreground font-medium leading-relaxed mb-8">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center font-display font-bold">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-display font-bold text-primary">{t.author}</div>
                      <div className="text-sm text-muted-foreground">{t.company}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-32 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-display font-bold text-primary sticky top-32"
              >
                Questions.
              </motion.h2>
            </div>
            
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-b border-border py-2 data-[state=open]:border-accent transition-colors">
                    <AccordionTrigger className="text-left text-xl md:text-2xl font-display font-bold text-foreground hover:text-accent hover:no-underline py-6">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-lg text-muted-foreground leading-relaxed pb-8">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA SECTION */}
      <section className="py-40 bg-[#020817] text-white relative overflow-hidden clip-diagonal text-center">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/30 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 mix-blend-screen" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight tracking-tighter">
              The Right Leader <br/><span className="text-accent italic font-light">Changes Everything.</span>
            </h2>
            <p className="text-2xl text-white/60 font-light mb-16 max-w-2xl mx-auto">
              Initiate a confidential conversation with our partnership team to discuss your executive hiring mandates.
            </p>
            <Link href="/contact" className="group relative inline-flex h-20 items-center justify-center bg-accent px-12 text-xl font-bold text-white overflow-hidden hover-glow shadow-[0_0_40px_rgba(255,107,53,0.3)]">
              <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full" />
              <span className="relative flex items-center gap-3 group-hover:text-accent transition-colors">
                Start a Search <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
