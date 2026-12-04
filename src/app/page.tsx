import Header from "@/components/Header";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { hero, process, services, showTestimonials, stack, testimonials } from "@/config/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="wrap grid gap-8 py-16 md:py-24 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <div>
            <p className="text-lg leading-relaxed text-soft">{hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={hero.primaryCta.href} className="btn btn-solid">{hero.primaryCta.label}</a>
              <a href={hero.secondaryCta.href} className="btn btn-line">{hero.secondaryCta.label}</a>
            </div>
          </div>
        </section>

        <Work />

        <section id="services" className="section">
          <div className="wrap">
            <h2 className="h2">What we do</h2>
            <ul className="mt-10 border-b border-line">
              {services.map((s) => (
                <li key={s.title} className="grid gap-4 border-t border-line py-8 md:grid-cols-[1fr_1fr_1fr] md:gap-10">
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="leading-relaxed text-soft">{s.blurb}</p>
                  <ul className="space-y-1.5">
                    {s.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl leading-relaxed text-soft">
              <span className="font-semibold text-ink">Tools we work with: </span>
              {stack.join(", ")}.
            </p>
          </div>
        </section>

        <section id="process" className="section">
          <div className="wrap">
            <h2 className="h2">How a project runs</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {process.map((p, i) => (
                <li key={p.title} className="border-t-2 border-ink pt-4">
                  <h3 className="text-lg font-semibold">{i + 1}. {p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {showTestimonials && (
          <section aria-labelledby="said" className="section">
            <div className="wrap">
              <h2 id="said" className="h2">What clients say</h2>
              <div className="mt-10 grid gap-10 md:grid-cols-3">
                {testimonials.map((t) => (
                  <figure key={t.name} className="flex flex-col">
                    <blockquote className="flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
                    <figcaption className="mt-5 border-t border-line pt-3 text-sm">
                      <span className="font-semibold">{t.name}</span>
                      <span className="block text-soft">{t.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <Contact />
      </main>
      <Footer />
    </>
  );
}
