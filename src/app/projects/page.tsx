import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "1100px" }}>
      <h1
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontSize: "2rem",
          marginBottom: "2rem",
        }}
      >
        Things I&apos;ve built
      </h1>
      <Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {projects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
              <ProjectCard name={p.name} tagline={p.tagline} tags={p.tags} />
            </Link>
          ))}
        </div>
      </Reveal>
    </main>
  );
}