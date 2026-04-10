"use client";

import Image from "next/image";
import { Heart, Share2, ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/lib/data";
import { categoryLabels } from "@/lib/data";
import { formatGhs } from "@/lib/format-money";

type Variant = "default" | "shop";

export function ProductCard({
  product,
  variant = "default",
  /** Set for first visible grid items so Next.js can optimize LCP (above-the-fold). */
  priority = false,
}: {
  product: Product;
  variant?: Variant;
  priority?: boolean;
}) {
  const { addItem } = useCart();

  const isShop = variant === "shop";

  const shell = isShop
    ? "group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-900/10"
    : "group flex flex-col overflow-hidden rounded-2xl border border-brand-green/14 bg-gradient-to-br from-white to-emerald-50/35 shadow-md shadow-neutral-900/5 ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1.5 hover:border-brand-green/35 hover:shadow-card-hover";

  return (
    <article className={shell}>
      <div className="relative aspect-[4/3] bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          className={`object-cover ${isShop ? "transition duration-500 group-hover:scale-[1.02]" : "transition duration-500 group-hover:scale-[1.03]"}`}
          sizes="(max-width:768px) 100vw, 33vw"
        />
        {product.badge ? (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${
              isShop ? "bg-brand-green shadow-sm" : "bg-neutral-900"
            }`}
          >
            {product.badge}
          </span>
        ) : null}

        {isShop ? (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        ) : null}

        {isShop ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: product.id,
                  name: product.name,
                  priceGhs: product.priceGhs,
                  image: product.image,
                })
              }
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg ring-1 ring-black/5 transition hover:bg-brand-green hover:text-white"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-neutral-700 shadow-lg ring-1 ring-black/5 transition hover:text-red-600"
              aria-label="Save to wishlist (demo)"
            >
              <Heart className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-neutral-700 shadow-lg ring-1 ring-black/5 transition hover:text-brand-blue"
              aria-label="Share product"
              onClick={() => {
                const shareData = {
                  title: product.name,
                  text: `${product.name} — ${formatGhs(product.priceGhs)}`,
                  url:
                    typeof window !== "undefined"
                      ? window.location.href
                      : "",
                };
                if (
                  typeof navigator !== "undefined" &&
                  typeof navigator.share === "function"
                ) {
                  void navigator.share(shareData).catch(() => {});
                } else if (navigator.clipboard?.writeText) {
                  void navigator.clipboard.writeText(shareData.url);
                }
              }}
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p
          className={`text-xs font-medium uppercase tracking-wide ${isShop ? "text-neutral-500" : "text-brand-blue"}`}
        >
          {categoryLabels[product.category]}
        </p>
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-neutral-900">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < Math.round(product.rating)
                  ? "fill-current"
                  : "fill-neutral-200 text-neutral-200"
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-neutral-500">
            ({product.reviews})
          </span>
        </div>
        <p className="mt-3 text-lg font-bold text-neutral-900">
          {formatGhs(product.priceGhs)}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <button
            type="button"
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                priceGhs: product.priceGhs,
                image: product.image,
              })
            }
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-green px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-green-dark"
          >
            Add to cart
          </button>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-brand-blue hover:text-brand-blue-dark"
          >
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
