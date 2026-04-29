import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0a0e",
        surface: "#141319",
        "surface-2": "#1c1a23",
        foreground: "#f0ece4",
        muted: "#8b857c",
        "card-border": "#26232c",
        accent: "#e8a155",
        "accent-light": "#f5b876",
        "accent-deep": "#c98439",
        rose: "#e88573",
        teal: "#7dc8b8",
        fresh: "#86d391",
        warm: "#f0a85c",
        cold: "#e57373",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        serif: [
          "'Iowan Old Style'",
          "'Apple Garamond'",
          "Baskerville",
          "Georgia",
          "'Times New Roman'",
          "serif",
        ],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
export default config;
