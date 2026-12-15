export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  tag: string;
  date: string;
  read: string;
  project?: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-checkam-decides",
    title: "How Checkam decides if a link is a scam",
    summary: "Scam lists, warning-sign rules, a small ML model and plain-language advice, and why one check is never enough.",
    tag: "Security",
    date: "Dec 2026",
    read: "5 min",
    project: "checkam",
    body: [
      { t: "p", text: "If you own a phone in Nigeria, you have seen them. “Your account has been restricted, click here to verify.” A “free data” link dropped in a WhatsApp group. A message from a bank that is not your bank. Most people cannot tell which links are safe, and the few who can are tired of checking for everyone else." },
      { t: "p", text: "That is why I built Checkam. You paste a link or a whole message, and it tells you whether it is a scam and why, in English or Pidgin." },
      { t: "h", text: "One check is never enough" },
      { t: "p", text: "My first instinct was to look the link up in a list of known bad sites. That works until it doesn’t. Lists only know about scams someone has already reported. A domain registered this morning is on nobody’s list yet, and that is exactly the kind of link scammers send." },
      { t: "p", text: "Every method has a blind spot like that. Rules catch new tricks but sometimes flag honest links. A machine learning model spots patterns a person would miss, but it gives you a number, not a reason. So Checkam runs several layers and combines what they find into one verdict: Safe, Suspicious or Dangerous." },
      { t: "h", text: "The layers" },
      { t: "ul", items: [
        "Scam lists. Every link in the message is checked against known phishing and malware lists. Fast, and very reliable when it hits.",
        "Warning-sign rules. Look-alike domains that swap one letter, unusual domain endings, link shorteners that hide where you are really going.",
        "A small ML model. Gradient-boosted trees score the link’s features in milliseconds, including patterns I never wrote a rule for.",
        "Scam-language rules. The message itself is read for the language scams use: urgency, BVN and OTP requests, too-good-to-be-true offers.",
      ] },
      { t: "quote", text: "A verdict without a reason doesn’t help anyone. The explanation is the part people actually read." },
      { t: "h", text: "Built for the least confident person in the family" },
      { t: "p", text: "The verdict screen shows one colour, one big word and one plain sentence. No scores. “Go back” is the biggest button; “Open anyway” is small and grey and asks you to confirm. Everything works in English and Nigerian Pidgin, and a “Read it to me” button reads the result aloud for people who struggle with small text." },
      { t: "p", text: "Once installed on Android, Checkam appears in the share menu, so a suspicious WhatsApp message can be checked without copying anything. After a bad result, one tap opens WhatsApp with a ready-made warning for your family group." },
      { t: "h", text: "How it’s built" },
      { t: "p", text: "The website is Next.js and the engine is a FastAPI service in Python, so the ML model and the rules live in one language. The engine has no web framework inside it, which means the same checks can later power a WhatsApp bot, a Telegram bot or an Android app. Partners can call it through a public API." },
      { t: "h", text: "What’s next" },
      { t: "p", text: "Checkam is live at checkam.wmars.live, and it is open source. Next up is a voice mode for scam calls and read-aloud in Yoruba, Igbo and Hausa. The algorithm, implementation and navigation notes are on the project page if you want to see exactly how a link gets scored." },
    ],
  },
  {
    slug: "attendance-app-my-committee-uses",
    title: "Building an attendance app my committee actually uses",
    summary: "Single-use paper codes, a check-in the database enforces, and dashboards for ULSU Parliament. What worked and what I changed.",
    tag: "Civic tech",
    date: "Dec 2026",
    read: "5 min",
    project: "ulsu",
    body: [
      { t: "p", text: "In November I became co-head of the Ethics and Internal Affairs Committee in the ULSU Parliament. One of our jobs sounds simple and is annoying to do: keep track of who actually shows up." },
      { t: "p", text: "Parliament has about seventy members. Attendance on paper meant someone signing for a friend, sheets getting lost, and nobody ever adding up the totals. So I built an app for it." },
      { t: "h", text: "Rule one: it had to be free" },
      { t: "p", text: "A student parliament should not pay for software to take attendance. The app runs on free tiers: React in the browser, Supabase for login and the database, and Vercel for hosting. There is no server of my own to maintain." },
      { t: "h", text: "The check-in problem" },
      { t: "p", text: "My first idea was a pool of codes printed once and reused. The problem is obvious once you say it out loud: reusable codes get shared, photographed and sent to people who are not in the room." },
      { t: "p", text: "So each sitting gets its own single-use 7-digit codes, printed as slips and handed out at the door. A code works once, only while check-in is open. If you are not in the room, you don’t get a slip." },
      { t: "quote", text: "The best security feature was not a feature. It was making the honest path the easiest one." },
      { t: "h", text: "Let the database decide" },
      { t: "p", text: "The browser is never trusted. Members cannot write “present” for themselves; the only way in is one database function that checks everything in a single transaction: are you approved, are you locked out, does the code exist, is it unused, is the window still open. The code row is locked while it runs, so if two people type the same code at the same instant, only one gets in." },
      { t: "p", text: "Five wrong codes in ten minutes locks check-in for that member, and the window is checked against the server’s clock, so changing your phone’s time does nothing." },
      { t: "h", text: "What admins see" },
      { t: "p", text: "The Speaker, the Clerk, the Chief Whip and the committee heads run sittings from the app. The roster fills in live as people check in. When a meeting closes, everyone without a record is marked absent automatically. The dashboard shows attendance rates, a list of members who missed two sittings in a row, and exports everything to one Excel workbook." },
      { t: "h", text: "Shipping it" },
      { t: "p", text: "The app went live in the middle of November. I cleared the test meetings and we started using it for real." },
      { t: "p", text: "The first real feedback was not about the code at all. The faculty list was wrong: the faculties in the College of Medicine had merged into one body, COMPSSA. A small fix, but a good reminder that real users know things your test data never will." },
      { t: "h", text: "What’s next" },
      { t: "p", text: "Email alerts to admins when someone misses two sittings, dues with receipt uploads and a ledger, and a monthly PDF report. The lesson so far: build the smallest thing that solves the real problem, and put it in front of people quickly." },
    ],
  },
  {
    slug: "why-i-built-problemradar",
    title: "I got tired of checking tech blogs one by one, so I built ProblemRadar",
    summary: "How a daily AI pipeline pulls the problems worth building for out of about 40 sources, for $0 a month in hosting.",
    tag: "AI",
    date: "Dec 2026",
    read: "4 min",
    project: "problemradar",
    body: [
      { t: "p", text: "I have a habit I picked up this year. When I want something worth building, I read what companies themselves say is hard: Y Combinator’s requests for startups, AI lab posts, engineering blogs, African tech press. The problems are right there, written by the people who have them." },
      { t: "p", text: "The habit was good. The process was not. I was opening sites one by one, reading, forgetting half of it, and doing it all again the next week. That is a problem too, so I built something for it." },
      { t: "h", text: "What ProblemRadar does" },
      { t: "p", text: "Every morning it reads about 40 sources, pulls out the problems they describe, groups the ones that are really the same problem, and ranks them with a score you can see the reasons for. Each group gets a one-page brief." },
      { t: "quote", text: "A summary tells you what a post says. I wanted to know what is broken, and who it is broken for." },
      { t: "h", text: "Global signal, local gap" },
      { t: "p", text: "The idea that sets it apart: it flags problems that global investors or AI labs point at, and that African sources show are still unsolved locally. Those are the ones I most want to work on." },
      { t: "h", text: "How it runs for $0 a month" },
      { t: "p", text: "There is no server. A free GitHub Actions runner does the work once a day in Python, the data lives in SQLite in the repo, and the site is static files on GitHub Pages. The only real cost is the AI model, so every answer is cached, briefs are rewritten only when a group changes, and there is a hard cap of $0.50 a day. The API key lives in GitHub secrets, never in the code." },
      { t: "h", text: "Not trusting the model blindly" },
      { t: "p", text: "The model fills a strict JSON schema, validated before anything is saved, and an evaluation set with real labels tells me when a change makes the output worse. Sources break all the time, so each one fails on its own and its health shows on the site." },
      { t: "h", text: "What’s next" },
      { t: "p", text: "More sources and better grouping. If there is a blog you think belongs on the list, send it my way." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
