import { motion } from "framer-motion";
import ColorBends from "@/components/ui/color-bends";
import { PartnerScene } from "@/components/about/partner-scene";
import { Agreements } from "@/components/about/agreements";
import { GuaranteeWheel } from "@/components/about/guarantee-wheel";
import { Conduct, SparkCta } from "@/components/about/conduct";

export default function About() {
  return (
    <div className="w-full bg-background overflow-clip">
      
      {/* Hero Section */}
      <section className="dark relative flex min-h-[100svh] items-center bg-[#0a1f2e] text-foreground pt-28 pb-10 overflow-hidden md:pt-32 md:pb-16">
        <div className="absolute inset-0 z-0">
          <ColorBends
            className="h-full w-full"
            colors={["#0a1f2e", "#1e4855", "#5ea9bb", "#a7d9e8"]}
            rotation={90}
            speed={0.2}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={1}
            noise={0.15}
            parallax={0.5}
            iterations={1}
            intensity={1.5}
            bandWidth={6}
            transparent
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,24,0.14)_0%,rgba(4,16,24,0.18)_40%,rgba(10,31,46,0.28)_100%)]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-sm mb-6 md:mb-8 mx-auto"
          >
            <span className="text-sm font-medium tracking-wide uppercase text-white/80">Every startup begins with an idea...</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-7xl lg:text-[6rem] font-display leading-[1.03] tracking-tighter mb-6 md:mb-8 max-w-4xl mx-auto"
          >
            <span className="font-light">But ends because of </span>
            <span className="font-bold text-accent italic">everything else.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-white/74 font-light max-w-2xl mx-auto leading-relaxed"
          >
            You don't have a team, no tech, no marketing, no funding. This is where most people quit. <strong className="text-white">Upfront exists to change that.</strong>
          </motion.p>

        </div>
      </section>

      <PartnerScene />
      <Agreements />
      <GuaranteeWheel />
      <Conduct />
      <SparkCta />
    </div>
  );
}
