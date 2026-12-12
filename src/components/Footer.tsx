import { LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <img src="/img/mars-logo-dark.webp" alt="MARS" loading="lazy" decoding="async" style={{ height: 30, width: "auto" }} />
      <nav aria-label="Social">
        <a href={LINKS.github}>GitHub</a>
        <a href={LINKS.linkedin}>LinkedIn</a>
        <a href={LINKS.instagram}>Instagram</a>
      </nav>
      <span>© 2026 Martins Oyedele · Built in Lagos</span>
    </footer>
  );
}
