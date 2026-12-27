import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-garamond)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      colors: {
        paper: "#ece7dc",
        "paper-deep": "#e0d8c6",
        card: "#f5f1e7",
        ink: "#1a1813",
        "ink-soft": "#4c473c",
        "ink-faint": "#7c7565",
        burnt: "#e04700",
        "burnt-deep": "#b93a00",
        night: "#14120e",
      },
    },
  },
  plugins: [],
};
export default config;
