import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Briefcase, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";

const JOBS = [
  { id: 1, title: "Chief Technology Officer", department: "Engineering", location: "San Francisco, CA (Hybrid)", type: "Full-time", salary: "$250k - $350k + Equity" },
  { id: 2, title: "VP of Finance", department: "Finance", location: "New York, NY", type: "Full-time", salary: "$220k - $280k + Bonus" },
  { id: 3, title: "Director of Product Marketing", department: "Marketing", location: "Remote (US)", type: "Full-time", salary: "$160k - $200k" },
  { id: 4, title: "Head of Operations", department: "Operations", location: "Chicago, IL", type: "Full-time", salary: "$180k - $220k" },
  { id: 5, title: "Senior Engineering Manager", department: "Engineering", location: "Austin, TX (Hybrid)", type: "Full-time", salary: "$180k - $210k" },
  { id: 6, title: "VP of Sales", department: "Sales", location: "Remote (Global)", type: "Full-time", salary: "$200k Base / $400k OTE" },
  { id: 7, title: "General Counsel", department: "Legal", location: "Washington, DC", type: "Full-time", salary: "$220k - $275k" },
  { id: 8, title: "Chief Human Resources Officer", department: "Human Resources", location: "Boston, MA", type: "Full-time", salary: "$210k - $260k" },
];

const DEPARTMENTS = Array.from(new Set(JOBS.map(j => j.department)));

export default function Careers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  const filteredJobs = JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === "all" || job.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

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
            Executive Opportunities
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-background/80 font-light leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Explore high-impact roles with our premier client organizations. Many of our searches are confidential and not listed here.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-accent px-8 font-medium text-white shadow hover:bg-accent/90 transition-all">
              Submit Resume Confidentially
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Filters & Listings */}
      <section className="py-24 bg-background min-h-screen">
        <div className="container mx-auto px-6 max-w-5xl">
          
          {/* Filters */}
          <div className="bg-card border border-border rounded-xl p-6 mb-12 shadow-sm flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input 
                placeholder="Search by title or location..." 
                className="pl-10 h-12 text-base bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-64">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="h-12 text-base bg-background">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {DEPARTMENTS.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Job List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    key={job.id} 
                    className="group bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:-translate-y-1"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold px-2 py-1 bg-secondary rounded-md text-foreground">{job.department}</span>
                        <span className="text-xs text-muted-foreground flex items-center"><MapPin className="w-3 h-3 mr-1"/> {job.location}</span>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                        <span className="flex items-center"><Briefcase className="w-4 h-4 mr-2" /> {job.type}</span>
                        <span className="flex items-center"><DollarSign className="w-4 h-4 mr-2" /> {job.salary}</span>
                      </div>
                    </div>
                    <div className="w-full md:w-auto">
                      <Link href={`/contact?job=${job.id}`} className="w-full md:w-auto inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors">
                        Apply Now
                      </Link>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 bg-secondary rounded-xl border border-dashed border-border"
                >
                  <p className="text-xl text-muted-foreground mb-4">No positions found matching your criteria.</p>
                  <Button variant="outline" onClick={() => { setSearchTerm(""); setDepartmentFilter("all"); }}>
                    Clear Filters
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl font-display font-bold mb-6">Join UpFront</h2>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            We're always looking for ambitious recruiters, researchers, and operations professionals to join our own growing team. If you thrive in a high-performance environment, let's talk.
          </p>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 font-bold text-primary shadow-lg hover:bg-white/90 hover:-translate-y-1 transition-all">
            Work With Us
          </Link>
        </div>
      </section>
    </div>
  );
}
