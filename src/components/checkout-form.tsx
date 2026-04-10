"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/cart-context";
import { formatGhs } from "@/lib/format-money";
import {
  generateOrderId,
  saveOrder,
  type OrderCustomer,
} from "@/lib/order-storage";

export function CheckoutForm() {
  const router = useRouter();
  const { ready, lines, subtotalGhs, clearCart } = useCart();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (lines.length === 0) {
      router.replace("/cart");
    }
  }, [ready, lines.length, router]);

  if (!ready) {
    return (
      <p className="text-sm text-neutral-600">Loading your cart...</p>
    );
  }

  if (lines.length === 0) {
    return (
      <p className="text-sm text-neutral-600">Redirecting to cart...</p>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const customer: OrderCustomer = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      notes: notes.trim(),
    };
    const order = {
      orderId: generateOrderId(),
      submittedAt: new Date().toISOString(),
      customer,
      lines: lines.map((l) => ({ ...l })),
      subtotalGhs,
    };
    saveOrder(order);
    clearCart();
    router.push("/checkout/confirmation");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-brand-green/15 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-8"
    >
      <div className="rounded-xl bg-amber-50/90 px-4 py-3 text-sm text-amber-950 ring-1 ring-amber-200/80">
        <strong className="font-semibold">Demo checkout only.</strong> Payment
        integration will be activated in the full version. No charge is made
        and no card details are collected here.
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="fullName"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Full name
          </label>
          <input
            id="fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
            placeholder="As it should appear on the order"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
            placeholder="024 XXX XXXX"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
            placeholder="you@example.com"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="address"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Location / delivery address
          </label>
          <textarea
            id="address"
            required
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
            placeholder="Area, landmarks, or full address in Accra"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="notes"
            className="text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            Order notes (optional)
          </label>
          <textarea
            id="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2"
            placeholder="Access times, product variants, or questions"
          />
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-3 text-sm">
        <div className="flex justify-between text-neutral-600">
          <span>Order total</span>
          <span className="font-bold text-neutral-900">
            {formatGhs(subtotalGhs)}
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-brand-green py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-green/25 transition hover:bg-brand-green-dark"
      >
        Place demo order
      </button>
    </form>
  );
}
