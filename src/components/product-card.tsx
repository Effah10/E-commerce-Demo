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
    ? "group flex flex-col overflow-hidden rounded-lg border border-neutral-200/90 bg-white shadow-sm transition duration-300 hover:shadow-md lg:rounded-2xl lg:hover:-translate-y-1 lg:hover:shadow-lg lg:hover:shadow-neutral-900/10"
    : "group flex flex-col overflow-hidden rounded-2xl border border-brand-green/14 bg-gradient-to-br from-white to-emerald-50/35 shadow-md shadow-neutral-900/5 ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1.5 hover:border-brand-green/35 hover:shadow-card-hover";

  return (
    <article className={shell}>
      <div
        className={
          isShop
            ? "relative aspect-square bg-neutral-100 lg:aspect-[4/3]"
            : "relative aspect-[4/3] bg-neutral-100"
        }
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          className={`object-cover ${isShop ? "transition duration-500 lg:group-hover:scale-[1.02]" : "transition duration-500 group-hover:scale-[1.03]"}`}
          sizes={
            isShop
              ? "(max-width:1023px) 45vw, 33vw"
              : "(max-width:768px) 100vw, 33vw"
          }
        />
        {product.badge ? (
          <span
            className={`absolute rounded-full font-semibold text-white ${
              isShop
                ? "left-1.5 top-1.5 bg-brand-green px-1.5 py-px text-[9px] shadow-sm lg:left-3 lg:top-3 lg:px-2.5 lg:py-0.5 lg:text-xs"
                : "left-3 top-3 bg-neutral-900 px-2.5 py-0.5 text-xs"
            }`}
          >
            {product.badge}
          </span>
        ) : null}

        {isShop ? (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition duration-300 lg:group-hover:opacity-100" />
        ) : null}

        {isShop ? (
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-center gap-2 opacity-0 transition duration-300 lg:flex lg:group-hover:pointer-events-auto lg:group-hover:opacity-100">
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
      <div
        className={
          isShop
            ? "flex flex-1 flex-col p-2 lg:p-5"
            : "flex flex-1 flex-col p-4 sm:p-5"
        }
      >
        <p
          className={`font-medium uppercase tracking-wide ${
            isShop
              ? "line-clamp-1 text-[9px] leading-tight text-neutral-500 lg:text-xs"
              : "text-xs text-brand-blue"
          }`}
        >
          {categoryLabels[product.category]}
        </p>
        <h3
          className={
            isShop
              ? "mt-0.5 line-clamp-2 text-[11px] font-semibold leading-snug text-neutral-900 lg:mt-1 lg:text-base lg:leading-normal"
              : "mt-1 line-clamp-2 text-base font-semibold text-neutral-900"
          }
        >
          {product.name}
        </h3>
        <div
          className={
            isShop
              ? "mt-1 flex items-center gap-0.5 text-amber-500 lg:mt-2 lg:gap-1"
              : "mt-2 flex items-center gap-1 text-amber-500"
          }
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`${
                isShop
                  ? "h-2.5 w-2.5 lg:h-3.5 lg:w-3.5"
                  : "h-3.5 w-3.5"
              } ${
                i < Math.round(product.rating)
                  ? "fill-current"
                  : "fill-neutral-200 text-neutral-200"
              }`}
            />
          ))}
          <span
            className={
              isShop
                ? "ml-0.5 text-[9px] text-neutral-500 lg:ml-1 lg:text-xs"
                : "ml-1 text-xs text-neutral-500"
            }
          >
            ({product.reviews})
          </span>
        </div>
        <p
          className={
            isShop
              ? "mt-1.5 text-sm font-bold leading-none text-neutral-900 lg:mt-3 lg:text-lg"
              : "mt-3 text-lg font-bold text-neutral-900"
          }
        >
          {formatGhs(product.priceGhs)}
        </p>
        <div
          className={
            isShop
              ? "mt-auto flex flex-col gap-1.5 pt-2 lg:mt-auto lg:flex-row lg:flex-wrap lg:gap-2 lg:pt-4"
              : "mt-auto flex flex-wrap gap-2 pt-4"
          }
        >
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
            className={
              isShop
                ? "inline-flex w-full items-center justify-center rounded-lg bg-brand-green px-2 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-brand-green-dark lg:inline-flex lg:flex-1 lg:rounded-xl lg:px-4 lg:py-2.5 lg:text-sm"
                : "inline-flex flex-1 items-center justify-center rounded-xl bg-brand-green px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-green-dark"
            }
          >
            Add to cart
          </button>
          <a
            href="/contact"
            className={
              isShop
                ? "hidden items-center justify-center rounded-lg border border-neutral-200 px-2 py-1.5 text-center text-[10px] font-semibold text-neutral-800 transition hover:border-brand-blue hover:text-brand-blue-dark lg:inline-flex lg:rounded-xl lg:px-4 lg:py-2.5 lg:text-sm"
                : "inline-flex items-center justify-center rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-brand-blue hover:text-brand-blue-dark"
            }
          >
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
