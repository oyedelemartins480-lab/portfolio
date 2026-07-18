import Link from "next/link";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section style={{ padding: "2rem", maxWidth: "1100px" }}>
      <h2
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontSize: "1.8rem",
          marginBottom: "1.5rem",
        }}
      >
        Featured work
      </h2>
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
    </section>
  );
}