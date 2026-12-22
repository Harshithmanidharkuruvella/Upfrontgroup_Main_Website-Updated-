import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Iridescence from "@/components/ui/iridescence";

interface ServiceSlide {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

const IRIDESCENCE_COLOR = [0.12, 0.25, 0.32];

export function LaptopCarousel({ services }: { services: ServiceSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isManuallyInteracted, setIsManuallyInteracted] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % services.length);
  }, [services.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + services.length) % services.length);
  }, [services.length]);

  useEffect(() => {
    if (isPaused || isManuallyInteracted) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isPaused, isManuallyInteracted]);

  // Scroll animation for lid opening
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "-40% 0px -40% 0px" });

  // Reset to slide 1 when the laptop opens (comes into view)
  useEffect(() => {
    if (isInView) {
      setCurrent(0);
    }
  }, [isInView]);

  const service = services[current];
  const Icon = service.icon;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Run only while the hinge is on screen, so the whole opening is visible
    offset: ["center 75%", "center 40%"]
  });
  
  // Closed = -90 (lid flat on the base) → Open = 0 (lid upright), rising bottom to top
  const lidRotateX = useTransform(scrollYProgress, [0, 1], [-90, 0], { clamp: true });
  // Swap faces: outer cover while closed, screen as the lid lifts
  const screenOpacity = useTransform(scrollYProgress, [0.15, 0.4], [0, 1], { clamp: true });
  const outerLidOpacity = useTransform(scrollYProgress, [0.15, 0.4], [1, 0], { clamp: true });

  const handlePrev = () => {
    setIsManuallyInteracted(true);
    prev();
  };

  const handleNext = () => {
    setIsManuallyInteracted(true);
    next();
  };

  const handleDotClick = (index: number) => {
    setIsManuallyInteracted(true);
    setCurrent(index);
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-4xl"
      style={{ perspective: "2000px" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Laptop Lid */}
      <motion.div 
        className="relative mx-auto w-[90%] md:w-[85%] z-10"
        style={{ 
          transformOrigin: "bottom center",
          rotateX: lidRotateX,
          transformStyle: "preserve-3d"
        }}
      >
        {/* Front Face (Screen side) */}
        <motion.div
          className="relative w-full"
          style={{ opacity: screenOpacity }}
        >
          <div className="relative bg-[#1a1a1a] rounded-t-2xl md:rounded-t-3xl p-[6px] md:p-[10px] pb-0 shadow-[0_-10px_60px_rgba(0,0,0,0.3)]">
            {/* Camera */}
            <div className="absolute top-[3px] md:top-[4px] left-1/2 -translate-x-1/2 z-10">
              <div className="w-[6px] h-[6px] md:w-2 md:h-2 rounded-full bg-[#333] border border-[#444]">
                <div className="w-[2px] h-[2px] md:w-1 md:h-1 rounded-full bg-[#555] mx-auto mt-[1px] md:mt-[1.5px]" />
              </div>
            </div>

            {/* Screen */}
            <div className="relative bg-[#040b12] rounded-t-xl md:rounded-t-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10]">
              {/* Iridescence BG */}
              <div className="absolute inset-0 z-0" style={{ width: '100%', height: '100%' }}>
                <Iridescence
                  color={IRIDESCENCE_COLOR}
                  speed={0.8}
                  amplitude={0.1}
                  mouseReact={false}
                />
              </div>

              {/* Strong overlay so text pops */}
              <div className="absolute inset-0 z-[1] bg-black/55" />

              {/* Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 flex flex-col justify-between h-full p-4 sm:p-6 md:p-8 lg:p-12"
                >
                  {/* Top row: number + nav */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-[#a7d9e8] text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-none">
                        {service.num}
                      </span>
                      <div className="w-6 sm:w-8 md:w-12 h-px bg-white/20" />
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={handlePrev}
                        aria-label="Previous service"
                        className="relative before:absolute before:-inset-2 before:content-[''] w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                      </button>
                      <button
                        onClick={handleNext}
                        aria-label="Next service"
                        className="relative before:absolute before:-inset-2 before:content-[''] w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                      </button>
                    </div>
                  </div>

                  {/* Center: icon + title + desc */}
                  <div className="flex-1 flex flex-col justify-center py-2 sm:py-4 md:py-6">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#a7d9e8] mb-3 sm:mb-4 md:mb-6" strokeWidth={1.5} />
                    
                    <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-[2.5rem] font-display font-bold text-white leading-tight mb-2 sm:mb-3 md:mb-5">
                      {service.title}
                    </h3>
                    
                    <p className="text-white/70 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl">
                      {service.desc}
                    </p>
                  </div>

                  {/* Bottom: dots */}
                  <div className="flex items-center gap-2">
                    {services.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handleDotClick(i)}
                        aria-label={`Show service ${i + 1}`}
                        className={`relative before:absolute before:-inset-x-1 before:-inset-y-4 before:content-[''] h-1 rounded-full transition-all duration-300 ${
                          i === current
                            ? "w-6 sm:w-8 bg-[#a7d9e8]"
                            : "w-2 sm:w-3 bg-white/15 hover:bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5 z-20">
                <motion.div
                  key={`p-${current}`}
                  className="h-full bg-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: (isPaused || isManuallyInteracted) ? undefined : "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              </div>
            </div>
          </div>
          <div className="bg-[#1a1a1a] h-[4px] md:h-[6px]" />
        </motion.div>

        {/* Back Face (Outer Lid cover) */}
        <motion.div
          className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#1a1a1a] via-[#151515] to-[#0f0f0f] rounded-t-2xl md:rounded-t-3xl border border-[#2a2a2a] flex flex-col items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
          style={{ opacity: outerLidOpacity }}
        >
          {/* Top accent border / camera notch outline */}
          <div className="absolute top-0 left-0 w-full h-[6px] bg-[#222] rounded-t-2xl md:rounded-t-3xl" />
          
          {/* Inner metallic structure layout */}
          <div className="relative flex flex-col items-center justify-center p-6 text-center select-none">
            {/* Glowing premium logo */}
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/40 border border-accent/30 flex items-center justify-center shadow-[0_0_30px_rgba(20,110,240,0.3)] animate-pulse">
              <span className="text-accent text-3xl font-display font-black tracking-tighter">U</span>
              <div className="absolute inset-0 rounded-2xl bg-accent/10 blur-xl opacity-50" />
            </div>
            
            <h4 className="mt-4 text-white/50 text-sm font-display font-bold uppercase tracking-[0.25em]">
              UpFront
            </h4>
            
            <div className="mt-2 w-12 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          {/* Premium reflection gloss overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent rounded-t-2xl md:rounded-t-3xl pointer-events-none" />
        </motion.div>
      </motion.div>

      {/* Laptop Base */}
      <div className="relative mx-auto w-[95%]">
        <div className="h-[6px] md:h-[10px] bg-gradient-to-b from-[#2a2a2a] to-[#333] rounded-b-sm" />
        <div className="h-[8px] md:h-[12px] bg-gradient-to-b from-[#d1d1d1] to-[#b8b8b8] rounded-b-xl relative shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 h-[3px] md:h-[4px] bg-[#c0c0c0] rounded-b-lg" />
        </div>
      </div>

      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/10 blur-xl rounded-full" />
    </div>
  );
}
