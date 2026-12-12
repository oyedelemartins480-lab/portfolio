import Link from "next/link";
import Curtain from "@/components/Curtain";
import ProjectRing from "@/components/ProjectRing";
import ContactForm from "@/components/ContactForm";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { LINKS } from "@/data/site";

const ring = projects.map(({ slug, name, tag, status, summary, stack, code, live }) => ({ slug, name, tag, status, summary, stack, code, live }));

export default function Home() {
  return (
    <>

      {/* HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="blob" style={{ width: 520, height: 520, left: -180, top: -160, background: "#f2f2ef" }} />
        <div className="blob b2" style={{ width: 420, height: 420, right: -140, bottom: -120, background: "#d4d4d0" }} />
        <div className="hero-stage">
          <h1 id="hero-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", margin: 0 }}>
            Martins Oyedele, MARS: backend engineer
          </h1>

          <span className="hero-deco deco hero-label" style={{ left: "14%", top: 28 }}>/ PORTFOLIO /</span>
          <div className="hero-deco sq" style={{ left: "9%", top: 92, zIndex: 3 }} />
          <img className="hero-deco deco-photo" src="/img/unilag.webp" alt="Innovation hub at the University of Lagos" style={{ left: "calc(9% + 14px)", top: 106, width: 120, height: 120 }} />

          <div className="hero-deco deco-busy deco" style={{ left: "6%", top: "42%", display: "flex", flexDirection: "column", gap: 4 }}>
            <Link href="/work" className="hero-label">/ VIEW MY WORK /</Link>
            <a href={LINKS.cv} className="hero-label">/ DOWNLOAD CV /</a>
          </div>

          <span className="hero-deco deco-busy year" style={{ position: "absolute", right: "2%", top: "30%" }} aria-hidden="true">(2029)</span>
          <img className="hero-deco deco-photo" src="/img/lekki.webp" alt="Lekki-Ikoyi Link Bridge, Lagos" style={{ right: "14%", top: 40, width: 150, height: 150 }} />
          <div className="hero-deco sq" style={{ right: "calc(14% - 18px)", top: 176 }} />

          {/* phone-only cover layout */}
          <div className="m-only m-hero-top" aria-hidden="true">
            <span>/ PORTFOLIO /</span>
            <span>LAGOS · NG</span>
          </div>
          <img className="m-only m-sticker s1" src="/img/unilag.webp" alt="" aria-hidden="true" />
          <img className="m-only m-sticker s2" src="/img/lekki.webp" alt="" aria-hidden="true" />
          <div className="m-only m-hero-note" aria-hidden="true">
            <span className="hand">that&apos;s me!</span>
            <svg width="46" height="34" viewBox="0 0 64 48" fill="none" stroke="#0e0e0f" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 4C8 26 26 40 56 40" /><path d="M46 31l11 9-11 7" />
            </svg>
          </div>
          <div className="m-only m-hero-chips">
            <span className="m-chip m-chip-live"><i />Open to internships</span>
            <span className="m-chip">Backend · Python</span>
          </div>

          <img className="hero-logo" src="/img/mars-logo-dark.webp" alt="" />
          <img className="hero-photo" src="/img/martins-cutout.webp" alt="Martins Oyedele" width={1108} height={1004} fetchPriority="high" />
          <div className="body-mask" aria-hidden="true">
            <img className="hero-logo" src="/img/mars-logo-dark.webp" alt="" />
          </div>

          <div className="hero-deco deco-busy deco" style={{ right: "calc(50% + clamp(150px, 19vw, 270px) + 6px)", top: "33%", display: "flex", alignItems: "center", gap: 4, transform: "rotate(4deg)" }}>
            <span className="hand">that&apos;s me!</span>
            <svg width="56" height="34" viewBox="0 0 64 40" fill="none" stroke="#0e0e0f" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ transform: "scaleX(-1)" }}>
              <path d="M62 30C42 36 20 30 8 10" /><path d="M4 20l4-11 10 4" />
            </svg>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro">
        <div className="wrap">
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <p style={{ margin: 0, font: "800 clamp(22px, 2.4vw, 30px)/1.25 var(--display)", letterSpacing: "-0.01em", maxWidth: 640 }}>
              Backend engineer building fintech, security and civic tools for African problems.
            </p>
            <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "var(--muted)" }}>
              Computer Science @ University of Lagos · Python, Django, FastAPI · Lagos, Nigeria (UTC+1)
            </p>
          </div>
          <p className="quote">“My greatest advantage is not what I know now, but how fast I learn.”</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="#contact" className="btn btn-p">Hire me</a>
            <a href={LINKS.cv} className="btn btn-s">Download CV</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="blob" style={{ width: 420, height: 420, right: -160, top: 40, background: "#e2e2de" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <p className="label">01 / About</p>
          <h2 className="h-lg reveal" style={{ marginBottom: 32 }}>The short version.</h2>
          <div className="grid-auto reveal">
            <div className="api">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                <span className="get">GET</span>
                <span>/api/v1/martins</span>
                <span style={{ marginLeft: "auto", color: "#9c9c98", fontSize: 13 }}>200 OK</span>
              </div>
              <pre>{`{
  "name": "Oyedele Martins Samuel",
  "role": "Backend engineer (student)",
  "school": "UNILAG · B.Sc Computer Science · class of 2029",
  "stack": ["Python", "Django", "FastAPI", "Next.js", "Postgres"],
  "shipped": ${projects.length},
  "focus": ["fintech", "security", "system design"],
  "status": "open_to_internships"
}`}</pre>
            </div>
            <div className="card lift" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="label" style={{ margin: 0 }}>What I build</span>
              <p style={{ margin: 0, font: "800 22px/1.3 var(--display)" }}>APIs, data models and the quiet backend work that keeps money and data safe.</p>
            </div>
            <div className="card lift" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="label" style={{ margin: 0 }}>How I work</span>
              <p style={{ margin: 0, font: "800 22px/1.3 var(--display)" }}>Ship fast, write it down. Every project comes with algorithm, implementation and navigation notes.</p>
            </div>
            <div style={{ background: "#e8e8e4", borderRadius: 28, padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="label" style={{ margin: 0 }}>Leading</span>
              <p style={{ margin: 0, font: "600 17px/1.5 var(--body)" }}>
                Co-head, Ethics &amp; Internal Affairs Committee, ULSU Parliament
                <br />
                Member, Secretariat, CISA
              </p>
            </div>
          </div>
        </div>
      </section>

      <Curtain />

      {/* WORK */}
      <section id="work" className="work section">
        <ProjectRing projects={ring} />
        <div style={{ textAlign: "center", marginTop: 4 }}>
          <Link href="/work" style={{ font: "600 15px var(--body)", padding: "12px 0", display: "inline-block" }}>
            See all {projects.length} projects →
          </Link>
        </div>
      </section>

      <Curtain />

      {/* WRITING */}
      <section id="writing" className="section">
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28 }}>
            <div>
              <p className="label">03 / Writing</p>
              <h2 className="h-lg reveal">Building in public.</h2>
            </div>
            <Link href="/writing" style={{ font: "600 15px var(--body)", padding: "12px 0" }}>All posts →</Link>
          </div>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/writing/${p.slug}`} className="card post-row">
                <span style={{ font: "500 13px var(--mono)", color: "var(--subtle)", flex: "0 0 120px" }}>{p.tag.toUpperCase()}</span>
                <span style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 6 }}>
                  <span className="post-title">{p.title}</span>
                  <span style={{ fontSize: 16, lineHeight: 1.5, color: "var(--muted)" }}>{p.summary}</span>
                </span>
                <span style={{ font: "500 13px var(--mono)", color: "var(--subtle)" }}>{p.date} · {p.read}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="wrap" style={{ paddingBottom: 64 }}>
        <div className="contact-card">
          <div className="blob" style={{ width: 360, height: 360, left: -120, bottom: -160, background: "#2e2e33" }} />
          <div style={{ position: "relative", flex: "1 1 360px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            <img src="/img/mars-logo.webp" alt="MARS" loading="lazy" decoding="async" style={{ width: 150, height: "auto" }} />
            <p className="label light" style={{ margin: 0 }}>04 / Let&apos;s work</p>
            <h2 className="h-lg reveal">Hiring an intern for 2027?</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "#c9c9c4", maxWidth: 460 }}>
              Backend, fintech or security teams: send a message and it lands straight in my inbox.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", marginTop: "auto", font: "500 15px var(--body)" }}>
              <a href={`mailto:${LINKS.email}`} style={{ padding: "12px 0" }}>{LINKS.email}</a>
              <Link href="/cv" style={{ padding: "12px 0" }}>View CV →</Link>
            </div>
          </div>
          <div style={{ position: "relative", flex: "1 1 380px", minWidth: 0 }}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
