import { footerLinks, site } from "@/config/site";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-5 pb-10 pt-16 md:px-8">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={32} />
              <span className="font-display text-lg font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">{site.tagline}</p>
          </div>

          {footerLinks.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="eyebrow mb-4 !text-slate-400">{g.title}</p>
              <ul className="space-y-2 text-sm">
                {g.links.map((l) => (
                  <li key={l.label}><a href={l.href} className="text-slate-300 transition-colors hover:text-cyan">{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Social">
            <p className="eyebrow mb-4 !text-slate-400">Follow</p>
            <ul className="space-y-2 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-cyan">{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-3 font-mono text-xs" role="status">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 animate-pulseRing rounded-full bg-emerald" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald" />
            </span>
            System status: all systems operational
          </p>
        </div>
        <p className="mt-6 text-center font-mono text-[11px] text-slate-600">
          psst… type <span className="text-slate-400">help</span> or press Ctrl/⌘ + K
        </p>
      </div>
    </footer>
  );
}
