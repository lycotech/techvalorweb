import { stack } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";

/** Two counter-scrolling marquee rows. CSS-only; pauses on hover/focus. */
function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <ul
        className={`flex min-w-max shrink-0 animate-marquee gap-4 pr-4 [animation-play-state:running] group-hover:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {doubled.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= items.length}
            className="glass flex items-center gap-3 rounded-full px-6 py-3 font-mono text-sm transition-colors hover:border-cyan/60 hover:text-cyan"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-cyan to-violet" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechStack() {
  const half = Math.ceil(stack.length / 2);
  return (
    <section id="stack" className="section overflow-hidden !px-0">
      <div className="container-x px-5 md:px-8">
        <SectionHeading eyebrow="tech stack" title={<>Modern tools, <span className="text-gradient">chosen deliberately</span>.</>}
          text="We pick the right technology for the job, not the trendy one." />
      </div>
      <div className="space-y-4">
        <Row items={stack.slice(0, half)} />
        <Row items={stack.slice(half)} reverse />
      </div>
    </section>
  );
}
