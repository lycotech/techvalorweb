"use client";
import { motion } from "framer-motion";
import { services, type ServiceIcon } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

/** Animated line icons: strokes draw in when the card is hovered. */
function Icon({ name, color }: { name: ServiceIcon; color: string }) {
  const common = { stroke: color, strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const draw = {
    initial: { pathLength: 0.35 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 1.4, ease: "easeInOut" as const },
  };
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden className="overflow-visible">
      {name === "fintech" && (<>
        <motion.rect x="6" y="12" width="36" height="24" rx="5" {...common} {...draw} />
        <motion.path d="M6 20h36" {...common} {...draw} />
        <motion.path d="M13 29h8" {...common} {...draw} />
      </>)}
      {name === "business" && (<>
        <motion.path d="M8 40V18l16-10 16 10v22" {...common} {...draw} />
        <motion.path d="M18 40V26h12v14" {...common} {...draw} />
      </>)}
      {name === "app" && (<>
        <motion.rect x="14" y="5" width="20" height="38" rx="5" {...common} {...draw} />
        <motion.path d="M21 38h6" {...common} {...draw} />
        <motion.path d="M20 16l-4 4 4 4M28 16l4 4-4 4" {...common} {...draw} />
      </>)}
      {name === "network" && (<>
        <motion.circle cx="24" cy="24" r="4" {...common} {...draw} />
        <motion.path d="M13 13a16 16 0 0122 0M13 35a16 16 0 0022 0M7 7a24 24 0 0134 0M7 41a24 24 0 0034 0" {...common} {...draw} />
      </>)}
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="services"
          title={<>Everything your business needs to <span className="text-gradient">run on software</span>.</>}
          text="From payments to the network under your desk, one team, one standard of engineering."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <TiltCard glow={s.accent} className="glass h-full rounded-3xl p-8">
                <div className="flex items-start justify-between">
                  <Icon name={s.icon} color={s.accent} />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.blurb}</p>
                {/* details reveal on hover / focus (always visible on touch) */}
                <div className="mt-5 grid grid-rows-[1fr] text-sm transition-all duration-500 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
                  <ul className="overflow-hidden">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-center gap-2 py-1 text-slate-300">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.accent }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#contact" className="mt-5 inline-flex items-center gap-1 text-sm font-medium" style={{ color: s.accent }}>
                  Talk to us <span aria-hidden>→</span>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
