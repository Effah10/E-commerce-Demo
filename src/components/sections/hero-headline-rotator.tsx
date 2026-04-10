"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  {
    title: "Supplies, installation, and calm spaces",
    subtitle: "One dependable team for curtains, CCTV, cooling, and more.",
  },
  {
    title: "Trusted general services in Accra",
    subtitle: "Straight answers, tidy work, and follow through you can rely on.",
  },
  {
    title: "From homes to small businesses",
    subtitle: "Scale at your pace with clear scope and honest timelines.",
  },
] as const;

const ROTATE_MS = 6000;

export function HeroHeadlineRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="space-y-3">
      <div className="relative min-h-[8.5rem] sm:min-h-[7.5rem]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              {slide.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-emerald-100/95 sm:text-lg">
              {slide.subtitle}
            </p>
          </div>
        ))}
      </div>

      <div
        className="flex items-baseline gap-4 border-t border-white/15 pt-5 font-mono text-sm text-white/70"
        aria-live="polite"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`min-w-[2ch] transition-all ${
              i === index
                ? "scale-110 text-lg font-semibold text-white underline decoration-brand-green decoration-2 underline-offset-4"
                : "hover:text-white/90"
            }`}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </div>
  );
}
