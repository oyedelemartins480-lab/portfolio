import Link from "next/link";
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
            <p>I build software that checks the link, sends the invoice and takes the roll. Open to internships from June 2027.</p>
            <div className="row">
              <a href="#work" className="btn btn-light">See the work</a>
              <a href={LINKS.cv} className="btn btn-ghost">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="sheet under about">
        <div className="wrap about-grid">
          <h2 className="say">
            I study Computer Science at the University of Lagos, and I like the part of software nobody sees: the database rule that refuses a wrong payment, the check that catches a fake link, the code that only works once.
          </h2>
          <figure className="about-pic">
            <img src="/img/lekki-tall.webp" alt="Lekki-Ikoyi Link Bridge in Lagos" loading="lazy" width={1000} height={1392} />
          </figure>
          <dl className="facts">
            <div><dt>Studying</dt><dd>B.Sc Computer Science, University of Lagos, class of 2029</dd></div>
            <div><dt>Working in</dt><dd>Python, Django, FastAPI, Next.js and Postgres</dd></div>
            <div><dt>Leading</dt><dd>Co-head of Ethics and Internal Affairs, ULSU Parliament. Member of the CISA Secretariat</dd></div>
            <div><dt>My edge</dt><dd>“My greatest advantage is not what I know now, but how fast I learn.”</dd></div>
          </dl>
        </div>
      </section>

      <section id="work" className="sheet under work" aria-label="Work">
        <WorkRing items={ring} />
      </section>

      <section className="sheet under notes">
        <div className="wrap notes-head">
          <h2 className="big">{pages} pages of working, shown.</h2>
          <p>Each product ships with three sets of notes: how the logic works, how it&apos;s built and why, and how to use it. Pull one out and read it.</p>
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
    </>
  );
}
