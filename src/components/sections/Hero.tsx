"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { hero, site } from "@/config/site";
import Magnetic from "../ui/Magnetic";

/* ---------- Animated background: particle network + wireframe globe ---------- */
type V3 = [number, number, number];
const toVec = (lat: number, lng: number): V3 => {
  const la = (lat * Math.PI) / 180, lo = (lng * Math.PI) / 180;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};
const rot = ([x, y, z]: V3, ry: number, rx: number): V3 => {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
  const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
  return [x1, y1, z2];
};

const CITIES: { n: string; lat: number; lng: number }[] = [
  { n: "Lagos", lat: site.coords.lat, lng: site.coords.lng },
  { n: "London", lat: 51.5, lng: -0.12 },
  { n: "New York", lat: 40.7, lng: -74 },
  { n: "Dubai", lat: 25.2, lng: 55.3 },
  { n: "Nairobi", lat: -1.29, lng: 36.8 },
  { n: "Singapore", lat: 1.35, lng: 103.8 },
  { n: "São Paulo", lat: -23.5, lng: -46.6 },
  { n: "Accra", lat: 5.6, lng: -0.19 },
];

function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    const resize = () => {
      const r = c.getBoundingClientRect();
      W = r.width; H = r.height;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
    addEventListener("mousemove", onMove);

    const small = innerWidth < 768;
    const N = small ? 36 : 70;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00008, vy: (Math.random() - 0.5) * 0.00008,
    }));

    // globe meshes
    const lines: V3[][] = [];
    for (let lat = -60; lat <= 60; lat += 30) lines.push(Array.from({ length: 73 }, (_, i) => toVec(lat, i * 5)));
    for (let lng = 0; lng < 360; lng += 30) lines.push(Array.from({ length: 37 }, (_, i) => toVec(-90 + i * 5, lng)));
    const nodes = CITIES.map((c) => ({ ...c, v: toVec(c.lat, c.lng) }));

    let raf = 0, t = 0;
    const draw = () => {
      t += reduced ? 0 : 1;
      ctx.clearRect(0, 0, W, H);

      // particle network
      for (const p of parts) {
        p.x = (p.x + p.vx * 16 + 1) % 1; p.y = (p.y + p.vy * 16 + 1) % 1;
      }
      for (let i = 0; i < N; i++) {
        const a = parts[i], ax = a.x * W, ay = a.y * H;
        ctx.fillStyle = "rgba(148,163,184,.5)";
        ctx.fillRect(ax, ay, 1.6, 1.6);
        for (let j = i + 1; j < N; j++) {
          const b = parts[j], d = Math.hypot(ax - b.x * W, ay - b.y * H);
          if (d < 130) {
            ctx.strokeStyle = `rgba(34,211,238,${(1 - d / 130) * 0.16})`;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(b.x * W, b.y * H); ctx.stroke();
          }
        }
      }

      // globe
      const R = Math.min(W * (W < 768 ? 0.42 : 0.26), H * 0.38);
      const cx = W < 768 ? W / 2 : W * 0.72, cy = W < 768 ? H * 0.28 : H * 0.5;
      const ry = t * 0.004 - 0.1 + mouse.x * 0.4, rx = 0.35 + mouse.y * 0.25;
      const proj = (v: V3) => { const [x, y, z] = rot(v, -ry - 0.05, rx); return { x: cx + x * R, y: cy - y * R, z }; };

      const glow = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.5);
      glow.addColorStop(0, "rgba(139,92,246,.16)"); glow.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(34,211,238,.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      for (const line of lines) {
        ctx.beginPath(); let pen = false;
        for (const v of line) {
          const p = proj(v);
          if (p.z < 0) { pen = false; continue; }
          if (!pen) { ctx.moveTo(p.x, p.y); pen = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = "rgba(34,211,238,.2)"; ctx.stroke();
      }

      // arcs Lagos -> world
      const lagos = nodes[0];
      nodes.slice(1).forEach((n, k) => {
        const steps = 36; ctx.beginPath(); let started = false;
        const pts: { x: number; y: number; z: number }[] = [];
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const m: V3 = [lagos.v[0] * (1 - u) + n.v[0] * u, lagos.v[1] * (1 - u) + n.v[1] * u, lagos.v[2] * (1 - u) + n.v[2] * u];
          const len = Math.hypot(...m) || 1, lift = 1 + Math.sin(u * Math.PI) * 0.22;
          const p = proj([(m[0] / len) * lift, (m[1] / len) * lift, (m[2] / len) * lift]);
          pts.push(p);
          if (p.z > -0.05) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
        }
        ctx.strokeStyle = "rgba(139,92,246,.55)"; ctx.stroke();
        // moving packet
        const pk = pts[Math.floor(((t * 0.012 + k * 0.37) % 1) * steps)];
        if (pk && pk.z > 0) { ctx.fillStyle = "#22D3EE"; ctx.beginPath(); ctx.arc(pk.x, pk.y, 2.4, 0, 7); ctx.fill(); }
      });

      // city nodes
      nodes.forEach((n, i) => {
        const p = proj(n.v);
        if (p.z < 0) return;
        const pulse = 1 + Math.sin(t * 0.06 + i) * 0.35;
        ctx.fillStyle = i === 0 ? "#34D399" : "#22D3EE";
        ctx.beginPath(); ctx.arc(p.x, p.y, (i === 0 ? 4.5 : 3) * pulse, 0, 7); ctx.fill();
        if (i === 0 || W > 768) {
          ctx.font = "11px var(--font-mono), monospace"; ctx.fillStyle = "rgba(226,232,240,.75)";
          ctx.fillText(n.n, p.x + 8, p.y + 4);
        }
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", onMove); };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}

/* ---------- Terminal typing ---------- */
function TerminalLine() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = hero.terminal[i];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(full); return; }
    const t = setTimeout(
      () => {
        if (!del) {
          const next = full.slice(0, text.length + 1);
          setText(next);
          if (next === full) setTimeout(() => setDel(true), 1400);
        } else {
          const next = text.slice(0, -1);
          setText(next);
          if (!next) { setDel(false); setI((i + 1) % hero.terminal.length); }
        }
      },
      del ? 22 : 48,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <p className="font-mono text-sm text-emerald sm:text-base" aria-live="off">
      <span className="text-muted">$ </span>{text}<span className="animate-blink">▍</span>
    </p>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-violet/20 blur-[140px]" aria-hidden />
      <div className="absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[140px]" aria-hidden />
      <HeroCanvas />

      <div className="container-x relative z-10 w-full px-5 md:px-8">
        <div className="max-w-3xl pt-48 md:pt-0">
          <motion.p
            className="eyebrow mb-6"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          >
            <span className="relative mr-3 inline-flex h-2 w-2 align-middle">
              <span className="absolute inset-0 animate-pulseRing rounded-full bg-emerald" />
              <span className="relative h-2 w-2 rounded-full bg-emerald" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === hero.lines.length - 1 ? "text-gradient" : ""}`}
                  initial={{ y: "110%" }} animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div className="glass mt-8 inline-block rounded-xl px-4 py-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <TerminalLine />
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
          >
            <Magnetic><a href={hero.primaryCta.href} className="btn btn-primary">{hero.primaryCta.label} →</a></Magnetic>
            <Magnetic><a href={hero.secondaryCta.href} className="btn btn-ghost">{hero.secondaryCta.label}</a></Magnetic>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex" aria-hidden>
        <span className="font-mono tracking-widest">SCROLL</span>
        <motion.span className="h-8 w-px bg-gradient-to-b from-cyan to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
      </div>
    </section>
  );
}
