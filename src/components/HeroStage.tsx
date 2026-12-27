"use client";

import { useEffect, useRef } from "react";

/** Portrait and logo as plain images first; the live mercury takes over once it is ready. */
export default function HeroStage() {
  const host = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = host.current, l = logo.current, ph = photo.current;
    const stage = el?.closest<HTMLElement>(".hero");
    if (!el || !l || !ph || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    let handle: { destroy: () => void } | undefined;
    const canvas = document.createElement("canvas");
    canvas.className = "hero-gl";
    el.appendChild(canvas);
    import("@/lib/mercury")
      .then((m) => m.mercury(canvas, stage, l, ph, () => stage.classList.add("is-live")))
      .then((h) => { if (dead) h.destroy(); else handle = h; })
      .catch(() => canvas.remove());
    return () => {
      dead = true;
      handle?.destroy();
      canvas.remove();
      stage.classList.remove("is-live");
    };
  }, []);

  return (
    <div className="hero-art" ref={host}>
      <img ref={logo} className="hs-logo" src="/img/mars-logo.webp" alt="" width={1400} height={407} />
      <img ref={photo} className="hs-photo" src="/img/portrait.webp" alt="Martins Oyedele" width={1024} height={1024} fetchPriority="high" />
    </div>
  );
}
