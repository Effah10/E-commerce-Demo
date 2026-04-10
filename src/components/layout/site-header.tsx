"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { SITE } from "@/lib/data";
import { useCart } from "@/context/cart-context";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-brand-green/15 bg-white/90 shadow-[0_8px_30px_-12px_rgba(34,197,94,0.12)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt={SITE.name}
            width={200}
            height={48}
            className="h-9 w-auto sm:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-green/10 text-brand-green-dark"
                    : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center xl:flex">
            <SocialLinks variant="header" />
          </div>

          <a
            href={`tel:+233${SITE.phone.replace(/^0/, "")}`}
            className="hidden items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-800 transition hover:border-brand-blue hover:text-brand-blue-dark lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-brand-green" aria-hidden />
            {SITE.phoneDisplay}
          </a>

          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 transition hover:bg-neutral-200"
            title="Cart (demo)"
            aria-label={`Shopping cart, ${count} items`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-green px-1 text-[10px] font-bold text-white">
                {count > 9 ? "9+" : count}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-800 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-neutral-100 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:+233${SITE.phone.replace(/^0/, "")}`}
              className="mt-2 flex items-center gap-2 rounded-lg bg-brand-green/10 px-3 py-3 text-base font-semibold text-brand-green-dark"
            >
              <Phone className="h-5 w-5" />
              Call {SITE.phoneDisplay}
            </a>
            <div className="mt-4 border-t border-neutral-100 pt-4">
              <p className="mb-2 text-xs font-semibold uppercase text-neutral-500">
                Connect
              </p>
              <SocialLinks variant="header" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
