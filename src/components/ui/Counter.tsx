"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { usePrefersReduced } from "./useReducedMotion";

export default function Counter({
  value, prefix = "", suffix = "", decimals = 0, duration = 1.8,
}: { value: number; prefix?: string; suffix?: string; decimals?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = usePrefersReduced();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) { setN(value); return; }
    const c = animate(0, value, { duration, ease: "easeOut", onUpdate: setN });
    return () => c.stop();
  }, [inView, value, duration, reduced]);

  const text = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString();
  return <span ref={ref}>{prefix}{text}{suffix}</span>;
}
