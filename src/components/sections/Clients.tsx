import { clients, partners } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";

export default function Clients() {
  return (
    <section id="clients" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="our work"
          title={<>Clients we&apos;ve <span className="text-gradient">built for</span>.</>}
          text="Websites, business systems and financial applications for teams across several industries."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 4) * 0.07} className="h-full">
                <TiltCard className="glass flex h-full flex-col rounded-3xl p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan">{c.sector}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{c.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.work}</p>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline">
                      Visit website <span aria-hidden>↗</span>
                      <span className="sr-only"> for {c.name}</span>
                    </a>
                  )}
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center gap-4">
            <p className="eyebrow mr-2">{"// partners"}</p>
            {partners.map((p) =>
              p.url ? (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                  className="glass rounded-full px-7 py-3 font-display text-lg font-semibold transition-colors hover:border-cyan/60 hover:text-cyan">
                  {p.name}
                </a>
              ) : (
                <span key={p.name} className="glass rounded-full px-7 py-3 font-display text-lg font-semibold">{p.name}</span>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
