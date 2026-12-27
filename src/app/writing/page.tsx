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
    <section className="wrap page">
      <h1 className="big">Writing</h1>
      <p className="page-lead">What I&apos;m building, breaking and learning: backend, security and shipping as a student in Lagos.</p>
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/writing/${p.slug}`}>
              <span className="post-t">{p.title}</span>
              <span className="post-s">{p.summary}</span>
              <span className="post-m">{p.read} read</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
