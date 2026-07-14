import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0f5ea8",
          dark: "#0a3d70",
          light: "#e8f1fa",
          accent: "#f2a71b",
        },
      },
    },
  },
  plugins: [],
};

export default config;
