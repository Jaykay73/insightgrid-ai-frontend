import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        primary: "#2563EB",
        ink: "#1E293B",
        surface: "#F8FAFC",
        line: "#E2E8F0"
      },
      boxShadow: {
        soft: "0 16px 45px rgba(15, 23, 42, 0.08)",
        glow: "0 18px 60px rgba(37, 99, 235, 0.18)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
