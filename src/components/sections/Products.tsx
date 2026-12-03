"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

type Product = (typeof products)[number];

function Chart({ bars, color }: { bars: number[]; color: string }) {
  const pts = bars.map((b, i) => `${(i / (bars.length - 1)) * 100},${100 - b}`).join(" ");
  return (
    <div className="relative h-36 w-full">
      <div className="absolute inset-0 flex items-end gap-1.5">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t"
            style={{ background: `linear-gradient(180deg, ${color}, ${color}22)` }}
            initial={{ height: 0 }}
            animate={{ height: `${b}%` }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.05, ease: "easeOut" }}
          />
        ))}
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <motion.polyline
          points={pts} fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.2" vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

function Browser({ p }: { p: Product }) {
  return (
    <div className="glass overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.03] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald/70" />
        <span className="ml-3 flex-1 truncate rounded-md bg-black/30 px-3 py-1 font-mono text-xs text-muted">
          {p.url.replace("https://", "")}
        </span>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-3">
          {p.kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-white/10 bg-white/[.03] p-3">
              <p className="truncate text-[10px] uppercase tracking-wider text-muted sm:text-xs">{k.label}</p>
              <p className="mt-1 font-display text-lg font-semibold sm:text-2xl" style={{ color: p.accent }}>
                <Counter value={k.value} prefix={k.prefix} suffix={k.suffix} decimals={k.decimals} />
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[.02] p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-muted">
            <span>Dashboard preview</span>
            <span className="flex items-center gap-1 text-emerald"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" /> illustrative</span>
          </div>
          <Chart bars={p.bars} color={p.accent} />
        </div>
      </div>
    </div>
  );
}

function Phone({ p }: { p: Product }) {
  return (
    <div className="mx-auto w-[170px] rounded-[2rem] border border-white/15 bg-bg p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,.8)]">
      <div className="rounded-[1.5rem] bg-surface p-3">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/15" />
        <p className="font-display text-sm font-semibold">{p.name}</p>
        <p className="text-[10px] text-muted">Today</p>
        <p className="mt-2 font-display text-xl font-bold" style={{ color: p.accent }}>
          <Counter value={p.kpis[0].value} prefix={p.kpis[0].prefix} suffix={p.kpis[0].suffix} decimals={p.kpis[0].decimals} />
        </p>
        <div className="mt-3 flex h-14 items-end gap-1">
          {p.bars.slice(0, 7).map((b, i) => (
            <motion.span key={i} className="flex-1 rounded-sm" style={{ background: p.accent, opacity: 0.55 + i * 0.06 }}
              initial={{ height: 0 }} animate={{ height: `${b}%` }} transition={{ delay: 0.2 + i * 0.05 }} />
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          {[0, 1].map((r) => (
            <div key={r} className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1.5 text-[10px]">
              <span>{p.features[r]}</span><span className="text-emerald">●</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [active, setActive] = useState(0);
  const p = products[active];

  return (
    <section id="products" className="section">
      <div className="absolute inset-0 dot-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="products"
          title={<>Products we ship, <span className="text-gradient">battle-tested</span>.</>}
          text="Ready-to-deploy platforms, customised to how your business actually works."
        />

        <Reveal>
          <div role="tablist" aria-label="Products" className="glass mb-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
            {products.map((x, i) => (
              <button
                key={x.id} role="tab" aria-selected={i === active} aria-controls="product-panel" id={`tab-${x.id}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setActive((i + 1) % products.length);
                  if (e.key === "ArrowLeft") setActive((i - 1 + products.length) % products.length);
                }}
                className="relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5"
              >
                {i === active && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/20" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className={`relative ${i === active ? "text-white" : "text-muted hover:text-white"}`}>{x.name}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id} id="product-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`}
            className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
          >
            <div>
              <span className="rounded-full border px-3 py-1 font-mono text-xs" style={{ color: p.accent, borderColor: `${p.accent}55` }}>
                {p.tag}
              </span>
              <h3 className="mt-5 font-display text-4xl font-bold">{p.name}</h3>
              <p className="mt-4 text-lg text-muted">{p.pitch}</p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full text-[11px]" style={{ background: `${p.accent}22`, color: p.accent }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-ghost">Request a demo →</a>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Visit website ↗</a>
              </div>
            </div>

            <div className="relative">
              <Browser p={p} />
              <div className="absolute -bottom-10 -right-2 hidden sm:block md:-right-6">
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Phone p={p} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
