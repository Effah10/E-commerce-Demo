"use client";

import { useEffect, useState } from "react";

const MIN_MS = 950;
const FADE_MS = 520;

/**
 * Full-screen intro overlay with a rotating / morphing brand-green blob,
 * similar in spirit to portal-style loaders (e.g. UMaT portal).
 */
export function SitePreloader() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    const start = Date.now();
    let cancelled = false;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let goneTimer: ReturnType<typeof setTimeout> | undefined;

    const runFinish = () => {
      if (cancelled) return;
      const elapsed = Date.now() - start;
      const wait = Math.max(0, MIN_MS - elapsed);
      fadeTimer = setTimeout(() => {
        if (cancelled) return;
        setPhase("out");
        goneTimer = setTimeout(() => {
          if (!cancelled) setPhase("gone");
        }, FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") {
      runFinish();
    } else {
      window.addEventListener("load", runFinish, { once: true });
    }

    const safety = setTimeout(runFinish, 4500);

    return () => {
      cancelled = true;
      window.removeEventListener("load", runFinish);
      clearTimeout(safety);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (goneTimer) clearTimeout(goneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-emerald-950 via-[#0c4a2e] to-sky-950 transition-opacity duration-500 ease-out ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div
          className="absolute h-16 w-16 rounded-full bg-brand-blue/25 blur-xl"
          aria-hidden
        />
        <div
          className="animate-preloader-blob relative h-20 w-20 bg-gradient-to-br from-brand-green to-brand-green-dark shadow-lg shadow-brand-green/40"
          aria-hidden
        />
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.35em] text-emerald-100/90">
        Loading
      </p>
    </div>
  );
}
