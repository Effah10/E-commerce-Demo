import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { Resend } from "resend";

const DEFAULT_TO = "gilcolinaenterprise@gmail.com";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 200);
  const phone = String(body.phone ?? "").trim().slice(0, 40);
  const email = String(body.email ?? "").trim().slice(0, 320);
  const message = String(body.message ?? "").trim().slice(0, 8000);
  const honeypot = String(body.company_website ?? "").trim();

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk) {
    return NextResponse.json(
      { error: "Please enter your name and a valid email address." },
      { status: 400 }
    );
  }
  if (!message) {
    return NextResponse.json(
      { error: "Please enter your message." },
      { status: 400 }
    );
  }

  const to = process.env.CONTACT_EMAIL_TO?.trim() || DEFAULT_TO;
  const subject = `Website enquiry from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "(not provided)"}`,
    "",
    message,
  ].join("\n");

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "(not provided)")}</p>
    <hr />
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from:
          process.env.RESEND_FROM?.trim() ||
          "GILCOLINA Website <onboarding@resend.dev>",
        to: [to],
        replyTo: email,
        subject,
        text,
        html,
      });
      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json(
          { error: "Could not send message. Please try again or call us." },
          { status: 502 }
        );
      }
    } else if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: `"GILCOLINA Website" <${process.env.SMTP_USER}>`,
        to,
        replyTo: email,
        subject,
        text,
        html,
      });
    } else {
      return NextResponse.json(
        {
          error: "EMAIL_NOT_CONFIGURED",
          message:
            "Email delivery is not configured on this server. Add RESEND_API_KEY or SMTP settings in your environment.",
        },
        { status: 503 }
      );
    }
  } catch (e) {
    console.error("Contact mail error:", e);
    return NextResponse.json(
      { error: "Could not send message. Please try again or call us." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
