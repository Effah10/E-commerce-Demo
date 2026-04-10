"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const company_website = String(fd.get("company_website") ?? "").trim();

    setStatus("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          message: fd.get("message"),
          company_website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        if (data.error === "EMAIL_NOT_CONFIGURED") {
          setErrorMessage(
            "Email is not configured on this deployment yet. Please call us or use WhatsApp — we still want to hear from you."
          );
        } else {
          setErrorMessage(
            data.error ||
              "Something went wrong. Please try again or call us directly."
          );
        }
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-4 rounded-2xl border border-brand-blue/15 bg-white/95 p-5 shadow-sm backdrop-blur-sm sm:p-8"
    >
      {/* Honeypot — leave empty */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="pointer-events-none absolute left-0 top-0 h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 w-full min-w-0 rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/30 transition focus:border-brand-blue focus:ring-2"
            placeholder="Your name"
          />
        </div>
        <div className="min-w-0">
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full min-w-0 rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/30 transition focus:border-brand-blue focus:ring-2"
            placeholder="e.g. 024 XXX XXXX"
          />
        </div>
      </div>
      <div className="min-w-0">
        <label
          htmlFor="email"
          className="block text-xs font-semibold uppercase tracking-wide text-neutral-500"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 w-full min-w-0 rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/30 transition focus:border-brand-blue focus:ring-2"
          placeholder="you@example.com"
        />
      </div>
      <div className="min-w-0">
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wide text-neutral-500"
        >
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full min-w-0 resize-y rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/30 transition focus:border-brand-blue focus:ring-2 sm:min-h-[120px]"
          placeholder="Briefly describe your project or items needed."
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-green py-3 text-sm font-semibold text-white transition hover:bg-brand-green-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[200px] sm:px-8"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
        {status === "loading" ? "Sending…" : "Send message"}
      </button>

      {status === "success" ? (
        <p className="text-sm font-medium text-brand-green-dark" role="status">
          Thank you — your message was sent to our team. We&apos;ll reply as
          soon as we can.
        </p>
      ) : null}

      {status === "error" && errorMessage ? (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      ) : null}

      {status === "idle" || status === "loading" ? (
        <p className="text-xs text-neutral-500">
          Submissions are emailed to{" "}
          <span className="font-medium text-neutral-700">
            gilcolinaenterprise@gmail.com
          </span>{" "}
          when email is configured on the server (Resend or SMTP).
        </p>
      ) : null}
    </form>
  );
}
