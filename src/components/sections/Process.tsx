"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { process as steps } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-step]");
      if (reduced) {
        gsap.set(line.current, { scaleY: 1 });
        gsap.set(items, { opacity: 1, x: 0 });
        gsap.set("[data-dot]", { backgroundColor: "#22D3EE" });
        return;
      }
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-track]", start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
      );
      items.forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: i % 2 ? 40 : -40 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
        gsap.to(el.querySelector("[data-dot]"), {
          backgroundColor: "#22D3EE", boxShadow: "0 0 22px #22D3EE", scale: 1.25, duration: 0.3,
          scrollTrigger: { trigger: el, start: "top 65%", toggleActions: "play none none reverse" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="section" ref={root}>
      <div className="container-x">
        <SectionHeading eyebrow="how we work" title={<>A process built for <span className="text-gradient">predictable delivery</span>.</>} align="center" />

        <div data-track className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2" aria-hidden />
          <div ref={line} className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan via-violet to-emerald md:left-1/2" aria-hidden />

          <ol className="space-y-14">
            {steps.map((s, i) => (
              <li key={s.step} data-step className="relative pl-14 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  data-dot
                  className="absolute left-4 top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-cyan bg-bg md:left-1/2"
                  aria-hidden
                />
                <div className={i % 2 ? "md:col-start-2" : "md:text-right"}>
                  <span className="font-mono text-sm text-cyan">{s.step}</span>
                  <h3 className="mt-1 font-display text-3xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
