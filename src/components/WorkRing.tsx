"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Ring } from "@/lib/ring";
import { THEME } from "@/data/theme";

type Item = { slug: string; name: string; lead: string; status: string; tag: string; shot: string; live?: string };

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
  </svg>
);

export default function WorkRing({ items }: { items: Item[] }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [flat, setFlat] = useState(false); // no WebGL: a plain swipeable row instead
  const host = useRef<HTMLDivElement>(null);
  const ring = useRef<Ring | null>(null);
  const hover = useRef(false);
  const drag = useRef<{ x: number; y: number; id: number; on: boolean; lx: number; lt: number; v: number } | null>(null);
  const cur = items[i];
  const theme = THEME[cur.slug];

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    let dead = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/ring")
      .then((m) => {
        if (dead) return;
        el.appendChild(canvas);
        ring.current = new m.Ring(canvas, items.map((p) => ({ shot: p.shot, bg: THEME[p.slug].bg })), setI, still);
        if (still) setPlaying(false);
      })
      .catch(() => { canvas.remove(); setFlat(true); setPlaying(false); });
    return () => { dead = true; ring.current?.destroy(); ring.current = null; canvas.remove(); };
  }, [items]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const r = host.current?.getBoundingClientRect();
      const seen = r && r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4;
      if (seen && !hover.current && !document.hidden) ring.current?.by(1);
    }, 5200);
    return () => clearInterval(t);
  }, [playing]);

  const step = (n: number) => { setPlaying(false); ring.current?.by(n); };

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false, lx: e.clientX, lt: e.timeStamp, v: 0 };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (e.pointerType === "mouse") {
      const b = e.currentTarget.getBoundingClientRect();
      ring.current?.look(((e.clientX - b.left) / b.width) * 2 - 1);
    }
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < 7) return;
      d.on = true;
      setPlaying(false);
      e.currentTarget.setPointerCapture(e.pointerId);
      ring.current?.dragStart();
    }
    const dt = Math.max(1, e.timeStamp - d.lt);
    d.v = d.v * 0.6 + ((e.clientX - d.lx) / dt) * 1000 * 0.4;
    d.lx = e.clientX; d.lt = e.timeStamp;
    ring.current?.dragMove(dx);
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.on) { ring.current?.dragEnd(e.timeStamp - d.lt > 90 ? 0 : d.v); return; }
    if (e.type === "pointercancel") return;
    const b = e.currentTarget.getBoundingClientRect();
    const side = ring.current?.hit(e.clientX - b.left) ?? 0;
    if (side) step(side);
    else router.push(`/work/${cur.slug}`);
  };

  return (
    <div className="flood" style={{ "--pc": theme.bg, "--pi": theme.ink } as React.CSSProperties}>
      <div className="wrap work-top">
        <h2 className="work-h">Seven products, designed, built and documented by me.</h2>
        <div className="work-name" key={cur.slug}>
          <p className="work-title">{cur.name}</p>
          <div className="work-side">
            <p>{cur.lead}</p>
            <div className="row">
              <Link href={`/work/${cur.slug}`} className="btn btn-flood">See how it works</Link>
              {cur.live && <a href={cur.live} target="_blank" rel="noreferrer" className="btn btn-line">Open {cur.name}</a>}
            </div>
          </div>
        </div>
      </div>

      {flat ? (
        <div className="flat-ring">
          {items.map((p, k) => (
            <Link key={p.slug} href={`/work/${p.slug}`} onFocus={() => setI(k)} onPointerEnter={() => setI(k)}>
              <img src={p.shot} alt={`${p.name} screen`} loading="lazy" width={1600} height={1000} />
            </Link>
          ))}
        </div>
      ) : (
        <div
          className="ring-host"
          ref={host}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") hover.current = true; }}
          onPointerLeave={() => { hover.current = false; ring.current?.look(0); }}
        />
      )}

      <div className="wrap ring-bar">
        {!flat && (
          <div className="ring-keys">
            <button type="button" onClick={() => step(-1)} aria-label="Previous product"><Arrow back /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next product"><Arrow /></button>
            <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Stop turning" : "Turn by itself"}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={playing ? "M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" : "M8 5l11 7-11 7z"} />
              </svg>
            </button>
          </div>
        )}
        <ul className="ring-names">
          {items.map((p, k) => (
            <li key={p.slug}>
              <button type="button" aria-current={k === i} onClick={() => { setPlaying(false); if (flat) setI(k); else ring.current?.to(k); }}>{p.name}</button>
            </li>
          ))}
        </ul>
        <Link href="/work" className="ring-all">All work</Link>
      </div>
    </div>
  );
}
