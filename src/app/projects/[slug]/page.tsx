import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "800px" }}>
      <p
        style={{
          fontFamily: "var(--font-mono), monospace",
          color: "var(--color-teal)",
          fontSize: "0.85rem",
          marginBottom: "0.75rem",
        }}
      >
        {project.tags.join(" · ")}
      </p>

      <h1
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontSize: "2.5rem",
          marginBottom: "1rem",
        }}
      >
        {project.name}
      </h1>

      <p style={{ fontSize: "1.1rem", opacity: 0.8, marginBottom: "2.5rem" }}>
        {project.tagline}
      </p>

      <Section title="The problem" text={project.problem} />
      <Section title="What I built / my role" text={project.role} />

      <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.2rem", marginBottom: "0.75rem" }}>
        Stack
      </h3>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
        {project.stack.map((item) => (
          <span
            key={item}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              padding: "0.3rem 0.7rem",
              borderRadius: "999px",
              border: "1px solid var(--glass-border)",
              color: "var(--color-violet)",
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <Section title="Outcome" text={project.outcome} />

      <Link
        href="/projects"
        style={{
          display: "inline-block",
          marginTop: "2rem",
          color: "var(--color-teal)",
          textDecoration: "none",
        }}
      >
        ← Back to all projects
      </Link>
    </main>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <div style={{ marginBottom: "2.5rem" }}>
      <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.2rem", marginBottom: "0.75rem" }}>
        {title}
      </h3>
      <p style={{ opacity: 0.85, lineHeight: 1.7 }}>{text}</p>
    </div>
  );
}