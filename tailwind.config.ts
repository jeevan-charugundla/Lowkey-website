import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blush: "#F8F3F5",
        "blush-secondary": "#F2E7EA",
        wine: "#570819",
        ink: "#351018",
        ivory: "#F8F3F5",
        sand: "#E8D6C3",
        rose: "#C69A83",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
        instrument: ["var(--font-instrument-serif)", "serif"],
        display: ["var(--font-instrument-serif)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
