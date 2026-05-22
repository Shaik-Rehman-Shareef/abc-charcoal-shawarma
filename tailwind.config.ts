import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE4",
        bone: "#EDE5D6",
        char: "#15110E",
        soot: "#2A211B",
        ember: "#B8442A",
        coal: "#7A6A5A",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        telugu: ["var(--font-telugu)", "serif"],
      },
      letterSpacing: {
        tightish: "-0.02em",
        editorial: "-0.04em",
      },
    },
  },
  plugins: [],
} satisfies Config;
