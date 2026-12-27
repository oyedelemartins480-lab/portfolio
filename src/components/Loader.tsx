"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_H, LOGO_W, STROKES } from "@/lib/logo";

/*
 * Intro, on every full page load (about 5 seconds, any key or tap skips it).
 * The MARS logo draws itself stroke by stroke. On the home page it then flies to its
 * place in the hero and becomes the live mercury; elsewhere the screen lifts away.
 * With reduced motion the layout script adds `intro-seen` and there is no intro.
 */

const EXIT = 3900;
const LEAVE = 1100;

export default function Loader() {
  const [state, setState] = useState<"on" | "out" | "gone">("on");
  const mark = useRef<HTMLDivElement>(null);
  const [to, setTo] = useState<string>();

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      const t = setTimeout(() => setState("gone"), 0);
      return () => clearTimeout(t);
    }
    root.classList.add("intro-lock");
    let goneT: ReturnType<typeof setTimeout>;
    const leave = () => {
      clearTimeout(outT);
      window.removeEventListener("keydown", leave);
      window.removeEventListener("pointerdown", leave);
      const home = document.querySelector(".hs-logo")?.getBoundingClientRect();
      const m = mark.current?.getBoundingClientRect();
      if (home && m && window.scrollY < 40) {
        const s = home.width / m.width;
        setTo(`translate(${home.left + home.width / 2 - m.left - m.width / 2}px, ${home.top + home.height / 2 - m.top - m.height / 2}px) scale(${s})`);
      }
      setState("out");
      root.classList.add("intro-done");
      goneT = setTimeout(() => setState("gone"), LEAVE);
    };
    const outT = setTimeout(leave, EXIT);
    window.addEventListener("keydown", leave);
    window.addEventListener("pointerdown", leave);
    return () => {
      clearTimeout(outT);
      clearTimeout(goneT);
      window.removeEventListener("keydown", leave);
      window.removeEventListener("pointerdown", leave);
      root.classList.remove("intro-lock");
    };
  }, []);

  useEffect(() => {
    if (state !== "on") document.documentElement.classList.remove("intro-lock");
  }, [state]);

  if (state === "gone") return null;
  return (
    <div className={`loader${state === "out" ? (to ? " land" : " lift") : ""}`} aria-hidden="true">
      <div className="ld-mark" ref={mark} style={state === "out" && to ? { transform: to } : undefined}>
        <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}>
          <defs>
            <linearGradient id="ld-silver" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={LOGO_H}>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#848b93" />
              <stop offset="1" stopColor="#e3e6ea" />
            </linearGradient>
          </defs>
          {STROKES.map((s) => (
            <path key={s.d} d={s.d} pathLength={1} style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
          ))}
        </svg>
        <img src="/img/mars-logo.webp" alt="" />
      </div>
      <p className="ld-skip">Tap to skip</p>
    </div>
  );
}
