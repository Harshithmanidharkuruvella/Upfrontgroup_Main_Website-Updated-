import { useRef } from "react";
import { ClientStories, type ClientStory } from "@/components/clients/client-stories";
import { FounderFit, Industries } from "@/components/clients/founder-sections";
import { useScrollRefresh } from "@/hooks/use-scroll-refresh";

// Example projects, labelled as such on the page. Replace with real clients, with their permission.
const STORIES: ClientStory[] = [
  {
    client: "Clinical Imaging Platform",
    title: "From specialist insight to venture-scale HealthTech infrastructure.",
    challenge:
      "A solo clinical founder had deep domain credibility and a sharp product thesis, but no technical partner, no GTM engine, and no internal build team.",
    solution:
      "We stepped in as the operating partner, shaping the MVP, product narrative, investor materials, and early enterprise rollout in parallel.",
    figure: ["24 days", "to MVP"],
    metrics: [
      ["24 days", "to MVP"],
      ["50", "pilot institutions"],
      ["Series A", "secured"],
    ],
  },
  {
    client: "NeoBanking Marketplace",
    title: "A complete relaunch built around trust, speed, and better economics.",
    challenge:
      "The company had funding and early traction, but the product experience, infrastructure, and acquisition economics were all leaking value.",
    solution:
      "We rebuilt the experience from the inside out, tightening infrastructure, clarifying the interface, and engineering a stronger growth system.",
    figure: ["300%", "YoY growth"],
    metrics: [
      ["40%", "CAC reduction"],
      ["8 weeks", "to relaunch"],
      ["300%", "YoY growth"],
    ],
  },
  {
    client: "Sustainable Consumer Brand",
    title: "A D2C launch designed to feel premium before spend even scaled.",
    challenge:
      "The founders needed more than a storefront. They needed a brand world, a conversion architecture, and paid media that could scale without cheapening perception.",
    solution:
      "We handled the brand, site architecture, launch sequencing, and paid social system as one tightly controlled commercial experience.",
    figure: ["4x", "ROAS"],
    metrics: [
      ["4x", "ROAS"],
      ["30 days", "to launch"],
      ["Top 5", "category entrant"],
    ],
  },
];

const INDUSTRIES = [
  { title: "Tech & B2B SaaS", text: "Enterprise platforms, vertical SaaS, and cloud-native products built for scale." },
  { title: "Consumer & Social", text: "Mobile-first experiences, community products, and culture-aware consumer growth systems." },
  { title: "FinTech & Web3", text: "Trust-first product design for payments, financial infrastructure, and emerging transaction layers." },
  { title: "HealthTech", text: "Sensitive, high-trust digital health interfaces and operational systems with real-world clarity." },
  { title: "D2C & Commerce", text: "Premium storefronts, conversion systems, and full-funnel growth that protect brand equity." },
  { title: "Marketplaces", text: "Two-sided networks, local services, and marketplace mechanics that need disciplined execution." },
];

const TRAITS = [
  {
    title: "You know the problem deeply",
    text: "The strongest founders we back have domain clarity and commercial instinct, even if they do not yet have the full team around them.",
  },
  {
    title: "You want execution, not theatre",
    text: "We fit best with teams that value sharp decisions, honest iteration, and real momentum over vanity milestones.",
  },
  {
    title: "You are ready for a real partnership",
    text: "That means transparency, milestone discipline, and a willingness to build with people who care about the outcome as much as you do.",
  },
];

const MARKERS = [
  { title: "Selective", text: "We only back founders where conviction, ethics, and execution quality all align." },
  { title: "Operator-Led", text: "Product, design, growth, and strategy are handled as one commercial system." },
  { title: "Long-Term", text: "Our model rewards durable outcomes, not quick handoffs or surface-level delivery." },
];

export default function Clients() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollRefresh(ref);
  return (
    <div ref={ref} className="w-full overflow-clip bg-[#04101a]">
      <ClientStories stories={STORIES} />
      <Industries items={INDUSTRIES} />
      <FounderFit traits={TRAITS} markers={MARKERS} />
    </div>
  );
}
