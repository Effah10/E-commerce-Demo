"use client";

import { X } from "lucide-react";
import { useCart } from "@/context/cart-context";

export function CartToast() {
  const { lastMessage, clearMessage } = useCart();
  if (!lastMessage) return null;

  return (
    <div
      className="fixed bottom-24 right-5 z-[100] max-w-sm animate-toast-in rounded-xl border border-neutral-200 bg-white p-4 shadow-lg md:bottom-28 md:right-6"
      role="status"
    >
      <div className="flex items-start gap-3">
        <p className="flex-1 text-sm text-neutral-800">{lastMessage}</p>
        <button
          type="button"
          onClick={clearMessage}
          className="rounded-lg p-1 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-xs text-neutral-500">
        Demo cart. Open the cart to review or continue to demo checkout. No real
        payment.
      </p>
    </div>
  );
}
