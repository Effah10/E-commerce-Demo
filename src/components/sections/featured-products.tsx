import Link from "next/link";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/sections/section-heading";

export function FeaturedProducts() {
  const picks = products.filter((p) => p.badge || p.rating >= 4.8).slice(0, 4);

  return (
    <section className="relative -mt-px overflow-hidden border-t border-brand-green/10 bg-gradient-to-b from-emerald-50/80 via-white to-sky-50/50 bg-brand-dots py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Shop preview"
            title="Featured listings (demo)"
            description="Sample stock with GH₵ figures so clients can picture the real shop. Swap photos and prices when you are ready to sell online."
          />
          <Link
            href="/shop"
            className="hidden shrink-0 rounded-xl bg-gradient-to-r from-brand-green to-brand-green-dark px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-green/25 ring-1 ring-white/20 transition hover:from-brand-green-dark hover:to-brand-green hover:shadow-brand-green/35 lg:inline-flex"
          >
            Browse all items
          </Link>
        </div>

        {/* Mobile / &lt;lg: two products + Visit Shop (desktop unchanged) */}
        <div className="mt-12 lg:hidden">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {picks.slice(0, 2).map((p, index) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="shop"
                priority={index < 2}
              />
            ))}
          </div>
          <Link
            href="/shop"
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-brand-green to-brand-green-dark px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-green/25 ring-1 ring-white/20 transition hover:from-brand-green-dark hover:to-brand-green hover:shadow-brand-green/35"
          >
            Visit Shop
          </Link>
        </div>

        {/* lg+: four products — same as before */}
        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-4">
          {picks.map((p, index) => (
            <ProductCard
              key={p.id}
              product={p}
              priority={index < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
