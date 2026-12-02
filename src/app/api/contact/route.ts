import { NextResponse } from "next/server";
import { site } from "@/config/site";

/**
 * Contact endpoint. Validates input; every message is addressed to site.email (info@).
 * TODO: actually deliver it (Resend / SendGrid / SMTP). Until then it only logs.
 */
export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    const okEmail = typeof email === "string" && /^\S+@\S+\.\S+$/.test(email);
    if (typeof name !== "string" || name.trim().length < 2 || !okEmail || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
    }
    const mail = { to: site.email, replyTo: email, subject: `New enquiry from ${name}`, text: message };
    console.log("[contact]", mail);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
