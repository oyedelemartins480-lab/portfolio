"use client";

import { useRef, useState } from "react";

type ProjectCardProps = {
  name: string;
  tagline: string;
  tags: string[];
};

export default function ProjectCard({ name, tagline, tags }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  
  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 8 });
    setGlow({ x: px * 100 + 50, y: py * 100 + 50 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: "var(--glass-fill)",
        border: "1px solid var(--glass-border)",
        borderRadius: "16px",
        padding: "1.5rem",
        backdropFilter: "blur(12px)",
        transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
        position: "relative",
      overflow: "hidden",
      }}
    >
        <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "16px",
        background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(124,92,255,0.15), transparent 60%)`,
        pointerEvents: "none",
      }}
    />
      <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.3rem", marginBottom: "0.5rem" }}>
        {name}
      </h3>
      <p style={{ opacity: 0.75, marginBottom: "1rem", fontSize: "0.95rem" }}>{tagline}</p>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.75rem",
              padding: "0.25rem 0.6rem",
              borderRadius: "999px",
              border: "1px solid var(--glass-border)",
              color: "var(--color-violet)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}