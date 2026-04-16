import { motion } from "framer-motion";
import { Link } from "wouter";
import { Target, Compass, Shield, Users, ArrowRight } from "lucide-react";

export default function About() {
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
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-background/80 font-light leading-relaxed"
          >
            Founded on the belief that human capital is the only true competitive advantage.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              <h2 className="font-display text-4xl font-bold mb-6 text-foreground">The UpFront Difference</h2>
              <p className="text-muted-foreground leading-relaxed">
                UpFront was established to disrupt an industry that had become too transactional. We recognized that executive search shouldn't be about keyword matching or resume forwarding—it should be a deep, consultative partnership.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we are the trusted advisors to Fortune 500s, high-growth startups, and established enterprises. Our approach combines rigorous data science with human intuition, ensuring that every placement we make is designed for long-term impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We act with professional dynamism. We move quickly, communicate transparently, and hold ourselves to the highest standards of integrity and excellence.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
            >
              <img src="/images/office-hero.png" alt="UpFront Office" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Our Principles</h2>
            <h3 className="text-4xl font-display font-bold text-foreground">What Drives Us</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Precision", desc: "We favor quality over quantity. Every candidate presented is meticulously vetted against your specific needs." },
              { icon: Shield, title: "Integrity", desc: "We communicate honestly. If a search is challenging or a candidate isn't right, we tell you immediately." },
              { icon: Compass, title: "Strategic Vision", desc: "We look beyond the immediate hire to understand how a placement affects your long-term organizational goals." },
              { icon: Users, title: "Human Connection", desc: "We never lose sight of the fact that we are dealing with people's careers and companies' futures." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-display font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Join our network of elite professionals.</h2>
          <p className="text-xl text-muted-foreground mb-10">Whether you're looking to hire or looking to lead, we want to hear from you.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground shadow hover:bg-primary/90">
              Partner With Us
            </Link>
            <Link href="/careers" className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 font-medium hover:bg-accent hover:text-accent-foreground hover:border-accent">
              View Opportunities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
