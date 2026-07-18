export type Project = {
  slug: string;
  name: string;
  tagline: string;
  tags: string[];
  problem: string;
  role: string;
  stack: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "anchorpay",
    name: "AnchorPay",
    tagline: "Virtual account middleware on Nomba's API.",
    tags: ["fintech", "nextjs"],
    problem: "Placeholder — describe the gap AnchorPay addresses.",
    role: "Built solo after a teammate dropped out.",
    stack: ["Next.js", "PostgreSQL", "Railway", "Nomba API"],
    outcome: "Deployed live MVP.",
  },
  {
    slug: "truvend",
    name: "Truvend",
    tagline: "P2P marketplace with escrow and AI fraud detection.",
    tags: ["marketplace", "ai"],
    problem: "Placeholder — describe the gap Truvend addresses.",
    role: "Built the complete frontend across 17 phases.",
    stack: ["Next.js", "Supabase"],
    outcome: "Implemented 12 software design patterns.",
  },
  {
    slug: "clearflame",
    name: "ClearFlame",
    tagline: "Cassava-derived ethanol clean cooking.",
    tags: ["cleantech"],
    problem: "Placeholder — describe the gap ClearFlame addresses.",
    role: "Placeholder — describe your role.",
    stack: ["Placeholder"],
    outcome: "Top 20 of 160+ applicants, TID 5.0 Energy Startup Challenge.",
  },
  {
    slug: "arvest",
    name: "Arvest",
    tagline: "Four-module agritech platform.",
    tags: ["agritech"],
    problem: "Placeholder — describe the gap Arvest addresses.",
    role: "Placeholder — describe your role.",
    stack: ["Placeholder"],
    outcome: "Built for the OPay × Google National Innovation Challenge.",
  },
];