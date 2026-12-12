export type CvEntry = { title: string; sub?: string; meta: string; bullets?: string[]; href?: string };

export const cv = {
  name: "Martins Oyedele",
  role: "Backend Engineer · Computer Science, University of Lagos",
  contact: {
    location: "Lagos, Nigeria",
    phone: "+234 814 784 9119",
    email: "oyedelemartins65@gmail.com",
    linkedin: "linkedin.com/in/martinsoyedele",
    github: "github.com/oyedelemartins480-lab",
  },
  summary:
    "Backend engineer and Sophomore-year Computer Science student at the University of Lagos. I design and ship backend-first products in Python, TypeScript and Postgres: seven built since November 2026, including an attendance system in active use by the ULSU Parliament. Every project ships with written algorithm, implementation and navigation notes. Open to software engineering internships from June 2027.",
  education: [{ title: "University of Lagos", sub: "B.Sc. Computer Science", meta: "2025 – 2029 (expected)" }] as CvEntry[],
  projects: [
    {
      title: "ULSU Attendance",
      sub: "Attendance system for ULSU Parliament · React, Vite, Supabase Postgres",
      meta: "Nov 2026 · Live, in active use",
      bullets: [
        "Built and shipped Parliament's attendance system for about 70 members, replacing paper sign-in sheets.",
        "Stopped proxy sign-ins with single-use 7-digit codes per sitting; check-in runs in one Postgres function with a row lock, a server-clock window and a 5-tries-per-10-minutes lockout.",
        "Row-level security on every table, admin dashboards with attendance rates and a missed-two-in-a-row list, and one-click Excel export.",
      ],
    },
    {
      title: "Checkam",
      href: "https://github.com/oyedelemartins480-lab/checkam",
      sub: "Scam link and message checker · Next.js, FastAPI, scikit-learn",
      meta: "Dec 2026 · Open source",
      bullets: [
        "Combines scam lists, warning-sign rules, a gradient-boosted classifier and scam-language rules into one plain verdict for links and whole SMS or WhatsApp messages.",
        "English and Pidgin, read-aloud, installs to Android's share menu, and a public API for partner apps.",
      ],
    },
    {
      title: "ProblemRadar",
      href: "https://oyedelemartins480-lab.github.io/problemradar",
      sub: "AI problem-discovery feed · Python, Claude API, GitHub Actions",
      meta: "Dec 2026 · Live",
      bullets: [
        "Daily pipeline that reads about 40 sources, extracts problems into a validated JSON schema, groups and scores them, and publishes a static site: $0 a month in hosting with a $0.50 daily AI cap.",
      ],
    },
    {
      title: "Billam",
      href: "https://github.com/oyedelemartins480-lab/billam",
      sub: "Invoicing for Nigerian businesses · Next.js, Supabase, Paystack",
      meta: "Dec 2026 · Open source",
      bullets: ["Branded invoices with a payment link that takes card and transfer, and money rules enforced inside Postgres."],
    },
  ] as CvEntry[],
  alsoBuilt: "Byte (team chat with lock-in sessions, live) · Runway (opportunity tracker, live) · ProvenFix (error-fix search)",
  leadership: [
    { title: "Co-head, Ethics and Internal Affairs Committee", sub: "ULSU Parliament, University of Lagos", meta: "Nov 2026 – Present", bullets: ["Co-lead the committee; built and run the attendance system Parliament uses at its sittings."] },
    { title: "Member, Secretariat", sub: "CISA, Computing and Informatics Students' Association", meta: "2026", bullets: ["Planned budgets and events for the association and advised the executive on its programmes."] },
    { title: "Member, Faculty Parliament", sub: "University of Lagos", meta: "Present", bullets: ["Built a digital voting and polling platform for faculty elections and polls."] },
  ] as CvEntry[],
  competitions: [
    "TID 5.0 Energy Startup Challenge (2026): top 20 of 160+ applications with ClearFlame, a cassava-based ethanol clean cooking venture.",
    "Hackathons (2026): GDG Build with AI (ComeBack AI), Google Build with AI (SPARK), 0G Zero Cup (IdeaBox).",
    "Fellowships: Lotus Africa, ATF Africa, BRIDGE Network.",
  ],
  skills: [
    ["Languages", "Python, TypeScript, JavaScript, SQL"],
    ["Frameworks", "Django, FastAPI, Next.js, React"],
    ["Data and infra", "Postgres, Supabase, Git, GitHub Actions, Vercel"],
    ["AI", "Claude API, OpenRouter, scikit-learn"],
  ] as [string, string][],
};
