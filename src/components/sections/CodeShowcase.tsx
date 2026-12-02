"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { code } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const KEYWORDS = /\b(import|from|const|await|new|return|async)\b/g;

/** Tiny tokenizer: returns HTML-escaped, span-wrapped line. */
function highlight(line: string) {
  const esc = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ci = esc.indexOf("//");
  const body = ci >= 0 ? esc.slice(0, ci) : esc;
  const comment = ci >= 0 ? esc.slice(ci) : "";
  const out = body
    .replace(/("[^"]*")/g, "\u0001$1\u0002")
    .replace(KEYWORDS, '<span class="tok-k">$1</span>')
    .replace(/\b(\d[\d_]*)\b/g, '<span class="tok-n">$1</span>')
    .replace(/\b([a-zA-Z_]+)(?=\()/g, '<span class="tok-f">$1</span>')
    .replace(/\u0001([^\u0002]*)\u0002/g, '<span class="tok-s">$1</span>');
  return out + (comment ? `<span class="tok-c">${comment}</span>` : "");
}

export default function CodeShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const full = code.lines.join("\n");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(full.length); return; }
    const id = setInterval(() => setN((v) => (v >= full.length ? (clearInterval(id), v) : v + 2)), 22);
    return () => clearInterval(id);
  }, [inView, full.length]);

  const shown = full.slice(0, n).split("\n");
  const done = n >= full.length;

  return (
    <section id="code" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading
            eyebrow="developer experience"
            title={<>An API your team will <span className="text-gradient">actually enjoy</span>.</>}
            text="Clean contracts, typed SDKs and webhooks that just work. Integrate payments in an afternoon, not a quarter."
          />
          <Reveal>
            <div className="flex flex-wrap gap-3 font-mono text-xs text-muted">
              {["REST", "Webhooks", "Idempotency", "Sandbox"].map((t) => (
                <span key={t} className="rounded-full border border-white/10 px-3 py-1">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div ref={ref} className="glass overflow-hidden rounded-2xl shadow-[0_0_80px_-20px_rgba(139,92,246,.45)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" /><span className="h-3 w-3 rounded-full bg-yellow-400/70" /><span className="h-3 w-3 rounded-full bg-emerald/70" />
              <span className="ml-3 font-mono text-xs text-muted">{code.filename}</span>
            </div>
            {/* reserve full height to avoid layout shift */}
            <div className="relative overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
              <pre className="invisible select-none" aria-hidden>{full}</pre>
              <pre className="absolute inset-0 p-5" aria-label={full}>
                {shown.map((l, i) => (
                  <div key={i} className="whitespace-pre">
                    <span className="mr-4 inline-block w-4 select-none text-right text-slate-600">{i + 1}</span>
                    <span dangerouslySetInnerHTML={{ __html: highlight(l) }} />
                    {i === shown.length - 1 && !done && <span className="animate-blink text-cyan">▍</span>}
                  </div>
                ))}
              </pre>
            </div>
            <div className="flex items-center gap-2 border-t border-white/10 px-5 py-3 font-mono text-xs">
              <span className={`h-2 w-2 rounded-full ${done ? "bg-emerald" : "bg-yellow-400 animate-pulse"}`} />
              <span className={done ? "text-emerald" : "text-muted"}>{done ? "200 OK · 142ms" : "sending request…"}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
