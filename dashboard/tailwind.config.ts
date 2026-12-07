import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0A0A0B",
        surface: "#111113",
        "surface-2": "#18181B",
        border: "#27272A",
        "border-subtle": "#1F1F23",
        muted: "#A1A1AA",
        foreground: "#FAFAFA",
        accent: "#5E6AD2",
        "accent-hover": "#6E7AE0",
        success: "#3ECF8E",
        warning: "#F5A623",
        danger: "#E5484D",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        lg: "10px",
        md: "8px",
        sm: "6px",
      },
      boxShadow: {
        card: "0 0 0 1px rgba(255,255,255,0.03), 0 2px 8px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
