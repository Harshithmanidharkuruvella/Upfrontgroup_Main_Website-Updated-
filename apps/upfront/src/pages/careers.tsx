import { useState, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Search, MapPin, Briefcase, DollarSign, Building2, ChevronRight, CheckCircle2, Zap, Compass, Shield, ArrowRight, Code } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

const JOBS = [
  { id: "1", title: "Founding Full-Stack Engineer", company: "UpFront Core Team", department: "Engineering", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
  { id: "2", title: "Lead Product Designer", company: "UpFront Core Team", department: "Design", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
  { id: "3", title: "Growth Marketing Lead", company: "FinTech Partner Startup", department: "Marketing", location: "New York, NY", type: "Full-time", salary: "$120k - $150k + Equity" },
  { id: "4", title: "Senior AI Engineer", company: "HealthTech Partner Startup", department: "Engineering", location: "San Francisco, CA", type: "Full-time", salary: "$180k - $220k + Equity" },
  { id: "5", title: "Chief of Staff", company: "D2C Brand Partner", department: "Operations", location: "London, UK", type: "Full-time", salary: "£80k - £120k + Equity" },
  { id: "6", title: "Go-To-Market Strategist", company: "UpFront Core Team", department: "Strategy", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
];

const DEPARTMENTS = Array.from(new Set(JOBS.map(j => j.department))).sort();
const LOCATIONS = Array.from(new Set(JOBS.map(j => j.location))).sort();

export default function Careers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 1000], ["0%", "20%"]);

  const filteredJobs = useMemo(() => {
    return JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = departmentFilter === "all" || job.department === departmentFilter;
      const matchesLoc = locationFilter === "all" || job.location === locationFilter;
      
      return matchesSearch && matchesDept && matchesLoc;
    });
  }, [searchTerm, departmentFilter, locationFilter]);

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
            alt="Builders" 
            className="w-full h-[120%] object-cover object-center opacity-40 mix-blend-screen grayscale"
            style={{ filter: "contrast(1.1) saturate(0.9)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f2e]/80 via-[#0a1f2e]/60 to-[#0a1f2e]" />
        </motion.div>
        
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/40 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-0" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Builders Wanted</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-display leading-[1.1] tracking-tighter mb-8 max-w-5xl mx-auto"
          >
            <span className="font-light">Build the </span>
            <span className="font-bold text-accent italic">next big thing.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 font-light max-w-3xl mx-auto leading-relaxed mb-12"
          >
            We are hiring elite builders for the Upfront Core Team, and placing top talent into our rapid-growth Partner Startups.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <MagneticButton>
              <Link href="#open-roles" className="group relative inline-flex h-16 items-center justify-center bg-white px-10 text-lg font-bold text-primary overflow-hidden hover-glow rounded-full">
                <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover:w-full" />
                <span className="relative flex items-center gap-3 group-hover:text-white transition-colors">
                  View Open Roles <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* UpFront Internal Culture - 4 Pillars */}
      <section className="py-32 bg-white relative">
        <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Core Team Culture</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-6"
            >
              Zero Bureaucracy. Pure Execution.
            </motion.h3>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">Working at UpFront means touching multiple high-growth startups simultaneously. We move fast, build beautifully, and scale aggressively.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Velocity", desc: "We operate with urgency and precision. Startups don't have time for slow execution." },
              { icon: Compass, title: "Autonomy", desc: "We hire adults and treat them as such. True accountability breeds the best products." },
              { icon: Shield, title: "Ownership", desc: "Because we take equity in the startups we build, you effectively own a piece of everything you create." },
              { icon: Code, title: "Craftsmanship", desc: "Whether it's code, pixels, or copy, we accept nothing less than absolute aesthetic and functional excellence." }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-secondary p-10 border border-border group hover-glow relative overflow-hidden rounded-2xl"
              >
                <div className="absolute top-0 left-0 w-[2px] h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="w-14 h-14 bg-white flex items-center justify-center mb-8 border border-border rounded-xl">
                  <pillar.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 text-foreground">{pillar.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Benefits */}
      <section className="py-24 bg-primary text-white relative overflow-hidden clip-diagonal-reverse">
        <div className="absolute inset-0 pattern-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">World-class support.</h3>
            <p className="text-lg text-white/60">For Upfront Core Team members, we provide the infrastructure needed to do your best work unconditionally.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {[
              "Top-tier health coverage",
              "Performance-based bonuses",
              "Profit-sharing & Equity pool",
              "Unlimited PTO policy",
              "Global remote flexibility",
              "Latest hardware provisions",
              "Home office stipend",
              "Annual team retreats"
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start"
              >
                <CheckCircle2 className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                <span className="text-white/80 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Board */}
      <section id="open-roles" className="py-32 bg-secondary relative z-10">
        <div className="container mx-auto px-6">
          <div className="mb-16 max-w-4xl">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Open Roles</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-primary mb-6"
            >
              Start building today.
            </motion.h3>
            <p className="text-xl text-muted-foreground leading-relaxed">Roles are split between the UpFront Core Team (building multiple startups) and dedicated full-time roles embedded within our Partner Startups.</p>
          </div>

          {/* Filters */}
          <div className="bg-white border border-border p-6 shadow-sm mb-12 flex flex-col md:flex-row gap-6 relative z-20 rounded-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search titles or companies..." 
                className="pl-12 h-14 text-base bg-secondary/50 border-transparent focus-visible:border-primary rounded-xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-64">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="h-14 text-base bg-secondary/50 border-transparent focus:border-primary rounded-xl">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border">
                  <SelectItem value="all">All Departments</SelectItem>
                  {DEPARTMENTS.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-64">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="h-14 text-base bg-secondary/50 border-transparent focus:border-primary rounded-xl">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border">
                  <SelectItem value="all">All Locations</SelectItem>
                  {LOCATIONS.map(loc => (
                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Listings */}
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    key={job.id} 
                    className="bg-white border border-border p-8 hover-glow group flex flex-col lg:flex-row justify-between lg:items-center gap-8 relative overflow-hidden rounded-2xl"
                  >
                    <div className="absolute top-0 left-0 w-[3px] h-full bg-transparent group-hover:bg-accent transition-colors" />
                    
                    <div className="flex items-start gap-6 flex-1 pl-2">
                       <div className="w-16 h-16 bg-secondary flex items-center justify-center flex-shrink-0 border border-border group-hover:border-accent/30 transition-colors rounded-xl">
                        <Building2 className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
                      </div>
                      
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className={`px-3 py-1 ${job.company.includes('Core Team') ? 'bg-accent/10 text-accent' : 'bg-[#020817] text-white'} text-xs font-bold uppercase tracking-widest rounded-full`}>
                            {job.department}
                          </span>
                          <span className="text-sm font-bold text-muted-foreground">{job.company}</span>
                        </div>
                        <h4 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                          {job.title}
                        </h4>
                        
                        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium">
                          <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-accent" /> {job.location}</span>
                          <span className="flex items-center"><Briefcase className="w-4 h-4 mr-2 text-accent" /> {job.type}</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-2 text-accent" /> {job.salary}</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full lg:w-auto">
                      <Link href={`/contact?job=${job.id}`} className="group/btn relative w-full lg:w-auto inline-flex h-14 items-center justify-center bg-primary px-10 text-sm font-bold text-white overflow-hidden rounded-full">
                        <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover/btn:w-full" />
                        <span className="relative flex items-center gap-2">
                          Apply Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white p-24 text-center border border-border rounded-2xl"
                >
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-6 opacity-30" />
                  <h4 className="text-2xl font-display font-bold mb-4">No open roles match your filters</h4>
                  <p className="text-muted-foreground mb-8">Try adjusting your filters, or submit a general application to stay in touch.</p>
                  <Button 
                    variant="outline" 
                    className="h-12 px-8 rounded-full border-border hover:bg-secondary"
                    onClick={() => { setSearchTerm(""); setDepartmentFilter("all"); setLocationFilter("all"); }}
                  >
                    Clear All Filters
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

    </div>
  );
}
