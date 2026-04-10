import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description: `Learn about ${SITE.name}, a general services company based in Tse Addo, Accra.`,
};

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-emerald-50/40 via-white to-sky-50/35">
      <section className="border-b border-brand-green/10 bg-white/85 py-14 backdrop-blur-sm sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
            About
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            A Ghanaian general services partner you can brief with confidence.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600">
            {SITE.name} supplies and supports essential building and lifestyle
            categories so property owners and small businesses can move faster
            with fewer vendors.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="space-y-5 text-neutral-600">
            <h2 className="text-2xl font-bold text-neutral-900">
              Company overview
            </h2>
            <p>
              From our office on Newcastle Street, Tse Addo, we serve Accra with
              a practical mix of interior finishes, electrical accessories,
              security, fire and safety awareness, and climate solutions. This
              demo site shows how a full digital presence could present your
              range with clear categories, strong photography, and buying paths
              that start with a simple enquiry.
            </p>
            <p>
              Whether you are refreshing a home, fitting out a small office, or
              planning staged upgrades, we focus on straightforward
              recommendations and workmanship you can stand behind.
            </p>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {services.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center gap-2 rounded-lg border border-brand-green/12 bg-white/80 px-3 py-2 backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-blue/15 shadow-card">
            <Image
              src="/images/inspirational2.png"
              alt="Interior inspiration"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-950 py-14 text-white sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Our service promise
              </h2>
              <p className="mt-4 text-neutral-300">
                Clear scope. Honest timelines. Visible quality. We treat every
                engagement as part of a long term relationship, not a rushed
                once off job, so your space stays functional and presentable.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">
                Visit or call
              </p>
              <p className="mt-2 text-lg font-semibold">{SITE.address}</p>
              <p className="text-neutral-300">{SITE.city}</p>
              <p className="mt-1 text-sm text-neutral-400">GPS: {SITE.gps}</p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-xl bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-green-dark"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
