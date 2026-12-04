import Image from "next/image";
import { clients, partners } from "@/config/site";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default function Work() {
  const pictured = clients.filter((c) => c.image);
  const others = clients.filter((c) => !c.image);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="h2">Clients we&apos;ve built for</h2>

        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {pictured.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block">
                <Image
                  src={c.image!}
                  alt={`Home page of the ${c.name} website`}
                  width={1200}
                  height={750}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="w-full border border-line transition-colors group-hover:border-ink"
                />
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-xl font-semibold group-hover:text-brand">{c.name}</span>
                  <span className="text-sm text-soft">{c.sector}</span>
                </span>
              </a>
              <p className="mt-1 text-soft">{c.work}</p>
              {c.url && (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">
                  {host(c.url)}
                </a>
              )}
            </li>
          ))}
        </ul>

        {others.length > 0 && (
          <>
            <h3 className="mt-16 text-xl font-semibold">Also</h3>
            <ul className="mt-4 border-b border-line">
              {others.map((c) => (
                <li key={c.name} className="grid gap-1 border-t border-line py-4 md:grid-cols-[1fr_2fr] md:gap-8">
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-soft">{c.work}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-10">
          <span className="font-semibold">Partners: </span>
          {partners.map((p, i) => (
            <span key={p.name}>
              {i > 0 && ", "}
              {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">{p.name}</a> : p.name}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
