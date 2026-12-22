import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Linkedin, Twitter, Instagram, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { useBackdropTone } from "@/hooks/use-backdrop-tone";
import Footer from "./footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const backdropTone = useBackdropTone(barRef, location);
  // The open phone menu covers the page in dark teal.
  const tone = mobileMenuOpen ? "on-dark" : backdropTone;
  const lightText = tone !== "on-light";

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/clients", label: "Clients" },
    { href: "/careers", label: "Careers" },
  ];

  return (
    <div className="flex flex-col min-h-svh bg-background text-foreground selection:bg-accent selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      
      {/* Header - Capsule Glassmorphism Navbar */}
      <header className="fixed top-6 left-0 right-0 z-50 px-6">
        <div className="container mx-auto">
          <motion.div
            ref={barRef}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-full"
          >
            <LiquidGlass tone={tone} />

            <div className="relative flex items-center justify-between px-8 py-4">
              <Link href="/" className="flex items-center group h-10 w-32 justify-center">
                <img 
                  src="/logo.png" 
                  alt="UpFront Executive Search" 
                  className={`max-h-full scale-[2.7] origin-center transition-[scale,filter] duration-300 group-hover:scale-[2.85] ${
                    lightText ? "brightness-0 invert" : ""
                  }`}
                  style={{ objectFit: 'contain' }}
                />
              </Link>

              <nav className="hidden md:flex items-center gap-5 lg:gap-8">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-sm font-semibold tracking-wide uppercase transition-colors group ${
                      lightText
                        ? location === link.href ? "text-white" : "text-white/85 hover:text-white"
                        : location === link.href ? "text-[#0a1f2e]" : "text-[#1e4855] hover:text-[#0a1f2e]"
                    }`}
                  >
                    {link.label}
                    {location === link.href && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-current rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                ))}
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <MagneticButton>
                  <Link 
                    href="/contact" 
                    className={`group relative inline-flex h-11 items-center justify-center rounded-full px-6 text-sm lg:px-8 font-bold overflow-hidden shadow-lg transition-all duration-300 ${lightText ? 'bg-[#a7d9e8] text-[#0a1f2e] hover:bg-white' : 'bg-[#1e4855] text-white hover:bg-[#0a1f2e]'}`}
                  >
                    <span className="relative flex items-center gap-2">
                      Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </MagneticButton>
              </div>

              <button
                className={`md:hidden p-2 z-50 relative rounded-full transition-colors ${lightText ? "text-white" : "text-[#0a1f2e]"}`}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </motion.div>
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
                    className="text-5xl font-display font-bold text-primary-foreground hover:text-[#a7d9e8] transition-colors"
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
                <Link href="/contact" className="text-3xl font-display font-bold text-[#a7d9e8] flex items-center gap-4">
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

      <Footer />
    </div>
  );
}
