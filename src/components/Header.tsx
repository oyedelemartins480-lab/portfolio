"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/writing" },
  { label: "CV", href: "/cv" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/img/avatar.webp" alt="" width={40} height={40} />
          <span>Martins Oyedele</span>
        </Link>
        <nav className="nav-desk" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="navlink" aria-current={isActive(pathname, n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="badge badge-desk">
          <span className="dot" />
          Open to internships
        </span>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ animationDelay: `${40 + i * 35}ms` }}>
                <Link href={n.href} onClick={() => setOpen(false)} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
                  <span className="mn-i">0{i + 1}</span>
                  <span className="mn-l">{n.label}</span>
                  <svg className="mn-a" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mn-foot">
            <span className="badge"><span className="dot" />Open to internships</span>
            <a href="/martins-oyedele-cv.pdf" className="btn btn-p btn-sm" onClick={() => setOpen(false)}>Download CV</a>
          </div>
        </nav>
      )}
      {open && <div className="mn-scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
    </header>
  );
}
