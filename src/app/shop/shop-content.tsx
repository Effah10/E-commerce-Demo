"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Headphones,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import {
  categoryLabels,
  products,
  type ServiceCategory,
  SITE,
} from "@/lib/data";

const allKey = "all" as const;
const CATEGORY_KEYS = Object.keys(categoryLabels) as ServiceCategory[];

function isServiceCategory(v: string): v is ServiceCategory {
  return CATEGORY_KEYS.includes(v as ServiceCategory);
}

const heroImageProduct =
  products.find((p) => p.id === "p8") ?? products[0] ?? null;

const valueProps = [
  {
    icon: Headphones,
    title: "Responsive",
    subtitle: "Clear updates when you need them",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    subtitle: "Demo cart & checkout flow",
  },
  {
    icon: Truck,
    title: "Accra-first",
    subtitle: "Rooted in Tse Addo operations",
  },
  {
    icon: Sparkles,
    title: "Transparent",
    subtitle: "GH₵ shown for planning",
  },
];

function matchesSearch(
  product: (typeof products)[number],
  q: string,
  categoryLabel: string
) {
  if (!q.trim()) return true;
  const needle = q.trim().toLowerCase();
  const hay = [
    product.name,
    categoryLabel,
    product.badge ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

export function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");

  /** Category filter is driven by `?category=` so hero links and shop pills stay in sync. */
  const cat = useMemo((): ServiceCategory | typeof allKey => {
    const fromUrl = searchParams.get("category");
    return fromUrl && isServiceCategory(fromUrl) ? fromUrl : allKey;
  }, [searchParams]);

  function setCategory(next: ServiceCategory | typeof allKey) {
    if (next === allKey) {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${next}`, { scroll: false });
    }
  }

  const byCategory = useMemo(() => {
    if (cat === allKey) return products;
    return products.filter((p) => p.category === cat);
  }, [cat]);

  const filtered = useMemo(() => {
    return byCategory.filter((p) =>
      matchesSearch(p, query, categoryLabels[p.category])
    );
  }, [byCategory, query]);

  const categories = Object.entries(categoryLabels) as [
    ServiceCategory,
    string,
  ][];

  return (
    <div className="bg-neutral-mesh pb-2">
      {/* Hero — neutral shell, brand accents on CTAs only */}
      <section className="border-b border-neutral-200/90">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-neutral-100 shadow-sm ring-1 ring-black/[0.03]">
            <div className="grid gap-0 lg:grid-cols-[1fr_min(46%,420px)] lg:items-stretch">
              <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:py-14">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  {SITE.shortName} · shop demo
                </p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.35rem] lg:leading-[1.15]">
                  Your one-stop supply partner for home &amp; business
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                  Browse mock listings with real GH₵ figures for client preview.
                  Add to cart to walk through the full demo checkout.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center rounded-2xl bg-brand-green px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-green/20 transition hover:bg-brand-green-dark"
                  >
                    Shop now
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-2xl border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-800 transition hover:border-brand-blue hover:text-brand-blue-dark"
                  >
                    Request a quote
                  </Link>
                </div>
              </div>
              <div className="relative min-h-[220px] bg-neutral-200/60 lg:min-h-full">
                {heroImageProduct ? (
                  <Image
                    src={heroImageProduct.image}
                    alt={heroImageProduct.name}
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 420px"
                    priority
                  />
                ) : (
                  <div className="flex h-full min-h-[220px] items-center justify-center bg-neutral-200 text-neutral-500">
                    Product image
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent lg:bg-gradient-to-l" />
              </div>
            </div>
          </div>

          {/* Value props */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-neutral-200 bg-white/90 px-4 py-4 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-brand-green">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">{title}</p>
                  <p className="mt-0.5 text-xs text-neutral-600">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters + grid */}
      <section id="catalog" className="scroll-mt-24 border-b border-neutral-200/80">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                Featured products
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                {query.trim() ? (
                  <>
                    <span className="font-semibold text-neutral-800">
                      {filtered.length}
                    </span>{" "}
                    {filtered.length === 1 ? "match" : "matches"}
                    {filtered.length < byCategory.length ? (
                      <span className="text-neutral-500">
                        {" "}
                        (of {byCategory.length} with current filter)
                      </span>
                    ) : null}
                    {" · "}Refine search or categories
                  </>
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-neutral-800">
                      {filtered.length}
                    </span>{" "}
                    items · search or filter below
                  </>
                )}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-blue transition hover:text-brand-blue-dark"
            >
              Need something custom?
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm ring-1 ring-black/[0.02] sm:p-4">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <div className="relative flex items-center gap-2">
              <div className="pointer-events-none absolute left-4 flex h-10 w-10 items-center justify-center text-neutral-400">
                <Search className="h-5 w-5" aria-hidden />
              </div>
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product name, category, or keyword…"
                autoComplete="off"
                className="min-h-[48px] w-full min-w-0 rounded-xl border border-neutral-200 bg-neutral-50/80 py-3 pl-12 pr-12 text-sm text-neutral-900 shadow-inner outline-none transition placeholder:text-neutral-400 focus:border-brand-blue/40 focus:bg-white focus:ring-2 focus:ring-brand-blue/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              ) : null}
            </div>
            <p className="mt-2.5 px-1 text-xs text-neutral-500">
              Tip: try &quot;curtain&quot;, &quot;CCTV&quot;, &quot;AC&quot;, or a
              price-related word from the listing title.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
            <button
              type="button"
              onClick={() => setCategory(allKey)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                cat === allKey
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              All
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  cat === key
                    ? "bg-brand-green text-white shadow-sm"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
            {filtered.map((p, index) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="shop"
                priority={index < 4}
              />
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white/90 px-6 py-10 text-center">
              <p className="text-sm font-medium text-neutral-800">
                No products match your search
                {cat !== allKey ? " in this category" : ""}.
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                Try a different keyword or{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory(allKey);
                  }}
                  className="font-semibold text-brand-blue underline-offset-2 hover:underline"
                >
                  clear search and show all
                </button>
                .
              </p>
            </div>
          ) : null}

          {/* Mini trust strip — structural, not tinted */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-dashed border-neutral-300 bg-white/80 px-4 py-4 text-xs text-neutral-500">
            <Package className="h-4 w-4 text-neutral-400" aria-hidden />
            <span>
              Demo stock for presentation — swap photos and prices when you go
              live.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
