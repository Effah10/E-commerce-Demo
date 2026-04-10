"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { products } from "@/lib/data";

export type CartLine = {
  id: string;
  name: string;
  priceGhs: number;
  qty: number;
  image: string;
};

const STORAGE_KEY = "gilcolina-cart-v1";

function imageForProductId(id: string): string {
  return products.find((p) => p.id === id)?.image ?? "/images/logo.png";
}

function loadInitial(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<CartLine>[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (l): l is CartLine =>
          typeof l?.id === "string" &&
          typeof l?.name === "string" &&
          typeof l?.priceGhs === "number" &&
          typeof l?.qty === "number" &&
          l.qty > 0,
      )
      .map((l) => ({
        ...l,
        image:
          typeof l.image === "string" && l.image.length > 0
            ? l.image
            : imageForProductId(l.id),
      }));
  } catch {
    return [];
  }
}

type CartContextValue = {
  /** false until localStorage has been read (avoid flash on checkout). */
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotalGhs: number;
  lastMessage: string | null;
  addItem: (item: {
    id: string;
    name: string;
    priceGhs: number;
    image: string;
  }) => void;
  setQty: (id: string, qty: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeLine: (id: string) => void;
  clearCart: () => void;
  clearMessage: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  useEffect(() => {
    setLines(loadInitial());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready]);

  const addItem = useCallback(
    (item: {
      id: string;
      name: string;
      priceGhs: number;
      image: string;
    }) => {
      setLines((prev) => {
        const existing = prev.find((l) => l.id === item.id);
        if (existing) {
          return prev.map((l) =>
            l.id === item.id ? { ...l, qty: l.qty + 1 } : l,
          );
        }
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            priceGhs: item.priceGhs,
            qty: 1,
            image: item.image,
          },
        ];
      });
      setLastMessage(`Added “${item.name}” to your cart`);
      window.setTimeout(() => setLastMessage(null), 2800);
    },
    [],
  );

  const setQty = useCallback((id: string, qty: number) => {
    const next = Math.max(0, Math.floor(qty));
    setLines((prev) => {
      if (next === 0) return prev.filter((l) => l.id !== id);
      return prev.map((l) => (l.id === id ? { ...l, qty: next } : l));
    });
  }, []);

  const increment = useCallback((id: string) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)),
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const clearMessage = useCallback(() => setLastMessage(null), []);

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines],
  );

  const subtotalGhs = useMemo(
    () => lines.reduce((sum, l) => sum + l.priceGhs * l.qty, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      ready,
      lines,
      count,
      subtotalGhs,
      lastMessage,
      addItem,
      setQty,
      increment,
      decrement,
      removeLine,
      clearCart,
      clearMessage,
    }),
    [
      ready,
      lines,
      count,
      subtotalGhs,
      lastMessage,
      addItem,
      setQty,
      increment,
      decrement,
      removeLine,
      clearCart,
      clearMessage,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
