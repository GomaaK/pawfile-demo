import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        sand: "#F5F0EB",
        brand: {
          DEFAULT: "#E8773A",
          50: "#FDF1E8",
          100: "#FBE2D0",
          200: "#F6C19F",
          300: "#F1A06E",
          400: "#EB8954",
          500: "#E8773A",
          600: "#C95F26",
          700: "#9C481B",
          800: "#6F3214",
          900: "#421E0C",
        },
        ink: {
          DEFAULT: "#3D2B1F",
          soft: "#5A4536",
          muted: "#665444",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        warm: "0 6px 24px -8px rgba(61, 43, 31, 0.18)",
        soft: "0 2px 12px -4px rgba(61, 43, 31, 0.10)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        "fade-in": "fadeIn 0.6s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
