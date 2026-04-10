import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          green: "#22C55E",
          "green-dark": "#16A34A",
          blue: "#0EA5E9",
          "blue-dark": "#0284C7",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        toastIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "toast-in": "toastIn 0.35s ease-out forwards",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 12px 28px rgba(0,0,0,0.06)",
        "card-hover":
          "0 4px 6px rgba(0,0,0,0.04), 0 18px 40px rgba(34,197,94,0.08)",
        elevated:
          "0 2px 8px rgba(0,0,0,0.04), 0 16px 48px rgba(0,0,0,0.07)",
      },
    },
  },
  plugins: [],
} satisfies Config;
