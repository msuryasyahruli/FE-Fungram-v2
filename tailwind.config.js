const withMT = require("@material-tailwind/react/utils/withMT");

/** @type {import('tailwindcss').Config} */
module.exports = withMT({
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {},
    screens: {
      "2xl": { max: "1535px" },
      xl: { max: "1279px" },
      lg: { max: "1023px" },
      md: { max: "767px" },
      sm: { max: "639px" },
      "2sm": { max: "500px" },
      min2sm: "501px",
      minsm: "640px",
      minmd: "768px",
      minlg: "1024px",
      minxl: "1280px",
      min2xl: "1536px",
    },
  },
  plugins: [],
});
