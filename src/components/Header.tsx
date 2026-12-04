"use client";
import { useState } from "react";
import { nav, site } from "@/config/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-paper"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Logo size={44} />
          <span className="text-lg font-semibold">{site.short}</span>
        </a>

        <nav aria-label="Primary" className="hidden gap-8 text-sm font-medium md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="underline-offset-4 hover:text-brand hover:underline">{n.label}</a>
          ))}
        </nav>

        <button
          className="rounded-sm border border-ink px-3 py-2 text-sm font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap border-t border-line pb-3 md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-lg last:border-b-0">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
