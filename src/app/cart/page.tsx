"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatGhs } from "@/lib/format-money";

export default function CartPage() {
  const { ready, lines, count, subtotalGhs, increment, decrement, removeLine } =
    useCart();

  if (!ready) {
    return (
      <div className="relative min-h-[40vh] overflow-hidden bg-gradient-to-b from-emerald-100/50 via-white to-sky-100/40 px-4 py-16 text-center text-neutral-500">
        <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-brand-green/10 blur-3xl" />
        <p className="relative">Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-emerald-100/45 via-white to-sky-100/35">
      <div className="pointer-events-none absolute inset-0 bg-brand-dots opacity-40" />
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-56 w-56 rounded-full bg-brand-green/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="rounded-3xl border border-brand-green/15 bg-gradient-to-br from-white/95 to-emerald-50/50 p-6 shadow-elevated shadow-brand-green/10 ring-1 ring-brand-blue/10 sm:p-8">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Your cart
          </h1>
          <p className="mt-2 max-w-xl text-sm text-neutral-600">
            Demo cart for client preview. Adjust quantities or remove lines, then
            continue to demo checkout.
          </p>
        </div>

        {lines.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-brand-green/20 bg-gradient-to-br from-white to-emerald-50/40 p-10 text-center shadow-md shadow-brand-green/5 ring-1 ring-brand-blue/10">
            <p className="text-neutral-700">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-4 inline-flex rounded-xl bg-brand-green px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-green/25 transition hover:bg-brand-green-dark"
            >
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 space-y-4">
              {lines.map((line) => (
                <li
                  key={line.id}
                  className="flex gap-4 rounded-2xl border border-brand-green/12 bg-white/95 p-4 shadow-sm backdrop-blur-sm"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                    <Image
                      src={line.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-neutral-900">{line.name}</p>
                    <p className="mt-1 text-sm text-neutral-600">
                      {formatGhs(line.priceGhs)} each
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <div className="flex items-center rounded-xl border border-neutral-200 bg-neutral-50">
                        <button
                          type="button"
                          onClick={() => decrement(line.id)}
                          className="flex h-9 w-9 items-center justify-center text-neutral-700 transition hover:bg-neutral-200"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => increment(line.id)}
                          className="flex h-9 w-9 items-center justify-center text-neutral-700 transition hover:bg-neutral-200"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.id)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-red-600 transition hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-neutral-500">Line total</p>
                    <p className="font-bold text-neutral-900">
                      {formatGhs(line.priceGhs * line.qty)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-brand-blue/15 bg-gradient-to-br from-white to-emerald-50/40 p-6 shadow-sm">
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Items ({count})</span>
                <span className="font-medium text-neutral-900">
                  {formatGhs(subtotalGhs)}
                </span>
              </div>
              <div className="mt-2 flex justify-between border-t border-neutral-200 pt-3 text-lg font-bold text-neutral-900">
                <span>Total</span>
                <span>{formatGhs(subtotalGhs)}</span>
              </div>
              <p className="mt-3 text-xs text-neutral-500">
                Subtotal and total match in this demo. Taxes or delivery can be
                added in the full build.
              </p>
              <Link
                href="/checkout"
                className="mt-5 flex w-full items-center justify-center rounded-xl bg-neutral-900 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Proceed to demo checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

