import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17181B", // charcoal
        paper: "#F3F2EF", // off-white
        mist: "#E4E3DF", // light gray
        steel: "#666A71", // secondary text
        volt: "#FF5B1F", // the one accent: vibrant orange
        flare: "#C93A05", // darker orange for text on paper
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
