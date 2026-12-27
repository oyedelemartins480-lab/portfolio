"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { THEME } from "@/data/theme";
import { LINKS } from "@/data/site";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/writing" },
  { label: "CV", href: "/cv" },
];

const active = (path: string, href: string) => !href.includes("#") && (path === href || path.startsWith(href + "/"));

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const project = path.startsWith("/work/") ? THEME[path.split("/")[2]] : undefined;
  const top = path === "/" ? "#ffffff" : project?.ink ?? "var(--ink)";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    document.documentElement.classList.add("menu-lock");
    return () => { window.removeEventListener("keydown", key); document.documentElement.classList.remove("menu-lock"); };
  }, [open]);

  return (
    <header className={`top${scrolled ? " solid" : ""}${open ? " open" : ""}`} style={{ "--top": top } as React.CSSProperties}>
      <div className="bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/img/avatar.webp" alt="" width={40} height={40} />
          <span>Martins Oyedele</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(path, n.href) ? "page" : undefined}>{n.label}</Link>
          ))}
          <Link href="/#contact" className="nav-cta">Hire me</Link>
        </nav>
        <button type="button" className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <i /><i />
        </button>
      </div>
      <div id="menu" className="menu" inert={!open}>
        <nav aria-label="Menu">
          {[{ label: "Home", href: "/" }, ...NAV].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={(n.href === "/" ? path === "/" : active(path, n.href)) ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="row">
          <Link href="/#contact" className="btn btn-dark" onClick={() => setOpen(false)}>Hire me</Link>
          <a href={LINKS.cv} className="btn btn-outline" onClick={() => setOpen(false)}>Download CV</a>
        </div>
      </div>
    </header>
  );
}
