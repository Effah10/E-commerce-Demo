import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, SITE } from "@/lib/data";
import { ServiceIcon } from "@/components/service-icon";
import { SectionHeading } from "@/components/sections/section-heading";

export const metadata: Metadata = {
  title: "Services",
  description: `All service categories offered by ${SITE.name} in Accra: curtains, beddings, electrics, CCTV, fire, AC, refrigeration.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-b from-sky-50/30 via-white to-emerald-50/35">
      <section className="border-b border-brand-blue/10 bg-white/80 py-14 backdrop-blur-sm sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Everything we cover"
            description="Seven categories, one coordinated team. Use this page to align stakeholders on scope before site features expand into quotes and online checkout."
          />
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.id}
                className="flex flex-col rounded-2xl border border-brand-green/12 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-card"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green/15 to-brand-blue/10 text-brand-green-dark">
                  <ServiceIcon icon={s.icon} className="h-7 w-7" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-neutral-900">
                  {s.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {s.description}
                </p>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:gap-2"
                >
                  See related shop items
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-brand-blue/15 bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/50 p-8 text-center shadow-sm sm:p-10">
            <h3 className="text-lg font-semibold text-neutral-900">
              Need something tailored?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-600">
              Share measurements, photos, or a bill of quantities. We will
              advise on the fastest route to supply and installation.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
