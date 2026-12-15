import { LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <img src="/img/mars-logo-dark.webp" alt="MARS" loading="lazy" decoding="async" style={{ height: 30, width: "auto" }} />
      <nav aria-label="Social">
        <a href={LINKS.github} rel="me">GitHub</a>
        <a href={LINKS.linkedin} rel="me">LinkedIn</a>
        <a href={LINKS.instagram} rel="me">Instagram</a>
        <a href={LINKS.x} rel="me">X</a>
      </nav>
      <span>© 2026 Martins Oyedele · Built in Lagos</span>
    </footer>
  );
}
