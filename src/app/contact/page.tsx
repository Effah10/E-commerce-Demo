import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { MAPS } from "@/lib/maps";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name} in Tse Addo, Accra. Phone ${SITE.phoneDisplay}. GPS ${SITE.gps}.`,
};

export default function ContactPage() {
  return (
    <div className="min-w-0 overflow-x-hidden bg-gradient-to-b from-sky-50/40 via-transparent to-emerald-50/30">
      <section className="border-b border-brand-green/10 bg-white/85 py-10 backdrop-blur-sm sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            Let&apos;s talk about your next project
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-neutral-600 sm:text-base">
            Reach us by phone, form, or visit the office. Messages go to{" "}
            <span className="font-medium text-neutral-800">
              gilcolinaenterprise@gmail.com
            </span>{" "}
            when the site&apos;s email service is configured.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Mobile: form first; desktop: form right */}
          <aside className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-2">
            <div className="rounded-2xl border border-brand-green/15 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
              <h2 className="text-lg font-semibold text-neutral-900">
                Office &amp; phone
              </h2>
              <ul className="mt-4 space-y-4 text-sm text-neutral-600">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                  <span>
                    <span className="font-medium text-neutral-900">
                      {SITE.name}
                    </span>
                    <br />
                    {SITE.address}
                    <br />
                    {SITE.city}
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-xs font-bold text-brand-blue">
                    GPS
                  </span>
                  <span>
                    <span className="font-medium text-neutral-900">
                      Digital address
                    </span>
                    <br />
                    {SITE.gps}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  <a
                    href={`tel:+233${SITE.phone.replace(/^0/, "")}`}
                    className="font-semibold text-neutral-900 hover:text-brand-blue"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 text-xs font-bold uppercase text-brand-green">
                    Mail
                  </span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-words font-semibold text-neutral-900 hover:text-brand-blue"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-blue/15 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
              <p className="text-sm font-semibold text-neutral-900">
                Social and chat
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Tap an icon to open Instagram, email, X, or WhatsApp.
              </p>
              <div className="mt-4">
                <SocialLinks variant="contact" />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-brand-blue/20 bg-sky-50/50 shadow-sm ring-1 ring-brand-blue/10">
              <div className="relative aspect-[4/3] w-full min-h-[200px] sm:aspect-[16/10] sm:min-h-[240px]">
                <iframe
                  title={`${SITE.name} on Google Maps`}
                  src={MAPS.embedUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-blue/15 bg-white/80 px-3 py-2.5 sm:px-4">
                <p className="text-xs text-neutral-600">
                  Newcastle Street, Tse Addo ·{" "}
                  <span className="font-mono text-neutral-700">{SITE.gps}</span>
                </p>
                <Link
                  href={MAPS.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-blue-dark"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          </aside>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
