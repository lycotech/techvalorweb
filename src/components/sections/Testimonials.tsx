"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";

export default function Testimonials() {
  const outer = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const calc = () => {
      const o = outer.current!;
      const inner = o.firstElementChild as HTMLElement;
      setLimit(Math.max(0, inner.scrollWidth - o.clientWidth));
    };
    calc();
    addEventListener("resize", calc);
    return () => removeEventListener("resize", calc);
  }, []);

  return (
    <section id="testimonials" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeading eyebrow="testimonials" title={<>Trusted by teams who <span className="text-gradient">can&apos;t afford downtime</span>.</>} />
        <div ref={outer} className="-mx-1 overflow-hidden px-1" aria-roledescription="carousel" aria-label="Customer testimonials">
          <motion.div
            drag="x"
            dragConstraints={{ left: -limit, right: 0 }}
            dragElastic={0.12}
            className="flex w-max gap-5 active:cursor-grabbing"
            data-hover
          >
            {testimonials.map((t) => (
              <figure key={t.name} className="glass w-[300px] shrink-0 select-none rounded-3xl p-7 sm:w-[360px]">
                <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden className="mb-4 text-cyan">
                  <path fill="currentColor" d="M0 22V11C0 4 4 .7 10 0v4c-3 .6-4.500 2.500-4.500 5H11v13H0zm17 0V11c0-7 4-10.300 10-11v4c-3 .6-4.500 2.500-4.500 5H28v13H17z" />
                </svg>
                <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan to-violet font-display font-bold text-bg">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
        <p className="mt-6 font-mono text-xs text-muted">← drag to explore →</p>
      </div>
    </section>
  );
}
