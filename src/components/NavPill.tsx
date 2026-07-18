"use client";

import { useRef, useState } from "react";
import Link from "next/link";

type NavPillProps = {
  href: string;
  label: string;
  isActive: boolean;
};

export default function NavPill({ href, label, isActive }: NavPillProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * 0.3, y: relY * 0.3 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        padding: "0.5rem 1.1rem",
        borderRadius: "999px",
        background: isActive ? "rgba(124, 92, 255, 0.18)" : "var(--glass-fill)",
        border: isActive
          ? "1px solid var(--color-violet)"
          : "1px solid var(--glass-border)",
        color: "var(--color-bone)",
        textDecoration: "none",
        fontSize: "0.9rem",
        display: "inline-block",
        backdropFilter: "blur(8px)",
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: "transform 0.2s ease-out, background 0.2s ease, border-color 0.2s ease",
      }}
    >
      {label}
    </Link>
  );
}