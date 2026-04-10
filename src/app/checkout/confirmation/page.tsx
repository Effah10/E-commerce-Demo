"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatGhs } from "@/lib/format-money";
import { clearOrder, readOrder, type SavedOrder } from "@/lib/order-storage";
import { SITE } from "@/lib/data";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<SavedOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const o = readOrder();
    setOrder(o ?? null);
    if (o) clearOrder();
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-neutral-500">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">No order found</h1>
        <p className="mt-2 text-neutral-600">
          Start from the shop, add items to your cart, and complete demo
          checkout to see a confirmation here.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-xl bg-brand-green px-5 py-3 text-sm font-semibold text-white hover:bg-brand-green-dark"
        >
          Go to shop
        </Link>
      </div>
    );
  }

  const d = new Date(order.submittedAt);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-white to-sky-50/40 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-green/20 bg-white/95 p-6 shadow-lg backdrop-blur-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-green">
            Order received (demo)
          </p>
          <h1 className="mt-2 text-3xl font-bold text-neutral-900">
            Thank you, {order.customer.fullName.split(" ")[0] || "there"}
          </h1>
          <p className="mt-2 text-neutral-600">
            Your demo order is recorded for this session only.{" "}
            <strong className="text-neutral-800">
              Demo checkout only. Payment integration will be activated in the
              full version.
            </strong>
          </p>

          <div className="mt-6 rounded-xl bg-neutral-50 px-4 py-3 text-sm">
            <p>
              <span className="text-neutral-500">Order number</span>{" "}
              <span className="font-mono font-semibold text-neutral-900">
                {order.orderId}
              </span>
            </p>
            <p className="mt-1 text-neutral-600">
              Placed {d.toLocaleString("en-GH", { dateStyle: "medium", timeStyle: "short" })}
            </p>
          </div>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Items
          </h2>
          <ul className="mt-3 divide-y divide-neutral-100">
            {order.lines.map((line) => (
              <li
                key={line.id}
                className="flex gap-3 py-3 first:pt-0"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                  <Image
                    src={line.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-neutral-900">{line.name}</p>
                  <p className="text-sm text-neutral-500">
                    Qty {line.qty} × {formatGhs(line.priceGhs)}
                  </p>
                </div>
                <p className="font-semibold text-neutral-900">
                  {formatGhs(line.priceGhs * line.qty)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between border-t border-neutral-200 pt-4 text-lg font-bold text-neutral-900">
            <span>Total</span>
            <span>{formatGhs(order.subtotalGhs)}</span>
          </div>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Delivery details
          </h2>
          <dl className="mt-2 space-y-1 text-sm text-neutral-700">
            <div>
              <dt className="text-neutral-500">Phone</dt>
              <dd>{order.customer.phone}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Email</dt>
              <dd>{order.customer.email}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Address</dt>
              <dd className="whitespace-pre-wrap">{order.customer.address}</dd>
            </div>
            {order.customer.notes ? (
              <div>
                <dt className="text-neutral-500">Notes</dt>
                <dd className="whitespace-pre-wrap">{order.customer.notes}</dd>
              </div>
            ) : null}
          </dl>

          <p className="mt-8 rounded-xl bg-brand-blue/5 px-4 py-3 text-sm text-neutral-700">
            Questions? Call {SITE.phoneDisplay} or email{" "}
            <a
              href="mailto:gilcolinaenterprise@gmail.com"
              className="font-medium text-brand-blue hover:underline"
            >
              gilcolinaenterprise@gmail.com
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Continue shopping
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 hover:border-brand-green"
            >
              Contact {SITE.shortName}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
