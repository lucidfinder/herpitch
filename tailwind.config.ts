import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        ink: "#0f172a",
        mist: "#f8fafc",
        line: "#dbe4ee",
        accent: "#dc2626",
        accentSoft: "#fef2f2",
        field: "#f1f5f9",
        pitch: "#111827",
        gold: "#b45309"
      },
      boxShadow: {
        card: "0 24px 60px -30px rgba(15, 23, 42, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
