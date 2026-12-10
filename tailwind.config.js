/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#d4b56e",
          light: "#e8d39e",
          soft: "#f3e8c9",
          muted: "#a88a48",
        },
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
        "spin-reverse": "spinReverse 10s linear infinite",
      },
      keyframes: {
        spinReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
    },
  },
  plugins: [],
};
