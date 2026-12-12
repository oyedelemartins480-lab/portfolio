import type { Project } from "@/data/projects";

/** A project screenshot, or a drawn terminal placeholder when there is none yet. */
export default function Shot({ project, radius = 28, priority = false }: { project: Pick<Project, "name" | "shot" | "lead">; radius?: number; priority?: boolean }) {
  if (project.shot) {
    return (
      <div className="shot" style={{ borderRadius: radius }}>
        <img src={project.shot} alt={`${project.name} screenshot`} width={1600} height={1000} loading={priority ? "eager" : "lazy"} style={{ aspectRatio: "16 / 10", objectFit: "cover", objectPosition: "top" }} />
      </div>
    );
  }
  return (
    <div className="shot" style={{ borderRadius: radius }}>
      <div className="shot-ph" style={{ aspectRatio: "16 / 10", flexDirection: "column", gap: 14, padding: 24, textAlign: "center" }}>
        <div style={{ display: "flex", gap: 6, alignSelf: "flex-start" }} aria-hidden="true">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 10, height: 10, borderRadius: 9999, background: c }} />)}
        </div>
        <span style={{ font: "900 clamp(28px, 4vw, 44px) var(--display)", color: "#f4f4f2", letterSpacing: "-0.02em" }}>{project.name}</span>
        <span style={{ color: "#a8a8a4", maxWidth: 420, lineHeight: 1.5 }}>$ {project.lead}</span>
      </div>
    </div>
  );
}
