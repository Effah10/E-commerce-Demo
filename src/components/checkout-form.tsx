"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatGhs } from "@/lib/format-money";
import {
  generateOrderId,
  saveOrder,
  type OrderCustomer,
} from "@/lib/order-storage";

type Phase = "idle" | "loading" | "success";

function getMotionDelays() {
  if (typeof window === "undefined") {
    return { loadingMs: 1100, successMs: 2200 };
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduced
    ? { loadingMs: 450, successMs: 1200 }
    : { loadingMs: 1100, successMs: 2400 };
}

export function CheckoutForm() {
  const router = useRouter();
  const { ready, lines, subtotalGhs, clearCart } = useCart();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  /** Avoid redirecting to /cart when we clear the cart after a successful demo order. */
  const skipEmptyCartRedirect = useRef(false);

  useEffect(() => {
    if (!ready) return;
    if (lines.length === 0 && !skipEmptyCartRedirect.current) {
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phase !== "idle") return;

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

    setPhase("loading");
    const { loadingMs, successMs } = getMotionDelays();

    // Demo only: no email/API — loading UI, then success + tick
    await new Promise((r) => setTimeout(r, loadingMs));

    setPhase("success");
    await new Promise((r) => setTimeout(r, successMs));

    // Last: persist demo order snapshot, clear cart, go to shop (avoid empty-cart redirect to /cart)
    skipEmptyCartRedirect.current = true;
    saveOrder(order);
    clearCart();
    router.replace("/shop");
  }

  const busy = phase !== "idle";

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        aria-busy={busy}
        className={`space-y-5 rounded-2xl border border-brand-green/15 bg-white/95 p-6 shadow-sm backdrop-blur-sm transition-opacity sm:p-8 ${
          busy ? "pointer-events-none opacity-[0.22]" : ""
        }`}
      >
        <div className="rounded-xl bg-amber-50/90 px-4 py-3 text-sm text-amber-950 ring-1 ring-amber-200/80">
          <strong className="font-semibold">Demo checkout only.</strong> No
          payment, no email is sent from this step — you&apos;ll see a success
          animation, then return to the shop.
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
              disabled={busy}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2 disabled:bg-neutral-50"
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
              disabled={busy}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2 disabled:bg-neutral-50"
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
              disabled={busy}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2 disabled:bg-neutral-50"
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
              disabled={busy}
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2 disabled:bg-neutral-50"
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
              disabled={busy}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none ring-brand-blue/20 focus:border-brand-blue focus:ring-2 disabled:bg-neutral-50"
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
          disabled={busy}
          className="min-h-[48px] w-full rounded-xl bg-brand-green py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-green/25 transition hover:bg-brand-green-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          Place demo order
        </button>
      </form>

      {(phase === "loading" || phase === "success") && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl border border-brand-green/20 bg-white/96 px-6 py-10 text-center shadow-lg shadow-neutral-900/10 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          {phase === "loading" ? (
            <>
              <Loader2
                className="h-12 w-12 animate-spin text-brand-green"
                aria-hidden
              />
              <p className="mt-5 text-base font-semibold text-neutral-900">
                Processing your order…
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Demo — nothing is charged or emailed.
              </p>
            </>
          ) : (
            <>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green/15 ring-4 ring-brand-green/25">
                <div className="animate-checkout-success flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-lg shadow-brand-green/35">
                  <Check className="h-8 w-8 stroke-[3]" aria-hidden />
                </div>
              </div>
              <p className="mt-6 text-xl font-bold tracking-tight text-neutral-900">
                Order placed
              </p>
              <p className="mt-1 text-sm font-medium text-brand-green-dark">
                Purchase successful
              </p>
              <p className="mt-3 text-sm text-neutral-500">
                Redirecting you to the shop…
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
