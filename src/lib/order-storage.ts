import type { CartLine } from "@/context/cart-context";

export type OrderCustomer = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

export type SavedOrder = {
  orderId: string;
  submittedAt: string;
  customer: OrderCustomer;
  lines: CartLine[];
  subtotalGhs: number;
};

const KEY = "gilcolina-last-order";

export function saveOrder(order: SavedOrder): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(order));
}

export function readOrder(): SavedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedOrder;
  } catch {
    return null;
  }
}

export function clearOrder(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(KEY);
}

export function generateOrderId(): string {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GC-${t}-${r}`;
}
