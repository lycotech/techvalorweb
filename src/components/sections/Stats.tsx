import { stats } from "@/config/site";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

export default function Stats() {
  return (
    <section id="stats" className="relative px-5 py-20 md:px-8">
      <div className="container-x">
        <div className="glass relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-transparent to-violet/10" aria-hidden />
          <dl className="relative grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="p-8 text-center">
                <dd className="font-display text-4xl font-bold text-gradient md:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </dd>
                <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
