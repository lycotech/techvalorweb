"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";

type Field = "name" | "email" | "message";
const rules: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? "Please tell us your name" : ""),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter a valid email address"),
  message: (v) => (v.trim().length < 10 ? "A few more details, please (10+ characters)" : ""),
};

function FloatingField({
  id, label, type = "text", textarea = false, value, error, onChange, onBlur,
}: {
  id: Field; label: string; type?: string; textarea?: boolean; value: string; error: string;
  onChange: (v: string) => void; onBlur: () => void;
}) {
  const valid = value && !error;
  const common = {
    id, name: id, value, placeholder: " ",
    "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange(e.target.value),
    onBlur,
    className: `peer w-full rounded-xl border bg-white/[.03] px-4 pb-2.5 pt-6 text-base outline-none transition-colors focus:bg-white/[.06] ${
      error ? "border-red-400/70" : valid ? "border-emerald/60" : "border-white/10 focus:border-cyan"
    }`,
  };
  return (
    <motion.div className="relative" animate={error ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
      {textarea ? <textarea rows={5} {...common} /> : <input type={type} autoComplete={id} {...common} />}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 origin-left text-muted transition-all duration-200
          peer-focus:top-2 peer-focus:scale-75 peer-focus:text-cyan
          peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
      {valid && <span className="absolute right-4 top-4 text-emerald" aria-hidden>✓</span>}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-1.5 text-sm text-red-300">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Contact() {
  const [v, setV] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<Field, boolean>>({ name: false, email: false, message: false });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const err = (f: Field) => (touched[f] ? rules[f](v[f]) : "");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if ((Object.keys(rules) as Field[]).some((f) => rules[f](v[f]))) return;
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error();
      setStatus("sent");
      setV({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
    } catch { setStatus("error"); }
  };

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Techvalor, I'd like to discuss a project.")}`;

  return (
    <section id="contact" className="section">
      <div className="absolute left-1/2 top-1/3 -z-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading eyebrow="contact" title={<>Let&apos;s build something <span className="text-gradient">that works</span>.</>}
          text="Tell us about your project. We reply within one business day." />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <form onSubmit={submit} noValidate className="glass relative space-y-5 rounded-3xl p-6 sm:p-9">
              <FloatingField id="name" label="Your name" value={v.name} error={err("name")}
                onChange={(x) => setV({ ...v, name: x })} onBlur={() => setTouched({ ...touched, name: true })} />
              <FloatingField id="email" type="email" label="Email address" value={v.email} error={err("email")}
                onChange={(x) => setV({ ...v, email: x })} onBlur={() => setTouched({ ...touched, email: true })} />
              <FloatingField id="message" textarea label="Tell us about your project" value={v.message} error={err("message")}
                onChange={(x) => setV({ ...v, message: x })} onBlur={() => setTouched({ ...touched, message: true })} />

              <div className="flex flex-wrap items-center gap-4">
                <Magnetic>
                  <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send message →"}
                  </button>
                </Magnetic>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-emerald">
                    <path d="M12 2a10 10 0 00-8.600 15.100L2 22l5-1.300A10 10 0 1012 2zm5.200 14.100c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.2.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.2.400-.2.600-.1l1.900.9c.3.100.5.200.5.300.1.200.1.700-.1 1.200z" />
                  </svg>
                  WhatsApp us
                </a>
              </div>

              <div aria-live="polite" className="min-h-6">
                {status === "sent" && <p className="text-emerald">✓ Message sent. We&apos;ll be in touch shortly.</p>}
                {status === "error" && <p className="text-red-300">Something went wrong. Please try WhatsApp or email us.</p>}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass h-full overflow-hidden rounded-3xl">
              <iframe
                title="Techvalor location in Lagos, Nigeria"
                src={site.mapEmbed}
                loading="lazy"
                className="h-64 w-full border-0 opacity-80 [filter:invert(.92)_hue-rotate(180deg)_saturate(.7)]"
              />
              <div className="space-y-3 p-7">
                <p className="font-display text-xl font-semibold">Lagos HQ</p>
                <p className="text-muted">{site.address}</p>
                <p><a className="text-cyan hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
                <p><a className="text-slate-300 hover:text-white" href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a></p>
                <p><a className="text-slate-300 hover:text-white" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
