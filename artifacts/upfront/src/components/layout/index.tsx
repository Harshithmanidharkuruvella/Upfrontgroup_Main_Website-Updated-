import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll, useSpring } from "framer-motion";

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
    <div className="flex flex-col min-h-[100dvh]">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        style={{ scaleX }}
      />
      
      <header
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/40 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold text-xl leading-none">
              U
            </div>
            <span className="font-display font-bold text-xl tracking-tight">UpFront</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/contact" className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 hover:-translate-y-0.5">
              Partner With Us
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-background pt-24 px-6 flex flex-col gap-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-display font-semibold"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-4 w-full h-12 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-base font-medium text-primary-foreground shadow">
              Partner With Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 text-background">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold text-xl leading-none">
                U
              </div>
              <span className="font-display font-bold text-xl tracking-tight">UpFront</span>
            </Link>
            <p className="text-background/60 max-w-sm mb-6">
              The high-caliber search partner that senior executives trust when hiring matters most.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-background/60 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-background/60 hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/clients" className="text-background/60 hover:text-accent transition-colors">Clients</Link></li>
              <li><Link href="/careers" className="text-background/60 hover:text-accent transition-colors">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-background/60 hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-background/60 hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" className="text-background/60 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-background/10 text-center text-background/40 text-sm">
          © {new Date().getFullYear()} UpFront Recruitment. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
