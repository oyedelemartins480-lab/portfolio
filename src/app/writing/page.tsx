import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on what Martins Oyedele is building, breaking and learning: backend, security and shipping as a student in Lagos.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <section className="section" style={{ paddingTop: 72 }}>
      <div className="blob" style={{ width: 380, height: 380, right: -160, top: -40, background: "#dcdcd8" }} />
      <div className="wrap" style={{ position: "relative", maxWidth: 1080 }}>
        <p className="label">/ Writing /</p>
        <h1 className="h-xl">Building in public.</h1>
        <p className="lede" style={{ margin: "20px 0 40px" }}>
          Notes on what I&apos;m building, breaking and learning: backend, security and shipping as a student in Lagos.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {posts.map((p) => (
            <Link key={p.slug} href={`/writing/${p.slug}`} className="card post-row">
              <span style={{ font: "500 13px var(--mono)", color: "var(--subtle)", flex: "0 0 120px" }}>{p.tag.toUpperCase()}</span>
              <span style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 6 }}>
                <span className="post-title">{p.title}</span>
                <span style={{ fontSize: 16, lineHeight: 1.5, color: "var(--muted)" }}>{p.summary}</span>
              </span>
              <span style={{ font: "500 13px var(--mono)", color: "var(--subtle)" }}>{p.date} · {p.read}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
