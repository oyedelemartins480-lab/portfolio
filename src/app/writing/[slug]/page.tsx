import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/posts";
import { getProject } from "@/data/projects";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, authors: [{ name: "Martins Oyedele" }], alternates: { canonical: `/writing/${p.slug}` }, openGraph: { type: "article", url: `/writing/${p.slug}`, title: p.title, description: p.summary, authors: ["Martins Oyedele"], images: ["/og.png"] } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const i = posts.findIndex((p) => p.slug === slug);
  const next = posts[(i + 1) % posts.length];
  const project = post.project ? getProject(post.project) : undefined;

  return (
    <>
      <article className="wrap" style={{ position: "relative", maxWidth: 760, paddingTop: 56, paddingBottom: 40 }}>
        <div className="blob" style={{ width: 340, height: 340, right: -220, top: -20, background: "#dcdcd8" }} />
        <Link href="/writing" style={{ position: "relative", font: "600 15px var(--body)", padding: "12px 0", display: "inline-block", textDecoration: "none" }}>
          ← All posts
        </Link>
        <p className="label" style={{ position: "relative", margin: "20px 0 14px" }}>{post.tag} · {post.date} · {post.read} read</p>
        <h1 style={{ position: "relative", margin: "0 0 20px", font: "900 clamp(36px, 5.4vw, 64px)/1.02 var(--display)", letterSpacing: "-0.025em" }}>{post.title}</h1>
        <p style={{ position: "relative", margin: "0 0 36px", font: "500 clamp(18px, 2vw, 21px)/1.5 var(--body)", color: "var(--muted)" }}>{post.summary}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", marginBottom: 40 }}>
          <img src="/img/avatar.webp" alt="" width={44} height={44} style={{ borderRadius: 9999, objectFit: "cover" }} />
          <div>
            <div style={{ font: "800 16px var(--display)" }}>Martins Oyedele</div>
            <div style={{ fontSize: 14, color: "var(--muted)" }}>Backend engineer · CS at UNILAG</div>
          </div>
        </div>
        <div className="prose">
          {post.body.map((b, k) => {
            if (b.t === "h") return <h2 key={k}>{b.text}</h2>;
            if (b.t === "quote") return <blockquote key={k}>{b.text}</blockquote>;
            if (b.t === "ul") return <ul key={k}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
            return <p key={k}>{b.text}</p>;
          })}
        </div>
        {project && (
          <p style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12 }}>
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-p">Try {project.name} ↗</a>}
            <Link href={`/work/${project.slug}`} className={project.live ? "btn btn-s" : "btn btn-p"}>See {project.name} and its notes →</Link>
          </p>
        )}
      </article>
      <section className="wrap" style={{ maxWidth: 760, paddingBottom: 72 }}>
        <Link href={`/writing/${next.slug}`} className="card" style={{ display: "flex", flexDirection: "column", gap: 10, borderRadius: 24, padding: 28 }}>
          <span className="label" style={{ margin: 0 }}>Next post</span>
          <span style={{ font: "800 clamp(22px, 2.6vw, 28px)/1.25 var(--display)" }}>{next.title} →</span>
        </Link>
      </section>
    </>
  );
}
