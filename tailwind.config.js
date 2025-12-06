const defaultTheme = require("tailwindcss/defaultTheme");
const colors = require("tailwindcss/colors");
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "var(--color-primary-light)",
          DEFAULT: "var(--color-primary)",
          dark: "var(--color-primary-dark)",
        },
        secondary: "var(--color-secondary)",
        text: "var(--color-text)",
      },
      keyframes: {
        crackerBurst: {
          "0%": { transform: "translate(0, -20px) scale(1)", opacity: "1" },
          "70%": { transform: "translate(0, -40px) scale(1.5)", opacity: "0.8" },
          "100%": { transform: "translate(0, -60px) scale(2)", opacity: "0" },
        },
      },
      animation: {
        crackerBurst: "crackerBurst 0.8s ease-out forwards",
      },
    },
  },
  plugins: [addVariablesForColors],
};

function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}
