import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import Shot from "@/components/Shot";

export const metadata: Metadata = {
  title: "Work",
  description: "Every project Martins Oyedele has shipped, each with downloadable algorithm, implementation and navigation notes.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <section className="section" style={{ paddingTop: 72 }}>
      <div className="blob" style={{ width: 380, height: 380, right: -120, top: -60, background: "#dcdcd8" }} />
      <div className="wrap" style={{ position: "relative" }}>
        <p className="label">/ Work /</p>
        <h1 className="h-xl">All projects.</h1>
        <p className="lede" style={{ margin: "20px 0 48px" }}>
          Newest first. Every project has its own page with algorithm, implementation and navigation notes you can read or download.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: 20 }}>
          {projects.map((p, i) => (
            <article key={p.slug} className="card lift" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <Link href={`/work/${p.slug}`} aria-label={`${p.name} project page`} style={{ display: "block", padding: "10px 10px 0" }}>
                <Shot project={p} radius={20} />
              </Link>
              <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <div className="label" style={{ margin: 0, display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <span>{String(i + 1).padStart(2, "0")} · {p.tag}</span>
                  <span>{p.year}</span>
                </div>
                <h2 style={{ margin: 0, font: "900 clamp(28px, 3vw, 36px)/1 var(--display)", letterSpacing: "-0.02em" }}>{p.name}</h2>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#3e3e42" }}>{p.summary}</p>
                <p style={{ margin: 0, font: "500 13px var(--mono)", color: "var(--muted)" }}>{p.stack.join(" · ")} · {p.status}</p>
                <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: "auto", paddingTop: 8, flexWrap: "wrap" }}>
                  <Link href={`/work/${p.slug}`} className="btn btn-p btn-sm">View project</Link>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" style={{ font: "600 15px var(--body)", padding: "12px 4px" }}>Live app ↗</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer" style={{ font: "600 15px var(--body)", padding: "12px 4px" }}>Code ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
