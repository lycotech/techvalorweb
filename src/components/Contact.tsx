"use client";
import { useState } from "react";
import { site } from "@/config/site";

type Field = "name" | "email" | "message";
const fields: { id: Field; label: string; type?: string }[] = [
  { id: "name", label: "Your name" },
  { id: "email", label: "Email address", type: "email" },
  { id: "message", label: "About your project" },
];
const rules: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? "Please tell us your name" : ""),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter a valid email address"),
  message: (v) => (v.trim().length < 10 ? "A few more details, please (10+ characters)" : ""),
};
const empty: Record<Field, string> = { name: "", email: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = { name: rules.name(values.name), email: rules.email(values.email), message: rules.message(values.message) };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!r.ok) throw new Error();
      setStatus("sent");
      setValues(empty);
    } catch { setStatus("error"); }
  };

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Techvalor, I'd like to discuss a project.")}`;

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="h2">Tell us about your project</h2>
          <p className="mt-4 text-lg text-soft">We reply within one business day.</p>
          <address className="mt-8 space-y-2 not-italic">
            <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><a className="link" href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a></p>
            <p><a className="link" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
            <p><a className="link" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
            <p className="text-soft">{site.address}</p>
          </address>
        </div>

        <form onSubmit={submit} noValidate className="space-y-5">
          {fields.map((f) => {
            const props = {
              id: f.id,
              name: f.id,
              value: values[f.id],
              className: "field",
              "aria-invalid": !!errors[f.id],
              "aria-describedby": errors[f.id] ? `${f.id}-error` : undefined,
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                setValues({ ...values, [f.id]: e.target.value });
                if (errors[f.id]) setErrors({ ...errors, [f.id]: rules[f.id](e.target.value) });
              },
            };
            return (
              <div key={f.id}>
                <label htmlFor={f.id} className="text-sm font-semibold">{f.label}</label>
                {f.id === "message"
                  ? <textarea rows={5} {...props} />
                  : <input type={f.type ?? "text"} autoComplete={f.id} {...props} />}
                {errors[f.id] && <p id={`${f.id}-error`} role="alert" className="mt-1 text-sm text-red-700">{errors[f.id]}</p>}
              </div>
            );
          })}

          <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <p aria-live="polite" className="min-h-6">
            {status === "sent" && "Message sent. We'll be in touch shortly."}
            {status === "error" && <span className="text-red-700">Something went wrong. Please use WhatsApp or email us.</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
