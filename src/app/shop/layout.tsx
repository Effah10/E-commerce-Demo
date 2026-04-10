import type { Metadata } from "next";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop demo",
  description: `Browse demo product listings for ${SITE.name}: curtains, electrics, CCTV, AC, and more. Enquiry only preview.`,
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
