/** Colour names; their values are in src/app/globals.css. */
const names = [
  "brand",
  "brand-tint",
  "accent",
  "ink",
  "muted",
  "muted-dark",
  "surface",
  "surface-tint",
  "tile",
  "line",
  "line-strong",
  "night",
  "night-section",
  "night-card",
  "night-form",
  "night-glass",
  "night-control",
  "night-line",
  "art-pink",
  "art-purple",
  "danger",
  "danger-dark",
];

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: Object.fromEntries(
        names.map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`])
      ),
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        dmsans: ["var(--font-dm-sans)", "sans-serif"],
        geist: ["var(--font-geist)", "sans-serif"],
      },
      boxShadow: {
        imageShadow: "0px 14px 22px 0px rgb(var(--night) / 0.03)",
      },
    },
  },
  plugins: [],
};

export default config;
