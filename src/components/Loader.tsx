"use client";

import { useEffect, useState } from "react";

/** Intro: the silver MARS logo draws in once per browser session, then slides away. */
export default function Loader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = true;
    try {
      seen = sessionStorage.getItem("mars-intro") === "1";
      sessionStorage.setItem("mars-intro", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = setTimeout(() => setShow(true), 0);
    const off = setTimeout(() => setShow(false), 1950);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
    };
  }, []);

  if (!show) return null;
  return (
    <div className="loader" aria-hidden="true">
      <img src="/img/mars-logo.webp" alt="" />
      <div className="loader-bar"><span /></div>
    </div>
  );
}
