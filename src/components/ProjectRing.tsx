"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

// Ring geometry: desktop, and a tighter ring for phones so a card fits the screen.
const BIG = { R: 540, H: 280 };
const SMALL = { R: 330, H: 300 };
const S = 12; // slices per card, so each card bends with the cylinder
const GAP_DEG = 1.2;

type Props = { projects: Pick<Project, "slug" | "name" | "tag" | "status" | "summary" | "stack" | "code" | "live">[] };

export default function ProjectRing({ projects }: Props) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => setSmall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const { R, H } = small ? SMALL : BIG;
  const N = projects.length;
  const step = 360 / N;
  const A = ((step - GAP_DEG) * Math.PI) / 180; // arc each card covers (rad)
  const W = Math.round(R * A); // flat width of the card content
  const a = A / S;
  const sw = 2 * R * Math.sin(a / 2) + 1.2; // slice width (chord + overlap)
  const sl = W / S;

  const [i, setI] = useState(0);
  const paused = useRef(false);
  const resume = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") setI((v) => v + 1);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const go = (n: number) => {
    paused.current = true;
    clearTimeout(resume.current);
    resume.current = setTimeout(() => (paused.current = false), 9000);
    setI((v) => v + n);
  };

  const cur = ((i % N) + N) % N;

  // Swipe: horizontal drags turn the ring; vertical drags stay normal page scroll (touch-action: pan-y).
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    swiped.current = false;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };
  const goTo = (k: number) => go(((k - cur + N + Math.floor(N / 2)) % N) - Math.floor(N / 2));

  return (
    <>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
        <div>
          <p className="label light">02 / Latest work</p>
          <h2 className="h-lg reveal">Things I&apos;ve shipped.</h2>
        </div>
      </div>

      <div className="ring-fit">
        <div
          className="ring-stage"
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (drag.current = null)}
          onClickCapture={(e) => {
            if (swiped.current) {
              e.preventDefault();
              e.stopPropagation();
              swiped.current = false;
            }
          }}
        >
          <div className="ring-in" style={{ width: W, height: H }}>
            <div className="bob">
              <div className="ring" style={{ transform: `translateZ(-${R}px) rotateX(-16deg) rotateY(${-i * step}deg)` }}>
                <div className="floor" aria-hidden="true" style={{ width: 2 * R + 80, height: 2 * R + 80, margin: `${-(R + 40)}px 0 0 ${-(R + 40)}px` }} />
                {projects.map((p, k) => {
                  const d = Math.min(Math.abs(k - cur), N - Math.abs(k - cur));
                  const op = d === 0 ? 1 : d === 1 ? 0.82 : d === 2 ? 0.6 : 0.45;
                  const ext = p.live ?? p.code;
                  return Array.from({ length: S }, (_, j) => {
                    const th = k * step - (A * 180) / Math.PI / 2 + (j + 0.5) * ((a * 180) / Math.PI);
                    const rad = j === 0 ? "18px 0 0 18px" : j === S - 1 ? "0 18px 18px 0" : "0";
                    const first = j === 0;
                    return (
                      <div
                        key={`${p.slug}-${j}`}
                        className="slice"
                        style={{ width: sw, height: H, marginLeft: -sw / 2, transform: `rotateY(${th}deg) translateZ(${R * Math.cos(a / 2)}px)` }}
                      >
                        <div className="face" aria-hidden={!first} style={{ borderRadius: rad, opacity: op }}>
                          <article className="ring-card" style={{ left: -(j * sl) + (sw - sl) / 2, width: W, height: H, padding: small ? "20px 20px" : undefined }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ font: "500 12px var(--mono)", color: "var(--subtle)" }}>
                                {String(k + 1).padStart(2, "0")} · {p.tag.toUpperCase()}
                              </span>
                              <span style={{ font: "500 12px var(--mono)", background: "var(--bg-2)", padding: "4px 10px", borderRadius: 9999 }}>{p.status}</span>
                            </div>
                            <h3 style={{ margin: 0, font: `900 ${small ? 28 : 32}px/1 var(--display)`, letterSpacing: "-0.02em" }}>{p.name}</h3>
                            <p style={{ margin: 0, font: "400 14px/1.45 var(--body)", color: "#3e3e42" }}>{p.summary}</p>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto" }}>
                              <span style={{ flex: "1 1 auto", font: "500 12px var(--mono)", color: "#3e3e42", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {p.stack.slice(0, 3).join(" · ")}
                              </span>
                              <Link href={`/work/${p.slug}`} tabIndex={first ? 0 : -1} className="btn btn-p btn-sm" style={{ color: "var(--bg)" }}>
                                View project
                              </Link>
                              {ext && (
                                <a href={ext} tabIndex={first ? 0 : -1} className="btn btn-s btn-sm" style={{ color: "var(--ink)" }} target="_blank" rel="noreferrer">
                                  {p.live ? "Live" : "Code"}
                                </a>
                              )}
                            </div>
                          </article>
                        </div>
                        <div className="back" aria-hidden="true" style={{ borderRadius: rad, background: j % 2 ? "#26262a" : "#29292d" }} />
                      </div>
                    );
                  });
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ring-ctl">
        <button type="button" className="arrow-btn" aria-label="Previous project" onClick={() => go(-1)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <span className="ring-now" aria-live="polite">
          {String(cur + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} · {projects[cur].name}
        </span>
        <button type="button" className="arrow-btn" aria-label="Next project" onClick={() => go(1)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="ring-dots" role="tablist" aria-label="Projects">
        {projects.map((p, k) => (
          <button key={p.slug} type="button" role="tab" aria-label={p.name} aria-current={k === cur} aria-selected={k === cur} onClick={() => goTo(k)}>
            <i />
          </button>
        ))}
      </div>
    </>
  );
}
