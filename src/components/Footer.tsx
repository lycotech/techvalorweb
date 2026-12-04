import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-sm text-paper">
      <div className="wrap flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {site.name}, {site.address}</p>
        <nav aria-label="Social" className="flex flex-wrap gap-6">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
