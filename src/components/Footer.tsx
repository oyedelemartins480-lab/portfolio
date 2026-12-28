import Link from "next/link";
import LagosTime from "./LagosTime";
import { projects } from "@/data/projects";
import { LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="foot sheet">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-me">
            <Link href="/" aria-label="Home"><img src="/img/mars-logo.webp" alt="MARS" loading="lazy" decoding="async" width={1400} height={407} /></Link>
            <p>Martins Oyedele. Backend engineer and Computer Science student in Lagos, Nigeria.</p>
            <a className="foot-mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </div>
          <nav aria-labelledby="f-site">
            <h2 id="f-site">Site</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/writing">Writing</Link></li>
              <li><Link href="/cv">CV</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-work">
            <h2 id="f-work">Projects</h2>
            <ul>
              {projects.map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`}>{p.name}</Link></li>)}
              <li><a href={`${LINKS.github}?tab=repositories`}>More on GitHub</a></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-out">
            <h2 id="f-out">Elsewhere</h2>
            <ul>
              <li><a href={LINKS.github} rel="me">GitHub</a></li>
              <li><a href={LINKS.linkedin} rel="me">LinkedIn</a></li>
              <li><a href={LINKS.x} rel="me">X</a></li>
              <li><a href={LINKS.instagram} rel="me">Instagram</a></li>
            </ul>
          </nav>
        </div>
        <div className="foot-bar">
          <p>© 2026 Martins Oyedele</p>
          <p><LagosTime /></p>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
