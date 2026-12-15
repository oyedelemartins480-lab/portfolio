import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import Shot from "@/components/Shot";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: { absolute: `${p.name}, a project by Martins Oyedele` }, description: p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: { url: `/work/${p.slug}`, title: `${p.name} · Martins Oyedele`, description: p.summary, images: [p.shot ?? "/og.png"] } };
}

const DocIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0e0e0f" strokeWidth="1.8" aria-hidden="true">
    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);
const DownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <section className="wrap" style={{ position: "relative", paddingTop: 40 }}>
        <div className="blob" style={{ width: 420, height: 420, right: -140, top: -40, background: "#dcdcd8" }} />
        <div className="blob b2" style={{ width: 260, height: 260, left: -120, top: 220, background: "#e2e2de" }} />
        <nav aria-label="Breadcrumb" style={{ position: "relative", font: "500 14px var(--body)", color: "var(--muted)", display: "flex", gap: 8 }}>
          <Link href="/work" style={{ padding: "12px 0" }}>Work</Link>
          <span style={{ padding: "12px 0" }} aria-hidden="true">/</span>
          <span style={{ padding: "12px 0", color: "var(--ink)" }} aria-current="page">{p.name}</span>
        </nav>
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginTop: 12 }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <p className="label">{String(idx + 1).padStart(2, "0")} · {p.tag}</p>
            <h1 style={{ margin: 0, font: "900 clamp(48px, 9vw, 140px)/0.92 var(--display)", letterSpacing: "-0.03em" }}>{p.name}</h1>
            <p style={{ margin: "22px 0 0", font: "500 clamp(18px, 2vw, 23px)/1.45 var(--body)", maxWidth: 680 }}>{p.lead}</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {p.live && <a className="btn btn-p" href={p.live} target="_blank" rel="noreferrer">Open live app ↗</a>}
            {p.code && <a className={p.live ? "btn btn-s" : "btn btn-p"} href={p.code} target="_blank" rel="noreferrer">View code ↗</a>}
            <a className="btn btn-s" href="#notes">Notes ↓</a>
          </div>
        </div>
        <div className="meta-row" style={{ position: "relative" }}>
          <div><span>YEAR</span><span>{p.year}</span></div>
          <div><span>STATUS</span><span>{p.status}</span></div>
          <div style={{ flex: "1 1 260px" }}><span>STACK</span><span>{p.stack.join(" · ")}</span></div>
        </div>
        <div style={{ position: "relative", marginTop: 36 }}>
          <Shot project={p} priority />
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 88, display: "flex", flexWrap: "wrap", gap: "24px 64px" }}>
        <div style={{ flex: "1 1 300px" }}>
          <p className="label">The problem</p>
          <h2 className="h-md">{p.problemTitle}</h2>
        </div>
        <p style={{ flex: "2 1 480px", margin: 0, fontSize: 18, lineHeight: 1.65, color: "#3e3e42" }}>{p.problem}</p>
      </section>

      <section className="wrap" style={{ paddingTop: 88 }}>
        <p className="label">How it works</p>
        <h2 className="h-md" style={{ marginBottom: 28 }}>{p.howTitle}</h2>
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 16 }}>
          {p.how.map((h, i) => (
            <div key={h.title} className="card lift" style={{ borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="num">{i + 1}</span>
              <h3 style={{ margin: 0, font: "800 20px var(--display)" }}>{h.title}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#3e3e42" }}>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="notes" className="wrap" style={{ paddingTop: 88, scrollMarginTop: 90 }}>
        <p className="label">Docs &amp; downloads</p>
        <h2 className="h-md" style={{ marginBottom: 28 }}>Read how it&apos;s done.</h2>
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: 16 }}>
          {p.notes.map((n) => (
            <div key={n.kind} className="card lift" style={{ borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="label" style={{ margin: 0 }}>{n.kind}</span>
                <span className="doc-icon"><DocIcon /></span>
              </div>
              <h3 style={{ margin: 0, font: "800 22px/1.2 var(--display)" }}>{n.title}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#3e3e42" }}>{n.blurb}</p>
              <div style={{ display: "flex", gap: 10, marginTop: "auto", paddingTop: 6, flexWrap: "wrap" }}>
                <a className="btn btn-p btn-sm" href={n.file} download={`${p.name} ${n.kind}.pdf`}><DownIcon />Download PDF</a>
                <a className="btn btn-s btn-sm" href={n.file} target="_blank" rel="noreferrer">Read online</a>
              </div>
              <span style={{ font: "400 12px var(--mono)", color: "var(--subtle)" }}>PDF · {n.pages} pages · Dec 2026</span>
            </div>
          ))}
          {p.code && (
            <div className="card lift" style={{ borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="label" style={{ margin: 0 }}>Setup guide</span>
              <h3 style={{ margin: 0, font: "800 22px/1.2 var(--display)" }}>Run it yourself</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#3e3e42" }}>Clone the repo and follow the README to install, set environment variables and run it locally.</p>
              <div style={{ marginTop: "auto", paddingTop: 6 }}>
                <a className="btn btn-s btn-sm" href={p.code} target="_blank" rel="noreferrer">README on GitHub ↗</a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <Link href={`/work/${next.slug}`} className="card" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", background: "var(--ink)", color: "var(--bg)", borderColor: "var(--ink)", padding: "clamp(24px, 4vw, 40px)" }}>
          <span className="label light" style={{ margin: 0 }}>Next project</span>
          <span style={{ font: "900 clamp(28px, 4vw, 48px) var(--display)", letterSpacing: "-0.02em" }}>{next.name} →</span>
        </Link>
      </section>
    </>
  );
}
