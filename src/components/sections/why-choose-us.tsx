import { CheckCircle2 } from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import { SectionHeading } from "@/components/sections/section-heading";

export function WhyChooseUs() {
  return (
    <section className="relative -mt-px overflow-hidden border-b border-brand-blue/10 bg-gradient-to-br from-sky-50/70 via-white to-emerald-50/50 bg-brand-dots-blue py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 rounded-full bg-brand-blue/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-brand-green/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Why GILCOLINA"
            title="Built for real projects in Accra"
            description="Plain language, realistic schedules, and workmanship you can point to. That is how you keep clients and family members aligned without drama."
          />
          <ul className="space-y-5">
            {whyChooseUs.map((item) => (
              <li
                key={item.title}
                className="flex gap-4 rounded-2xl border border-brand-blue/12 bg-white/90 p-5 shadow-md shadow-neutral-900/5 ring-1 ring-black/[0.03] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-green/25 hover:bg-white hover:shadow-elevated"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green ring-1 ring-brand-green/15">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
