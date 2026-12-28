import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { LINKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Martins Oyedele, each with downloadable algorithm, implementation and navigation notes.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="wrap page" style={{ paddingBottom: 56 }}>
        <h1 className="big">Work</h1>
        <p className="page-lead">A selection of what I&apos;ve built, newest first. Each one has its own page, with notes on how it works, how it&apos;s built and how to use it. The rest is on <a href={LINKS.github}>GitHub</a>.</p>
      </section>
      <div className="panels">
        {projects.map((p, i) => (
          <article key={p.slug} className="panel">
            <div className="panel-t">
              <div>
                <h2><Link href={`/work/${p.slug}`}>{p.name}</Link></h2>
                <p>{p.summary}</p>
              </div>
              <div className="panel-m">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">Open {p.name}</a>}
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">Read the code</a>}
              </div>
            </div>
            <div className="panel-i">
              {p.shot && <img src={p.shot} alt={`${p.name} screen`} width={1600} height={1000} loading={i ? "lazy" : "eager"} />}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
