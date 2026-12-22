import { useRef } from "react";
import { CareersHero } from "@/components/careers/careers-hero";
import { Benefits, Culture } from "@/components/careers/culture";
import { JobBoard } from "@/components/careers/job-board";
import { useScrollRefresh } from "@/hooks/use-scroll-refresh";

export default function Careers() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollRefresh(ref);
  return (
    <div ref={ref} className="w-full overflow-clip bg-[#04101a]">
      <CareersHero />
      <Culture />
      <Benefits />
      <JobBoard />
    </div>
  );
}
