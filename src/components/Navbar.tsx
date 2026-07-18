"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import NavPill from "./NavPill";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.25rem 2rem",
        background: "var(--glass-fill)",
        borderBottom: "1px solid var(--glass-border)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontWeight: 700,
          fontSize: "1.1rem",
          color: "var(--color-bone)",
          textDecoration: "none",
        }}
      >
        Martins
      </Link>

      <nav style={{ display: "flex", gap: "0.6rem" }}>
        {navLinks.map((link) => (
          <NavPill
            key={link.href}
            href={link.href}
            label={link.label}
            isActive={pathname === link.href}
          />
        ))}
      </nav>
    </header>
  );
}