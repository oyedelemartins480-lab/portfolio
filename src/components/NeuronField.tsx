"use client";

import { useEffect, useRef } from "react";

export default function NeuronField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const isMobile = width < 768;
    const SPACING = isMobile ? 55 : 42;
    const REACH = isMobile ? 90 : 140;
    const PULL = 0.5;
    const EASE = 0.12;

    type Dot = { hx: number; hy: number; x: number; y: number };
    let dots: Dot[] = [];

    function buildGrid() {
      dots = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const hx = col * SPACING;
          const hy = row * SPACING;
          dots.push({ hx, hy, x: hx, y: hy });
        }
      }
    }
    buildGrid();

    const mouse = { x: -9999, y: -9999 };
    function handleMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }
    window.addEventListener("mousemove", handleMouseMove);

    function handleResize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;
      buildGrid();
    }
    window.addEventListener("resize", handleResize);

    let frameId: number;
    function animate() {
      ctx!.clearRect(0, 0, width, height);

      for (const dot of dots) {
        const dx = mouse.x - dot.hx;
        const dy = mouse.y - dot.hy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetX = dot.hx;
        let targetY = dot.hy;

        if (dist < REACH) {
          const force = (1 - dist / REACH) * PULL;
          targetX = dot.hx + dx * force;
          targetY = dot.hy + dy * force;
        }

        dot.x += (targetX - dot.x) * EASE;
        dot.y += (targetY - dot.y) * EASE;

        const displacement = Math.hypot(dot.x - dot.hx, dot.y - dot.hy);
        const brightness = Math.min(1, displacement / 20);

        ctx!.fillStyle = `rgba(124, 92, 255, ${0.15 + brightness * 0.7})`;
        ctx!.beginPath();
        ctx!.arc(dot.x, dot.y, 1.5 + brightness * 1.5, 0, Math.PI * 2);
        ctx!.fill();
      }

      frameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}