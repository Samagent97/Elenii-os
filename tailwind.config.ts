import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        mist: "#F4F7FB",
        teal: "#0F766E",
        gold: "#B7791F",
        coral: "#C2410C"
      },
      boxShadow: {
        soft: "0 18px 48px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
