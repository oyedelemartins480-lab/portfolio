import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { LINKS, SITE_URL } from "@/data/site";
import "@fontsource-variable/nunito/wght.css";
import "@fontsource-variable/inter-tight/wght.css";
import "./globals.css";

const DESCRIPTION =
  "Martins Oyedele (MARS), also written Oyedele Martins, is a backend engineer and Computer Science student at the University of Lagos, building fintech, security and civic tools in Lagos, Nigeria. Open to internships from June 2027.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Martins Oyedele (MARS) · Backend engineer in Lagos", template: "%s · Martins Oyedele" },
  description: DESCRIPTION,
  applicationName: "MARS · Martins Oyedele",
  authors: [{ name: "Martins Oyedele", url: SITE_URL }],
  creator: "Martins Oyedele",
  keywords: ["Martins Oyedele", "Oyedele Martins", "Oyedele Martins Samuel", "MARS", "wmars", "backend engineer Lagos", "UNILAG computer science", "fintech", "Checkam", "ProblemRadar", "Billam"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "MARS · Martins Oyedele",
    title: "Martins Oyedele (MARS) · Backend engineer in Lagos",
    description: "Backend engineer building fintech, security and civic tools in Lagos. Projects, notes and writing. Open to internships.",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Martins Oyedele, backend engineer in Lagos, beside the MARS logo in chrome" }],
    locale: "en_NG",
    firstName: "Martins",
    lastName: "Oyedele",
    username: "martinsoyedele",
  },
  twitter: {
    card: "summary_large_image",
    site: "@martinsoyedele_",
    creator: "@martinsoyedele_",
    title: "Martins Oyedele (MARS) · Backend engineer in Lagos",
    description: "Backend engineer building fintech, security and civic tools in Lagos. Open to internships.",
    images: ["/share.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

// Structured data: tells Google that this site, GitHub, LinkedIn, Instagram and X are one person.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Martins Oyedele",
      alternateName: ["Oyedele Martins", "Oyedele Martins Samuel", "MARS", "Martins Oyedele (MARS)"],
      givenName: "Martins",
      familyName: "Oyedele",
      url: SITE_URL,
      image: `${SITE_URL}/img/avatar.webp`,
      email: `mailto:${LINKS.email}`,
      jobTitle: "Backend engineer (student)",
      description: DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      affiliation: { "@type": "CollegeOrUniversity", name: "University of Lagos", sameAs: "https://unilag.edu.ng" },
      knowsAbout: ["Backend engineering", "Python", "Django", "FastAPI", "Next.js", "PostgreSQL", "Fintech", "Security", "System design"],
      sameAs: [LINKS.github, LINKS.linkedin, LINKS.instagram, LINKS.x],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "MARS · Martins Oyedele",
      alternateName: ["MARS", "wmars", "Martins Oyedele portfolio"],
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: "Martins Oyedele (MARS)",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

/*
 * Skips the intro on any key, click, tap or scroll. It runs in the head so it works from
 * the first frame, before React has loaded. Browser shortcuts (Ctrl, Alt, Cmd) are left alone.
 */
const INTRO_SKIP = `(function(){
var r=document.documentElement,c=r.classList,ev=['keydown','pointerdown','wheel','touchmove'];
if(c.contains('intro-seen'))return;
function off(){ev.forEach(function(n){removeEventListener(n,go,true)})}
function go(e){
if(c.contains('intro-done'))return off();
if(e.type==='keydown'){
if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Shift')return;
if(e.key!=='Tab')e.preventDefault();
}
off();c.add('intro-skip','intro-done');c.remove('intro-lock');
dispatchEvent(new Event('introskip'));
}
ev.forEach(function(n){addEventListener(n,go,{capture:true,passive:n!=='keydown'})});
})();`;

export const viewport: Viewport = { themeColor: "#0c0e10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}" +
              INTRO_SKIP,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      </head>
      <body id="top">
        <Loader />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
