"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { commands } from "@/config/site";

const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

/**
 * Hidden command palette. Open with the Konami code, Ctrl/Cmd + K,
 * or by typing "help" anywhere on the page.
 */
export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [log, setLog] = useState<{ cmd?: string; out: string }[]>([{ out: 'Type "help" for commands.' }]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seq: string[] = [];
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((v) => !v); return; }
      if (e.key === "Escape") { setOpen(false); return; }
      const t = e.target as HTMLElement;
      if (/input|textarea/i.test(t.tagName)) return;

      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) { setOpen(true); seq = []; }

      typed = (typed + (e.key.length === 1 ? e.key.toLowerCase() : "")).slice(-4);
      if (typed === "help") { setOpen(true); typed = ""; }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    window.dispatchEvent(new Event(open ? "lenis:stop" : "lenis:start"));
  }, [open]);

  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [log]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { setLog([]); return; }
    if (cmd === "exit") { setOpen(false); return; }
    const out = commands[cmd] ?? `command not found: ${cmd}. Try "help".`;
    setLog((l) => [...l, { cmd, out }]);
    const anchors: Record<string, string> = { services: "#services", products: "#products", contact: "#contact" };
    if (anchors[cmd]) setTimeout(() => { setOpen(false); document.querySelector(anchors[cmd])?.scrollIntoView({ behavior: "smooth" }); }, 700);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Command palette"
            className="glass w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_0_60px_rgba(34,211,238,.18)]"
            initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald/80" />
              <span className="ml-3 font-mono text-xs text-muted">techvalor-shell — esc to close</span>
            </div>
            <div className="h-64 overflow-y-auto p-4 font-mono text-sm" aria-live="polite">
              {log.map((l, i) => (
                <div key={i} className="mb-2">
                  {l.cmd && <p className="text-cyan">$ {l.cmd}</p>}
                  <p className="text-slate-300">{l.out}</p>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono text-sm"
            >
              <span className="text-cyan">$</span>
              <input
                ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none placeholder:text-slate-600"
                placeholder="type a command…" aria-label="Command" autoComplete="off" spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
