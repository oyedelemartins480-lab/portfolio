export type Note = {
  kind: "Algorithm notes" | "Implementation notes" | "Navigation notes";
  title: string;
  blurb: string;
  file: string;
  pages: number;
};

export type Project = {
  slug: string;
  name: string;
  tag: string;
  year: string;
  status: string;
  summary: string;
  lead: string;
  stack: string[];
  code?: string;
  live?: string;
  shot?: string;
  problemTitle: string;
  problem: string;
  howTitle: string;
  how: { title: string; text: string }[];
  notes: Note[];
};

function notes(slug: string, pages: [number, number, number]): Note[] {
  return [
    {
      kind: "Algorithm notes",
      title: "How the core logic works",
      blurb: "The key algorithms step by step, with the edge cases and the cost of each one.",
      file: `/notes/${slug}-algorithm-notes.pdf`,
      pages: pages[0],
    },
    {
      kind: "Implementation notes",
      title: "How it's built, and why",
      blurb: "Architecture, stack choices, data model, security and the trade-offs behind them.",
      file: `/notes/${slug}-implementation-notes.pdf`,
      pages: pages[1],
    },
    {
      kind: "Navigation notes",
      title: "How to use it",
      blurb: "Every screen and feature, the routes, and the main journeys a user takes.",
      file: `/notes/${slug}-navigation-notes.pdf`,
      pages: pages[2],
    },
  ];
}

export const projects: Project[] = [
  {
    slug: "billam",
    name: "Billam",
    tag: "Fintech",
    year: "Dec 2026",
    status: "Open source",
    summary:
      "Invoices for Nigerian businesses: build a branded invoice in a minute, send one link, and get paid by card or transfer on the same page.",
    lead: "Send a proper invoice in 60 seconds and get paid on the same link.",
    stack: ["Next.js 16", "TypeScript", "Supabase", "Paystack", "Resend"],
    code: "https://github.com/oyedelemartins480-lab/billam",
    shot: "/shots/billam.webp",
    problemTitle: "Small businesses chase payments by hand.",
    problem:
      "Many Nigerian businesses still send invoices as screenshots or Word files, then follow up on WhatsApp until they get paid. Billam gives them a branded invoice, a payment link that takes card and transfer, and reminders that do the chasing.",
    howTitle: "From invoice to paid, on one link.",
    how: [
      { title: "Build", text: "A live invoice builder that works even before you sign up, with VAT, discounts and delivery." },
      { title: "Send", text: "Each invoice gets its own customer page and a clean PDF, sent by email with Resend." },
      { title: "Get paid", text: "Customers pay by card or transfer through Paystack; a webhook marks the invoice paid." },
      { title: "Stay safe", text: "Money and status rules live inside Postgres, so a buggy request still can't write bad data." },
    ],
    notes: notes("billam", [8, 10, 10]),
  },
  {
    slug: "provenfix",
    name: "ProvenFix",
    tag: "Developer tools",
    year: "Dec 2026",
    status: "Built",
    summary:
      "Paste a coding error and see fixes real developers proved, pulled from Stack Overflow and GitHub, instead of an AI guess.",
    lead: "Paste an error, see the fixes real developers proved, open the source.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Redis"],
    shot: "/shots/provenfix.webp",
    problemTitle: "AI answers to errors are often confident and wrong.",
    problem:
      "When code breaks, a chatbot will happily invent a fix. ProvenFix goes to where developers actually solved the problem, ranks the answers that worked, and links every fix to its original source.",
    howTitle: "From raw error to proven fix in under a minute.",
    how: [
      { title: "Redact", text: "The error is cleaned in your browser first: secrets, personal data and file paths are stripped before anything is sent." },
      { title: "Detect", text: "It works out the stack (for example JavaScript and React) and builds a focused search line." },
      { title: "Search", text: "One server route queries Stack Overflow and GitHub and streams results in as each source answers." },
      { title: "Proof Score", text: "Each result gets a 0 to 100 score, and the fix itself is pulled out of the accepted answer or the best comment." },
    ],
    notes: notes("provenfix", [11, 9, 8]),
  },
  {
    slug: "runway",
    name: "Runway",
    tag: "Students",
    year: "Dec 2026",
    status: "Live",
    summary:
      "A departures board for opportunities: scholarships, hackathons, fellowships and grants, counted down to each deadline so none is missed.",
    lead: "Every opportunity a student can apply for, counted down like a flight departures board.",
    stack: ["HTML, CSS, JavaScript", "Vercel Functions", "Claude API"],
    code: "https://github.com/oyedelemartins480-lab/runway",
    live: "https://runway-tau-bay.vercel.app",
    shot: "/shots/runway.webp",
    problemTitle: "Opportunities are scattered and deadlines slip by.",
    problem:
      "Students in Africa find scholarships and hackathons across WhatsApp groups, newsletters and X, then miss the deadline. Runway keeps them in one place, shows what closes next, and tracks each application to the end.",
    howTitle: "See it, track it, submit it.",
    how: [
      { title: "Radar", text: "A departures board of everything closing in the next 45 days, soonest first." },
      { title: "Explore", text: "Search and filter the full feed by category, with an expected-cycles list for programmes not open yet." },
      { title: "Pipeline", text: "Six stages from Saved to Won, with a checklist and notes for every application." },
      { title: "AI help", text: "Paste a flyer to fill the form, and a fit check that scores you against the requirements." },
    ],
    notes: notes("runway", [7, 8, 6]),
  },
  {
    slug: "problemradar",
    name: "ProblemRadar",
    tag: "AI research",
    year: "Dec 2026",
    status: "Live",
    summary:
      "Reads about 40 sources every morning and turns them into a ranked board of real, buildable problems, each with a one-page brief.",
    lead: "Global signal, local gap: real problems worth building for, ranked every morning.",
    stack: ["Python 3.12", "Claude Haiku", "GitHub Actions", "Next.js static site"],
    code: "https://github.com/oyedelemartins480-lab/problemradar",
    live: "https://oyedelemartins480-lab.github.io/problemradar",
    shot: "/shots/problemradar.webp",
    problemTitle: "Picking problems from whatever you happened to read.",
    problem:
      "Founders and builders pick problems from the last article they saw. ProblemRadar reads investors, AI labs, engineering blogs, African tech press and regulators every day, and ranks what it finds with an explainable score.",
    howTitle: "From 40 sources to one ranked board.",
    how: [
      { title: "Collect", text: "A free GitHub runner pulls new posts every morning; each source fails on its own without breaking the run." },
      { title: "Extract", text: "Claude reads each item into a strict JSON schema, validated before anything is saved." },
      { title: "Group and score", text: "Similar problems are grouped, and each group gets a score you can see the reasons for." },
      { title: "Publish", text: "The board ships as a static site, flagging problems with a global signal and a local gap." },
    ],
    notes: notes("problemradar", [10, 10, 7]),
  },
  {
    slug: "checkam",
    name: "Checkam",
    tag: "Security",
    year: "Dec 2026",
    status: "Live",
    summary:
      "Paste a link or a whole SMS or WhatsApp message and Checkam tells you if it's a scam, and why, in English or Pidgin.",
    lead: "Before you click, check am.",
    stack: ["Next.js 16", "FastAPI", "scikit-learn", "Postgres"],
    code: "https://github.com/oyedelemartins480-lab/checkam",
    live: "https://checkam.wmars.live",
    shot: "/shots/checkam.webp",
    problemTitle: "Scam links are everywhere.",
    problem:
      "Fake bank alerts, BVN and OTP theft, fake grants and loan offers land on Nigerian phones every day. Most people can't tell which links are safe, and the people who can are tired of checking for everyone else.",
    howTitle: "Four checks, one verdict.",
    how: [
      { title: "Scam lists", text: "Every link in the message is checked against known phishing and malware lists." },
      { title: "Warning signs", text: "Rules for look-alike domains, odd endings, hidden redirects and shortened links." },
      { title: "ML model", text: "Gradient-boosted trees score the link's features in milliseconds." },
      { title: "Plain verdict", text: "Safe, Suspicious or Dangerous, the scam type and what to do now, readable aloud." },
    ],
    notes: notes("checkam", [12, 11, 6]),
  },
  {
    slug: "byte",
    name: "Byte",
    tag: "Productivity",
    year: "Nov 2026",
    status: "Live",
    summary:
      "Team chat for your laptop with lock-in sessions: everyone drops a goal, checks in on a timer and gets an AI recap at the end.",
    lead: "WhatsApp is where you talk. Byte is where you lock in.",
    stack: ["Next.js 16", "React 19", "Supabase", "LiveKit", "OpenRouter"],
    code: "https://github.com/oyedelemartins480-lab/byte",
    live: "https://byte-lac.vercel.app",
    shot: "/shots/byte.webp",
    problemTitle: "Project chats live on the most distracting app you own.",
    problem:
      "Student teams plan projects on WhatsApp, so every project update becomes a reason to pick up the phone. Byte moves team work to the laptop and makes working together the point.",
    howTitle: "Chat that keeps you working.",
    how: [
      { title: "Rooms", text: "Team rooms for chat, files and quick voice, built for the laptop." },
      { title: "Lock-in sessions", text: "Join a timed session, drop your goal and check in every hour with progress." },
      { title: "AI recap", text: "When time is up, an AI recap sums up what everyone got done." },
      { title: "Focus score", text: "A light score that rewards showing up and finishing what you set out to do." },
    ],
    notes: notes("byte", [9, 11, 10]),
  },
  {
    slug: "ulsu",
    name: "ULSU Attendance",
    tag: "Civic tech",
    year: "Nov 2026",
    status: "Live, in use",
    summary:
      "Attendance for ULSU Parliament: single-use paper codes, a live roster, admin dashboards and Excel exports, in any phone browser.",
    lead: "Attendance at every sitting, proven by a slip of paper and checked by the database.",
    stack: ["React 18", "Vite", "Supabase Postgres", "Vercel"],
    shot: "/shots/ulsu.webp",
    problemTitle: "Paper attendance doesn't hold up.",
    problem:
      "Sign-in sheets get lost, people sign for friends who aren't there, and nobody adds up the totals. The committee needed attendance that can't be faked and numbers it can act on, for free.",
    howTitle: "Codes, check-in, numbers.",
    how: [
      { title: "Codes", text: "Admins print single-use 7-digit codes for each sitting and hand one slip to each member." },
      { title: "Check-in", text: "The database checks the code, the open window and the member in one locked transaction." },
      { title: "Dashboard", text: "Attendance rates, a live roster, and a list of members who missed two sittings in a row." },
      { title: "Export", text: "One Excel workbook with members, meetings and a member-by-meeting grid." },
    ],
    notes: notes("ulsu", [6, 6, 5]),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
