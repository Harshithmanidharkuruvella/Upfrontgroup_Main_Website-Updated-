import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { GradientBlinds } from "@/components/ui/gradient-blinds";

// One array for the life of the page: a new one would rebuild the canvas.
const BLINDS = ['#0a1f2e', '#1e4855', '#f5693d', '#1e4855'];

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden bg-secondary">
      <ContainerScroll
        titleComponent={
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground text-center">
              <span className="font-light">Why partner</span><br/>with UpFront?
            </h1>
          </div>
        }
      >
        <div className="h-full w-full bg-[#0a1f2e] flex flex-col justify-center relative overflow-hidden text-white rounded-2xl">
          <GradientBlinds
            gradientColors={BLINDS}
            angle={45}
            noise={0.5}
            blindCount={12}
            blindMinWidth={40}
            spotlightRadius={0.7}
            spotlightSoftness={1.2}
            spotlightOpacity={0.8}
            mouseDampening={0.15}
            distortAmount={2}
            mixBlendMode="normal"
            className="absolute inset-0 z-0 opacity-80"
          />
          <div aria-hidden className="absolute inset-0 bg-[#04101a]/45"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 md:gap-x-12 md:gap-y-8 p-4 sm:p-6 md:p-10 lg:p-14">
            {[
              "Zero Cash Upfront: We don't charge you money. We grow with your equity.",
              "End-To-End: From tech build & UI/UX to Go-to-Market strategies, everything happens under one roof.",
              "Skin In The Game: Our financial return depends entirely on our quality. When you win, we win.",
              "Transparent Execution: No handshakes. Formal SAFEs, NDAs, and clear milestone-based sprints.",
              "Guaranteed Revisions: We don't consider work 'done' until the founder is fully satisfied."
            ].map((text, i) => (
              <div key={i} className="flex gap-3 md:gap-6 group items-start">
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-white/30 group-hover:text-white transition-colors leading-none drop-shadow-md">0{i+1}</span>
                <p className="text-xs sm:text-sm md:text-base font-medium text-white/90 leading-relaxed drop-shadow-md">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}
