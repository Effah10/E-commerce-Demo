import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Checkout (demo)",
  description: `Demo checkout for ${SITE.name}. No real payment.`,
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/35 py-10 sm:py-14">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-green">
          Checkout
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900">
          Demo checkout
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Enter details as you would in the live store. This screen is for
          presentation only.
        </p>
        <div className="mt-8">
          <CheckoutForm />
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">
          <Link href="/cart" className="font-medium text-brand-blue hover:underline">
            Back to cart
          </Link>
        </p>
      </div>
    </div>
  );
}
