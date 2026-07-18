"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import ScrambleText from "./ScrambleText";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 80;
const getFramePath = (index: number) =>
  `/hero-frames/frame_${String(index).padStart(3, "0")}.jpg`;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lastDrawnIndex = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    canvas.width = 640;
    canvas.height = 360;

    const images: HTMLImageElement[] = [];

    async function preload() {
      const loadPromises = [];
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        images.push(img);
        loadPromises.push(
          img.decode().catch(() => {})
        );
      }
      await Promise.all(loadPromises);
      drawFrame(0);
    }

    function drawFrame(index: number) {
      if (index === lastDrawnIndex.current) return;
      const img = images[index];
      if (img && img.complete) {
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        ctx!.drawImage(img, 0, 0, canvas!.width, canvas!.height);
        lastDrawnIndex.current = index;
      }
    }

    preload();

    const st = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 0.3,
      onUpdate: (self) => {
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(self.progress * FRAME_COUNT)
        );
        drawFrame(frameIndex);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef} style={{ height: "160vh", position: "relative" }}>
      <section
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* faded rotating background */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            right: "-5%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "70%",
            maxWidth: "800px",
            opacity: 0.28,
            filter: "grayscale(15%)",
            pointerEvents: "none",
          }}
        />
        {/* vignette so it fades into the charcoal edges */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 75% 50%, transparent 0%, var(--color-charcoal) 75%)",
            pointerEvents: "none",
          }}
        />

        {/* actual hero text, sits above the background */}
        <div style={{ position: "relative", zIndex: 2, padding: "2rem", maxWidth: "900px" }}>
          <p
            style={{
              fontFamily: "var(--font-mono), monospace",
              color: "var(--color-teal)",
              fontSize: "0.9rem",
              letterSpacing: "0.05em",
              marginBottom: "1rem",
            }}
          >
            BACKEND ENGINEER · VENTURE BUILDER
          </p>

          <div
  style={{
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.4rem 0.9rem",
    borderRadius: "999px",
    background: "rgba(34, 211, 176, 0.12)",
    border: "1px solid var(--color-teal)",
    fontSize: "0.8rem",
    marginBottom: "1.5rem",
    width: "fit-content",
  }}
>
  <span
    style={{
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "var(--color-teal)",
    }}
  />
  Open to internships
</div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
             <ScrambleText text="Building tech solutions for African problems." />
          </h1>

          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--color-bone)",
              opacity: 0.8,
              maxWidth: "600px",
              marginBottom: "2rem",
              lineHeight: 1.6,
            }}
          >
            First-year CS student at UNILAG. Shipping fintech, cleantech, and
            agritech ventures — one product at a time.
          </p>

         <div style={{ display: "flex", gap: "1rem" }}>
  <MagneticButton href="/projects" variant="primary">
    View projects
  </MagneticButton>
  <MagneticButton href="/contact" variant="secondary">
    Get resume
  </MagneticButton>
</div>
        </div>
      </section>
    </div>
  );
}