import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { THEME } from "@/data/theme";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: { absolute: `${p.name}, a project by Martins Oyedele` }, description: p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: { url: `/work/${p.slug}`, title: `${p.name} · Martins Oyedele`, description: p.summary, images: [p.shot ?? "/og.jpg"] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.findIndex((x) => x.slug === slug) + 1) % projects.length];
  const color = (s: string) => ({ "--pc": THEME[s].bg, "--pi": THEME[s].ink }) as React.CSSProperties;

  return (
    <div style={color(slug)}>
      <section className={`case${p.name.length > 9 ? " long" : ""}`}>
        <div className="wrap">
          <h1>{p.name}</h1>
          <div className="case-row">
            <p>{p.lead}</p>
            <div className="row">
              {p.live && <a className="btn btn-flood" href={p.live} target="_blank" rel="noreferrer">Open {p.name}</a>}
              {p.code && <a className={`btn ${p.live ? "btn-line" : "btn-flood"}`} href={p.code} target="_blank" rel="noreferrer">Read the code</a>}
              <a className="btn btn-line" href="#notes">Read the notes</a>
            </div>
          </div>
        </div>
      </section>
      {p.shot && <div className="wrap case-shot"><img src={p.shot} alt={`${p.name} screen`} width={1600} height={1000} fetchPriority="high" /></div>}

      <section className="wrap case-b two">
        <h2 className="mid">{p.problemTitle}</h2>
        <p>{p.problem}</p>
        <dl className="facts">
          <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Shipped</dt><dd>{p.year}</dd></div>
        </dl>
      </section>

      <section className="wrap case-b">
        <h2 className="mid">{p.howTitle}</h2>
        <ol className="steps">
          {p.how.map((h) => <li key={h.title}><h3>{h.title}</h3><p>{h.text}</p></li>)}
        </ol>
      </section>

      <section id="notes" className="wrap case-b" style={{ scrollMarginTop: 20 }}>
        <h2 className="mid">The working, in full</h2>
        <ul className="docs">
          {p.notes.map((n) => (
            <li key={n.kind}>
              <a className="cover" href={n.file} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} ${n.kind.toLowerCase()}`}>
                <img src={n.file.replace("/notes/", "/covers/").replace(".pdf", ".webp")} alt="" loading="lazy" width={420} height={595} />
              </a>
              <h3>{n.title}</h3>
              <p>{n.blurb} {n.pages} pages.</p>
              <a href={n.file} target="_blank" rel="noreferrer">Read online</a>
              <a href={n.file} download={`${p.name} ${n.kind}.pdf`}>Download PDF</a>
            </li>
          ))}
        </ul>
        {p.code && <p style={{ marginTop: 40 }}>Want to run it yourself? The <a href={p.code} target="_blank" rel="noreferrer">README on GitHub</a> has the setup steps.</p>}
      </section>

      <Link href={`/work/${next.slug}`} className="next" style={color(next.slug)}>
        <div className="wrap">Next product<span>{next.name}</span></div>
      </Link>
    </div>
  );
}
