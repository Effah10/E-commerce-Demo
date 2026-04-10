import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { PaymentMethods } from "@/components/payment-methods";
import { SITE } from "@/lib/data";

const mainLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
  { href: "/contact", label: "Contact" },
];

const supportLinks = [
  { href: "/contact", label: "Help centre" },
  { href: "/contact", label: "Order enquiries" },
  { href: "#", label: "Privacy policy" },
  { href: "#", label: "Terms of use" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-3 sm:px-6 sm:pt-7 sm:pb-3.5 lg:px-8 lg:pt-8 lg:pb-4">
        <div className="grid items-start gap-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-5">
          {/* Brand + contact */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt={SITE.name}
                width={220}
                height={52}
                className="h-10 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600">
              General services and quality supplies for homes and businesses in
              Accra.
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-700">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <a
                  href={`tel:+233${SITE.phone.replace(/^0/, "")}`}
                  className="font-medium hover:text-brand-blue"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all font-medium hover:text-brand-blue"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <span>
                  {SITE.address}
                  <br />
                  {SITE.city}
                  <br />
                  <span className="text-neutral-500">GPS: {SITE.gps}</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Links</h3>
            <ul className="mt-3 space-y-2">
              {mainLinks.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-600 transition hover:text-brand-green-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Support</h3>
            <ul className="mt-3 space-y-2">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-600 transition hover:text-brand-green-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">
                Payments
              </h3>
              <p className="mt-1.5 text-xs text-neutral-500">
                Demo checkout — methods shown for client preview.
              </p>
              <div className="mt-3">
                <PaymentMethods />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">
                Follow us
              </h3>
              <div className="mt-3">
                <SocialLinks variant="footer" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-neutral-50/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-2.5 text-xs text-neutral-500 sm:flex-row sm:gap-3 sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {SITE.name}. Demo website. Content for
            presentation only.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="#" className="hover:text-neutral-800">
              Privacy policy
            </Link>
            <Link href="#" className="hover:text-neutral-800">
              Terms &amp; conditions
            </Link>
            <Link href="/shop" className="hover:text-neutral-800">
              Shop
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
