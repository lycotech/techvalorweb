"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./ui/Logo";

const LINES = [
  "> booting techvalor.os",
  "> loading modules … fintech, erp, pos, network",
  "> establishing secure link to Lagos",
  "> ready.",
];

export default function Intro() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("tv-intro") === "1"; } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) { setShow(false); return; }

    window.dispatchEvent(new Event("lenis:stop"));
    const timers = LINES.map((_, i) => setTimeout(() => setCount(i + 1), 350 + i * 450));
    const end = setTimeout(() => {
      setShow(false);
      window.dispatchEvent(new Event("lenis:start"));
      try { sessionStorage.setItem("tv-intro", "1"); } catch {}
    }, 350 + LINES.length * 450 + 500);
    return () => { timers.forEach(clearTimeout); clearTimeout(end); window.dispatchEvent(new Event("lenis:start")); };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="status"
          aria-label="Loading"
        >
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
            <Logo size={72} />
          </motion.div>
          <div className="mt-8 h-24 w-[min(90vw,420px)] font-mono text-sm text-cyan">
            {LINES.slice(0, count).map((l) => (
              <motion.p key={l} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="leading-6">
                {l}
              </motion.p>
            ))}
          </div>
          <div className="mt-2 h-[3px] w-[min(90vw,420px)] overflow-hidden rounded bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan to-violet"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.35 + LINES.length * 0.45, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
