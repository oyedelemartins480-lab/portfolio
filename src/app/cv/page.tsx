import type { Metadata } from "next";
import { cv, type CvEntry } from "@/data/cv";
import { LINKS } from "@/data/site";
import CopyLink from "@/components/CopyLink";

export const metadata: Metadata = {
  title: "CV",
  description: "CV of Martins Oyedele, backend engineer and Computer Science student at the University of Lagos.",
  alternates: { canonical: "/cv" },
};

function Entry({ e }: { e: CvEntry }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div className="cv-row">
        <span>
          <strong>{e.href ? <a href={e.href}>{e.title}</a> : e.title}</strong>
          {e.sub && <span className="cv-sub"> · {e.sub}</span>}
        </span>
        <span className="m">{e.meta}</span>
      </div>
      {e.bullets && (
        <ul>
          {e.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
    </div>
  );
}

export default function CvPage() {
  const c = cv.contact;
  return (
    <section className="wrap page" style={{ maxWidth: 1020 }}>
      <div className="no-print" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40 }}>
        <h1 className="big">CV</h1>
        <div className="row">
          <a className="btn btn-dark" href={LINKS.cv} download="Martins Oyedele CV.pdf">Download PDF</a>
          <CopyLink />
        </div>
      </div>

      <div className="cv-sheet" style={{ position: "relative" }}>
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12, borderBottom: "2px solid var(--ink)", paddingBottom: 10 }}>
          <div>
            <h2 style={{ margin: 0, padding: 0, border: 0, font: "700 clamp(26px, 4vw, 34px)/1 var(--body)", letterSpacing: "0.02em", textTransform: "none" }}>{cv.name}</h2>
            <div style={{ marginTop: 6, color: "#3e3e42" }}>{cv.role}</div>
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.6, color: "#2a2a2e" }}>
            {c.location} · {c.phone}
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            <a href={LINKS.linkedin}>{c.linkedin}</a> · <a href={LINKS.github}>{c.github}</a>
          </div>
        </header>

        <h2>Summary</h2>
        <p style={{ margin: 0 }}>{cv.summary}</p>

        <h2>Education</h2>
        {cv.education.map((e) => <Entry key={e.title} e={e} />)}

        <h2>Projects</h2>
        {cv.projects.map((e) => <Entry key={e.title} e={e} />)}
        <p style={{ margin: 0 }}><strong>Also built:</strong> {cv.alsoBuilt}</p>

        <h2>Leadership</h2>
        {cv.leadership.map((e) => <Entry key={e.title} e={e} />)}

        <h2>Competitions and fellowships</h2>
        <ul>{cv.competitions.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2>Skills</h2>
        {cv.skills.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexWrap: "wrap", gap: "2px 12px", marginBottom: 4 }}>
            <strong style={{ flex: "0 0 120px" }}>{k}</strong>
            <span style={{ flex: "1 1 260px" }}>{v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
