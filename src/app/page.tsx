import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HeroStage from "@/components/HeroStage";
import NotesShelf from "@/components/NotesShelf";
import WorkRing from "@/components/WorkRing";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { LINKS } from "@/data/site";

const ring = projects.map(({ slug, name, lead, status, tag, shot, live }) => ({ slug, name, lead, status, tag, shot: shot ?? "/og.jpg", live }));
const sheets = projects.flatMap((p) => p.notes.map((n) => ({ slug: p.slug, project: p.name, kind: n.kind, title: n.title, file: n.file, pages: n.pages })));
const pages = sheets.reduce((n, s) => n + s.pages, 0);

export default function Home() {
  return (
    <>
      <section className="hero under" aria-labelledby="hero-title">
        <HeroStage />
        <div className="hero-copy">
          <h1 id="hero-title">Martins Oyedele, backend engineer in Lagos.</h1>
          <div className="hero-side">
            <p>I build fintech, security and civic tools with Python, Next.js and Postgres. Open to internships from June 2027.</p>
            <div className="row">
              <a href="#work" className="btn btn-light">See the work</a>
              <a href={LINKS.cv} className="btn btn-ghost">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="sheet under about">
        <div className="wrap about-grid">
          <div>
            <h2 className="big">About</h2>
            <p className="about-p">
              I&apos;m a second-year Computer Science student at the University of Lagos. Since November 2026 I&apos;ve built seven products, and ULSU Parliament uses one of them to take attendance at its sittings.
            </p>
          </div>
          <dl className="facts">
            <div><dt>Studying</dt><dd>B.Sc Computer Science, University of Lagos, class of 2029</dd></div>
            <div><dt>Main tools</dt><dd>Python, Django, FastAPI, Next.js, Postgres</dd></div>
            <div><dt>Leadership</dt><dd>Co-head, Ethics and Internal Affairs Committee, ULSU Parliament<br />Member, CISA Secretariat</dd></div>
            <div><dt>Available</dt><dd>Internships from June 2027</dd></div>
          </dl>
        </div>
      </section>

      <section id="work" className="sheet under work" aria-label="Work">
        <WorkRing items={ring} />
      </section>

      <section className="sheet under notes">
        <div className="wrap notes-head">
          <h2 className="big">Project notes</h2>
          <p>Every project comes with notes on how the logic works, how it&apos;s built and how to use it: {pages} pages in all, free to read.</p>
        </div>
        <NotesShelf sheets={sheets} />
      </section>

      <section id="writing" className="sheet under writing">
        <div className="wrap">
          <h2 className="big">Writing</h2>
          <ul className="posts">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/writing/${p.slug}`}>
                  <span className="post-t">{p.title}</span>
                  <span className="post-s">{p.summary}</span>
                  <span className="post-m">{p.read} read</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="sheet under contact">
        <div className="wrap contact-grid">
          <div>
            <h2 className="big">Contact</h2>
            <p className="about-p">Hiring an intern for 2027, or want to talk about a project? Send a message and I&apos;ll reply by email.</p>
            <a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
