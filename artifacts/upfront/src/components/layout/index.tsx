import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Linkedin, Twitter, Instagram, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/clients", label: "Clients" },
    { href: "/careers", label: "Careers" },
  ];

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background text-foreground selection:bg-accent selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      
      {/* Header */}
      <header
        className={`fixed top-[2px] left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          scrolled ? "bg-background/90 backdrop-blur-xl border-border/50 py-4 shadow-sm" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">U</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter text-foreground group-hover:text-primary transition-colors">
              UpFront<span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors link-underline ${
                  location === link.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <MagneticButton>
              <Link href="/contact" className="group relative inline-flex h-12 items-center justify-center bg-primary px-8 text-sm font-bold text-primary-foreground overflow-hidden hover-glow">
                <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover:w-full" />
                <span className="relative flex items-center gap-2">
                  Partner With Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </MagneticButton>
          </div>

          <button
            className="md:hidden p-2 text-foreground z-50 relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-primary flex flex-col justify-center px-6"
          >
            <div className="flex flex-col gap-8">
              {links.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  key={link.href}
                >
                  <Link
                    href={link.href}
                    className="text-5xl font-display font-bold text-primary-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 pt-8 border-t border-white/20"
              >
                <Link href="/contact" className="text-3xl font-display font-bold text-accent flex items-center gap-4">
                  Partner With Us <ArrowUpRight className="w-8 h-8" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#020817] text-white pt-32 pb-12 relative overflow-hidden border-t-2 border-accent">
        {/* Subtle animated gradient */}
        <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_70%)] opacity-20 blur-3xl pointer-events-none mix-blend-screen" />
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 pattern-grid opacity-10 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-24">
            
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 group mb-8 inline-flex">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-primary font-display font-bold text-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 group-hover:text-white transition-colors">U</span>
                </div>
                <span className="font-display font-bold text-4xl tracking-tighter text-white">
                  UpFront<span className="text-accent">.</span>
                </span>
              </Link>
              <p className="text-white/60 text-lg max-w-md font-light leading-relaxed mb-10">
                The premier executive search firm. We find the leaders who fundamentally alter the trajectory of extraordinary companies.
              </p>
              <p className="font-display text-accent font-semibold tracking-widest uppercase text-sm">
                Placing leaders since 2009.
              </p>
            </div>
            
            {/* Nav Columns */}
            <div>
              <h4 className="font-display font-bold text-xl mb-8">Expertise</h4>
              <ul className="space-y-4">
                <li><Link href="/services" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Executive Search</Link></li>
                <li><Link href="/services" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Talent Advisory</Link></li>
                <li><Link href="/services" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Workforce Planning</Link></li>
                <li><Link href="/services" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> RPO Solutions</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-xl mb-8">Firm</h4>
              <ul className="space-y-4">
                <li><Link href="/about" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> About Us</Link></li>
                <li><Link href="/clients" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Our Clients</Link></li>
                <li><Link href="/careers" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Careers</Link></li>
                <li><Link href="/contact" className="text-white/60 hover:text-white transition-colors flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Contact</Link></li>
              </ul>
            </div>
            
            {/* Newsletter Column */}
            <div>
              <h4 className="font-display font-bold text-xl mb-8">Insights</h4>
              <p className="text-white/60 text-sm mb-6">Subscribe to our newsletter for executive insights and market intelligence.</p>
              <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Corporate Email" 
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-accent focus:shadow-[0_0_15px_rgba(255,107,53,0.3)] transition-all"
                />
                <button className="w-full bg-white text-primary font-bold py-3 hover:bg-accent hover:text-white transition-colors uppercase tracking-wider text-sm">
                  Subscribe
                </button>
              </form>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-accent transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            
            <div className="flex gap-6 text-sm text-white/40">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
            
            <div className="text-sm text-white/40">
              © {new Date().getFullYear()} UpFront Executive Search.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
