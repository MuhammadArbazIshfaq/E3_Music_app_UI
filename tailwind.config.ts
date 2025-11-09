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
        primary: {
          DEFAULT: "#7FE67F",
          light: "#9FEE9F",
          dark: "#5FD65F",
        },
        dark: {
          100: "#2A2A2A",
          200: "#232323",
          300: "#1E1E1E",
          400: "#191919",
          500: "#141414",
        },
        light: {
          100: "#F5F5F5",
          200: "#E5E5E5",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
