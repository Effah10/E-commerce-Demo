import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { ServiceIcon } from "@/components/service-icon";
import { SectionHeading } from "@/components/sections/section-heading";

export function FeaturedServices() {
  const featured = services;

  return (
    <section className="relative -mt-px overflow-hidden border-b border-brand-green/10 bg-gradient-to-b from-emerald-50 via-white to-sky-50/45 bg-brand-dots py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-emerald-100/30 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-sky-50/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="General services, delivered with care"
          description="Seven clear categories that cover comfort, safety, and the building services people notice first. Ideal for home refreshes and modest commercial fit outs alike."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((s, i) => (
            <div
              key={s.id}
              className="group flex flex-col rounded-2xl border border-brand-green/15 bg-white/95 p-6 shadow-md shadow-neutral-900/5 ring-1 ring-black/[0.04] backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-green/40 hover:bg-white hover:shadow-card-hover"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green/15 to-brand-blue/10 text-brand-green-dark shadow-sm ring-1 ring-brand-green/10 transition group-hover:from-brand-green/25 group-hover:to-brand-blue/15">
                <ServiceIcon icon={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                {s.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                {s.description}
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue transition group-hover:gap-2 group-hover:text-brand-green-dark"
              >
                See all services
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="rounded-xl border border-brand-green/25 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-brand-green hover:bg-brand-green/5 hover:text-brand-green-dark hover:shadow-md"
          >
            View full services list
          </Link>
        </div>
      </div>
    </section>
  );
}
