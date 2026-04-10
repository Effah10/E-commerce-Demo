import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ShieldCheck,
  Wind,
  Zap,
} from "lucide-react";
import { SITE } from "@/lib/data";
import { HeroHeadlineRotator } from "@/components/sections/hero-headline-rotator";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="flex min-h-[min(92vh,860px)] flex-col lg:min-h-[min(88vh,820px)] lg:flex-row lg:items-stretch">
        {/* Left: brand greens (curve on large screens via rounded corner + overlap) */}
        <div className="relative z-10 flex flex-1 flex-col justify-center bg-gradient-to-br from-emerald-950 via-[#0c4a2e] to-emerald-950 px-5 py-14 sm:px-10 lg:max-w-[min(52%,560px)] lg:rounded-br-[3.5rem] lg:py-20 lg:shadow-2xl lg:shadow-emerald-950/40 xl:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_20%,rgba(34,197,94,0.18),transparent)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_90%,rgba(14,165,233,0.1),transparent)]" />

          <div className="relative max-w-xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-100 shadow-sm backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-green" />
              Accra · Tse Addo · Trusted general services
            </div>

            <div className="inline-flex rounded-2xl border border-white/25 bg-white/95 px-4 py-3 shadow-lg shadow-black/20 ring-1 ring-white/40">
              <Image
                src="/images/logo.png"
                alt={SITE.name}
                width={260}
                height={64}
                className="h-10 w-auto sm:h-11"
                priority
              />
            </div>

            <p
              className="text-sm text-emerald-200/90"
              suppressHydrationWarning
            >
              {`Office: ${SITE.address}, ${SITE.city} · GPS ${SITE.gps}`}
            </p>

            <HeroHeadlineRotator />

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-green/35 ring-1 ring-white/10 transition hover:bg-brand-green-dark hover:shadow-brand-green/50"
              >
                View shop demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-md transition hover:border-brand-blue hover:bg-brand-blue/25"
              >
                Request a quote
              </Link>
            </div>
          </div>
        </div>

        {/* Right panel: light surface, icons, no hero photos (split feels like UMaT-style portal) */}
        <div className="relative flex flex-1 flex-col justify-center bg-gradient-to-b from-white via-emerald-50/20 to-sky-50/30 lg:min-w-0">
          <div
            className="pointer-events-none absolute -top-px left-0 right-0 z-[1] h-10 overflow-hidden text-emerald-50 lg:hidden"
            aria-hidden
          >
            <svg
              className="absolute bottom-0 w-full"
              viewBox="0 0 1440 40"
              preserveAspectRatio="none"
            >
              <path
                fill="currentColor"
                d="M0,40 L0,8 Q720,36 1440,0 L1440,40 Z"
              />
            </svg>
          </div>

          <div className="pointer-events-none absolute inset-0 bg-brand-dots opacity-[0.35]" />

          <div className="relative z-[2] flex flex-col justify-center gap-8 px-5 py-12 sm:px-10 lg:py-20 lg:pl-10 lg:pr-14">
            <div className="rounded-3xl border border-brand-green/15 bg-gradient-to-br from-white to-emerald-50/50 p-6 shadow-elevated shadow-brand-green/10 ring-1 ring-brand-blue/5">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">
                What we cover
              </p>
              <p className="mt-2 text-lg font-semibold text-neutral-900">
                Curtains to CCTV, AC to electricals
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Browse the shop demo or talk to us about supply and installation
                for your space.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <Link
                  href="/shop?category=cctv"
                  className="flex flex-col items-center rounded-2xl border border-brand-green/15 bg-white/80 py-3 shadow-sm transition hover:border-brand-blue/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                    <Camera className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-2 text-center text-[11px] font-medium text-neutral-700">
                    CCTV
                  </span>
                </Link>
                <Link
                  href="/shop?category=ac"
                  className="flex flex-col items-center rounded-2xl border border-brand-green/15 bg-white/80 py-3 shadow-sm transition hover:border-brand-blue/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Wind className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-2 text-center text-[11px] font-medium text-neutral-700">
                    AC
                  </span>
                </Link>
                <Link
                  href="/shop?category=electric"
                  className="flex flex-col items-center rounded-2xl border border-brand-green/15 bg-white/80 py-3 shadow-sm transition hover:border-brand-blue/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-dark">
                    <Zap className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-2 text-center text-[11px] font-medium text-neutral-700">
                    Electric
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-neutral-200/80 bg-gradient-to-r from-sky-50/80 to-white px-4 py-3 shadow-sm">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-brand-green/20 bg-white shadow-inner">
                <Image
                  src="/images/sublogo.png"
                  alt=""
                  width={56}
                  height={56}
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  {SITE.shortName} demo experience
                </p>
                <p className="text-xs text-neutral-600">
                  Cart, checkout, and GILCO assistant are live for presentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
