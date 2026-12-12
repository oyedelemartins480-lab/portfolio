"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Intro: the MARS logo draws itself stroke by stroke (M, then A, R, S),
 * the real silver logo settles over the lines, then the screen lifts away.
 * About 5 seconds, once per browser session. Click or press any key to skip.
 * A tiny script in the layout adds `intro-seen` to <html> before paint when the
 * intro has already played (or motion is reduced), so it never flashes.
 */

const W = 1400;
const H = 407;
const TOTAL = 5000; // ms, including the exit
const EXIT = 4400; // ms, when the screen starts to lift

// Centrelines traced from the logo. delay and dur are in seconds.
const STROKES = [
  { d: "M22 22 L136 186 Q164 230 192 186 L310 22 L310 386", delay: 0.25, dur: 0.95 }, // M
  { d: "M589 18 L722 388", delay: 1.1, dur: 0.5 }, // A, long side
  { d: "M452 388 L497 258 Q501 248 512 248 L640 248", delay: 1.45, dur: 0.5 }, // A, leg and bar
  { d: "M777 25 L868 25 A111 111 0 0 1 868 247 L790 247", delay: 1.9, dur: 0.7 }, // R, bowl
  { d: "M942 284 L998 386", delay: 2.5, dur: 0.28 }, // R, leg
  {
    d: "M1348 52 C1305 22 1265 24 1240 24 C1185 24 1150 58 1150 112 C1150 172 1205 190 1262 202 C1330 216 1380 240 1380 300 C1380 355 1335 386 1262 386 C1205 386 1168 372 1142 354",
    delay: 2.7,
    dur: 0.85,
  }, // S
];

export default function Loader() {
  const [state, setState] = useState<"on" | "out" | "gone">("on");
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      const t = setTimeout(() => setState("gone"), 0);
      return () => clearTimeout(t);
    }
    try {
      sessionStorage.setItem("mars-intro", "1");
    } catch {}
    root.classList.add("intro-lock");

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 4100);
      const eased = 1 - Math.pow(1 - p, 3);
      if (count.current) count.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let outT = setTimeout(() => setState("out"), EXIT);
    let goneT = setTimeout(() => setState("gone"), TOTAL);
    const skip = () => {
      clearTimeout(outT);
      clearTimeout(goneT);
      outT = setTimeout(() => setState("out"), 0);
      goneT = setTimeout(() => setState("gone"), 600);
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(outT);
      clearTimeout(goneT);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      root.classList.remove("intro-lock");
    };
  }, []);

  useEffect(() => {
    if (state === "gone") document.documentElement.classList.remove("intro-lock");
  }, [state]);

  if (state === "gone") return null;

  return (
    <div className={`loader${state === "out" ? " is-out" : ""}`} aria-hidden="true">
      <div className="loader-grain" />
      <div className="loader-mark">
        <svg viewBox={`0 0 ${W} ${H}`} className="loader-svg">
          <defs>
            <linearGradient id="ld-silver" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={H}>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#848b93" />
              <stop offset="1" stopColor="#e3e6ea" />
            </linearGradient>
          </defs>
          <g className="ld-ghost">
            {STROKES.map((s, i) => (
              <path key={i} d={s.d} />
            ))}
          </g>
          <g className="ld-ink">
            {STROKES.map((s, i) => (
              <path
                key={i}
                d={s.d}
                pathLength={1}
                style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
              />
            ))}
          </g>
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/mars-logo.webp" alt="" className="loader-logo" />
        <span className="loader-sheen" />
      </div>

      <div className="loader-meta">
        <span className="loader-name">Martins Oyedele</span>
        <span className="loader-role">Backend engineer · Lagos</span>
      </div>

      <div className="loader-foot">
        <span className="loader-count" ref={count}>000</span>
        <span className="loader-track"><i /></span>
        <span className="loader-skip">Tap to skip</span>
      </div>
    </div>
  );
}
