import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow, title, text, align = "left",
}: { eyebrow: string; title: React.ReactNode; text?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={`mb-14 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow mb-4">{`// ${eyebrow}`}</p>
      <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
