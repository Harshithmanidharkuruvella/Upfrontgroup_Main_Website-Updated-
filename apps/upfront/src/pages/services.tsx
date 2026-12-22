import { useRef } from "react";
import { useScrollRefresh } from "@/hooks/use-scroll-refresh";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { ServicesHero } from "@/components/services/services-hero";
import { ServiceStory } from "@/components/services/service-story";
import { EngagementModels, TogetherCta } from "@/components/services/engagement";

const SERVICES = [
  {
    id: "tech-product",
    title: "Technology & Product",
    subtitle: "End-to-End Build",
    description: "We don't just write code; we engineer scalable products. From conceptualizing the Minimum Viable Product (MVP) to architecting complex cloud infrastructure, our engineering teams build platforms ready for millions of users.",
    features: [
      "Web apps, mobile apps, and SaaS platforms",
      "MVP design, prototyping, and fast-tracked build",
      "Robust architecture planning and technical strategy",
      "UI/UX frontend design and back-end APIs",
      "Ongoing technical support, iteration, and scaling"
    ]
  },
  {
    id: "marketing-growth",
    title: "Marketing & Growth",
    subtitle: "User Acquisition",
    description: "A great product dies without distribution. We craft and execute aggressive go-to-market strategies, leveraging modern digital marketing and growth hacking techniques to build your audience and capture market share.",
    features: [
      "Comprehensive go-to-market strategy and execution",
      "Brand positioning, identity, and core messaging",
      "Digital marketing (SEO, paid ads, social media)",
      "Community building and organic audience development",
      "Growth hacking and aggressive user acquisition funnels"
    ]
  },
  {
    id: "design-branding",
    title: "Design & Branding",
    subtitle: "Aesthetic Excellence",
    description: "First impressions are everything in a crowded market. Our design team creates premium brand identities and flawless user interfaces that command trust, communicate authority, and convert users instantly.",
    features: [
      "Complete brand identity (logos, color systems, typography)",
      "High-fidelity product design and UX workflows",
      "Consumer psychology and user research",
      "Pitch deck and investor presentation design",
      "Marketing collateral and visual asset creation"
    ]
  },
  {
    id: "business-strategy",
    title: "Business Strategy",
    subtitle: "Operational Rigor",
    description: "We help you navigate the chaos of early-stage growth. From validating your business model to preparing for institutional funding, our strategists ensure your foundation is solid enough to support hyper-growth.",
    features: [
      "Business model design, testing, and validation",
      "Competitive analysis and market research",
      "Financial modelling, unit economics, and runway planning",
      "Operational setup (processes, tools, compliance)",
      "Fundraising strategy and investor relations support"
    ]
  },
  {
    id: "team-talent",
    title: "Team & Talent",
    subtitle: "Scaling Human Capital",
    description: "As your partner, we give you immediate access to our core talent pool. As you grow, we help you transition into hiring your own full-time executive and operational leaders through our elite network.",
    features: [
      "Access to Upfront's core builders, designers, and marketers",
      "Fractional CTO, CMO, or COO support on demand",
      "Network introductions to potential co-founders",
      "Connections to domain experts and board advisors",
      "Full-scale recruitment once venture funding is secured"
    ]
  }
];

// Cards in the deal: the services, with Investment Support as the fourth card.
const DEAL_ITEMS = [
  ...SERVICES.slice(0, 3),
  { id: "investment-support", title: "Investment Support", subtitle: "Fundraising & Capital Access" },
  ...SERVICES.slice(3),
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollRefresh(ref);

  return (
    <div ref={ref} className="w-full bg-[#04101a] overflow-clip">
      <ServicesHero />

      {/* Service deal: cards fly in and land in a grid as you scroll */}
      <CardDeal
        cards={DEAL_ITEMS.map((s, i) => ({
          label: `${s.title}: ${s.subtitle}`,
          content: (
            <div className="h-full w-full bg-[var(--deal-bg,#0a1f2e)] text-[var(--deal-ink,#e6f6fb)] [container-type:size] border border-[#9fd3e3]/15">
              <div className="flex h-full flex-col justify-between p-[7cqw]">
                <span className="font-display text-[5cqw] font-medium text-[var(--deal-mute,#9fc3cf)]">
                  0{i + 1}
                </span>
                <div>
                  <span className="block font-display text-[8cqw] leading-[0.95] font-bold tracking-tight">
                    {s.title}
                  </span>
                  <span className="mt-[4cqw] block max-w-[80%] text-[4.4cqw] leading-[1.35] text-[var(--deal-mute,#9fc3cf)]">
                    {s.subtitle}
                  </span>
                </div>
              </div>
            </div>
          ),
        })) satisfies DealCard[]}
        columns={3}
        aspect={0.72}
        radius={20}
        length={3}
        headroom={0.24}
        footroom={0.08}
        tint="#9fd3e3"
        tintInk="#021018"
        curl={90}
      >
        <div className="absolute inset-0 bg-[#04101a]" />
        <div style={{ opacity: "clamp(0, var(--p) * 6 - 0.6, 1)" }} className="absolute inset-x-0 top-0 h-[40svh] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(159,211,227,0.18),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 flex items-start justify-center px-6 pt-[max(9svh,7.25rem)] text-center">
          <div style={{ opacity: "clamp(0, 1 - (var(--p) - 0.25) * 5, 1)" }}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-[#9fd3e3]/75">What we do</p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white md:text-6xl">
              Six disciplines. <span className="text-[#9fd3e3]">One partner.</span>
            </h2>
          </div>
        </div>
      </CardDeal>

      <ServiceStory services={SERVICES} />
      <EngagementModels />
      <TogetherCta />
    </div>
  );
}
