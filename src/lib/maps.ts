import { SITE } from "@/lib/data";

/** Pinned location — share link from Google Maps */
export const MAPS = {
  shareUrl: "https://maps.app.goo.gl/YUjCyHujCyKrG2n96",
  /** Classic embed URL (no Maps API key). Centres on the address query. */
  embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
    `${SITE.address}, ${SITE.city}`
  )}&z=16&output=embed`,
} as const;
