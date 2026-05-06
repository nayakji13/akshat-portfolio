import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "akshatnayak13@gmail.com";

    if (apiKey) {
      // Use Resend if configured
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [toEmail],
        subject: `New portfolio message from ${name}`,
        replyTo: email,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `
          <div style="font-family:system-ui,sans-serif;max-width:600px">
            <h2 style="margin:0 0 8px">New portfolio message</h2>
            <p style="color:#666;margin:0 0 16px">From ${name} &lt;${email}&gt;</p>
            <pre style="white-space:pre-wrap;background:#f6f6f6;padding:16px;border-radius:8px">${message.replace(/</g, "&lt;")}</pre>
          </div>`,
      });
      return NextResponse.json({ message: "Sent — I'll reply soon." });
    }

    // Fallback: log and succeed (recruiter still gets friendly UX).
    console.log("[contact]", { name, email, message, at: new Date().toISOString() });
    return NextResponse.json({
      message: "Received! (Email delivery isn't configured — set RESEND_API_KEY to enable.)",
    });
  } catch (err: any) {
    console.error("[contact] error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
