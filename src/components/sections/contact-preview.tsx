import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/data";

export function ContactPreview() {
  return (
    <section className="relative -mt-px overflow-hidden bg-gradient-to-b from-neutral-950 via-[#0a1612] to-neutral-950 py-8 text-white sm:py-10 lg:py-11">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,197,94,0.15),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_100%,rgba(14,165,233,0.08),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-brand-dots opacity-[0.12]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] p-6 shadow-elevated shadow-black/40 backdrop-blur-sm sm:gap-8 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to discuss your project?
            </h2>
            <p className="mt-3 max-w-md text-neutral-300">
              Call or step into our Tse Addo office. The form here is visual only
              for now. Your team can hook it to email or a CRM when you go live.
            </p>
            <div className="mt-5 space-y-3 text-sm sm:mt-6">
              <div className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-brand-blue/30">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a
                    href={`tel:+233${SITE.phone.replace(/^0/, "")}`}
                    className="text-neutral-200 hover:text-white"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-brand-green/30">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                <div>
                  <p className="font-semibold">Office</p>
                  <p className="text-neutral-200">
                    {SITE.address}
                    <br />
                    {SITE.city}
                  </p>
                  <p className="mt-1 text-neutral-400">GPS: {SITE.gps}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-xl bg-brand-green px-6 py-4 text-center text-base font-semibold text-white shadow-lg shadow-brand-green/35 ring-1 ring-white/10 transition hover:bg-brand-green-dark hover:shadow-brand-green/45 sm:w-auto"
            >
              Open contact page
            </Link>
            <p className="mt-4 text-center text-xs text-neutral-500 lg:text-left">
              Professional demo for {SITE.shortName}. Nothing leaves this
              preview build yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
