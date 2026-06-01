import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)"],
        mono: ["var(--font-mono)"],
        body: ["var(--font-body)"],
      },
      colors: {
        accent: {
          DEFAULT: "#00f5c4",
          dark: "#00c49a",
        },
        accent2: "#7c6af7",
        accent3: "#ff6b6b",
      },
      animation: {
        "float": "float 4s ease-in-out infinite",
        "ring-spin": "ring-spin 6s linear infinite",
        "ring-spin-rev": "ring-spin 10s linear infinite reverse",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "blink": "blink 0.8s infinite",
        "slide-up": "slide-up 0.7s ease both",
        "fade-in": "fade-in 0.6s ease both",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "ring-spin": {
          to: { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(0,245,196,0.5)" },
          "50%": { boxShadow: "0 0 0 10px rgba(0,245,196,0)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
