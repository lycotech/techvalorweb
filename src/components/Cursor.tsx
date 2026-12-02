"use client";
import { useEffect, useRef } from "react";

/** Glow-trail custom cursor. Only on fine pointers, off for reduced motion. */
export default function Cursor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.body.classList.add("has-cursor");
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const mouse = { x: -100, y: -100 };
    const pts: { x: number; y: number }[] = Array.from({ length: 18 }, () => ({ x: -100, y: -100 }));
    let big = false;
    const move = (e: MouseEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      big = !!(e.target as HTMLElement).closest("a,button,input,textarea,[data-hover]");
    };
    addEventListener("mousemove", move);

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      let px = mouse.x, py = mouse.y;
      pts.forEach((p, i) => {
        p.x += (px - p.x) * 0.38; p.y += (py - p.y) * 0.38;
        const t = 1 - i / pts.length;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1 + t * 7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34,211,238,${t * 0.16})`;
        ctx.fill();
        px = p.x; py = p.y;
      });
      if (dot.current) {
        dot.current.style.transform = `translate(${mouse.x}px,${mouse.y}px) translate(-50%,-50%) scale(${big ? 2.6 : 1})`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", move);
      removeEventListener("resize", resize);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden [@media(hover:hover)_and_(pointer:fine)]:block" />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-3 w-3 rounded-full border border-cyan bg-cyan/30 transition-[scale] duration-200 [@media(hover:hover)_and_(pointer:fine)]:block"
      />
    </>
  );
}
