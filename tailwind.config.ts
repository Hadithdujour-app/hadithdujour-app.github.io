import type { Config } from "tailwindcss";

// Les couleurs passent par des variables CSS (voir globals.css) afin que
// le mode sombre soit géré à un seul endroit.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        soft: v("soft"),
        ink: v("ink"),
        muted: v("muted"),
        line: v("line"),
        primary: v("primary"),
        "primary-ink": v("primary-ink"),
        sage: v("sage"),
        sand: v("sand"),
        gold: v("gold"),
        ok: v("ok"),
        bad: v("bad"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        arabic: ["var(--font-arabic)", "Amiri", "Traditional Arabic", "serif"],
      },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgb(var(--shadow) / 0.05), 0 4px 16px rgb(var(--shadow) / 0.05)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: { rise: "rise .5s ease both", fade: "fade .4s ease both" },
    },
  },
  plugins: [],
};
export default config;
