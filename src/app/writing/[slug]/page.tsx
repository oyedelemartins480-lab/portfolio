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
  return { title: p.title, description: p.summary, authors: [{ name: "Martins Oyedele" }], alternates: { canonical: `/writing/${p.slug}` }, openGraph: { type: "article", url: `/writing/${p.slug}`, title: p.title, description: p.summary, authors: ["Martins Oyedele"], images: ["/share.jpg"] } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const i = posts.findIndex((p) => p.slug === slug);
  const next = posts[(i + 1) % posts.length];
  const project = post.project ? getProject(post.project) : undefined;

  return (
    <article className="wrap page article">
      <h1>{post.title}</h1>
      <p className="page-lead">{post.summary}</p>
      <div className="byline">
        <img src="/img/avatar.webp" alt="" width={48} height={48} />
        <div><b>Martins Oyedele</b>{post.date}, {post.read} read</div>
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
        <div className="row" style={{ marginTop: 40 }}>
          <Link href={`/work/${project.slug}`} className="btn btn-dark">See how {project.name} works</Link>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-outline">Open {project.name}</a>}
        </div>
      )}
      <ul className="posts">
        <li>
          <Link href={`/writing/${next.slug}`} style={{ gridTemplateColumns: "1fr" }}>
            <span className="post-m">Read next</span>
            <span className="post-t">{next.title}</span>
          </Link>
        </li>
      </ul>
    </article>
  );
}
