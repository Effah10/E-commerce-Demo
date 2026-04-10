import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartToast } from "@/components/cart-toast";
import { GilcoChatbot } from "@/components/gilco-chatbot";
import { SitePreloader } from "@/components/site-preloader";
import { SITE } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | General services & supplies, Accra`,
    template: `%s | ${SITE.shortName}`,
  },
  description: `${SITE.name}: curtains, beddings, electric fittings, CCTV, fire systems, AC and refrigeration. Tse Addo, Accra. Phone ${SITE.phoneDisplay}.`,
  icons: {
    icon: "/images/sublogo.png",
    apple: "/images/sublogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen overflow-x-clip font-sans antialiased text-neutral-900`}
      >
        <CartProvider>
          <SitePreloader />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartToast />
          <GilcoChatbot />
        </CartProvider>
      </body>
    </html>
  );
}
