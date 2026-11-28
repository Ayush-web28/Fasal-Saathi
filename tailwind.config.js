/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#2D5016",
        leaf: "#4A7C2E",
        soil: "#8B6914",
        cream: "#FFF8E7",
        wheat: "#F5E6C8",
        earth: "#5C4033",
        terracotta: "#C05621",
      },
      fontFamily: {
        devanagari: ["'Noto Sans Devanagari'", "sans-serif"],
        sans: ["'Plus Jakarta Sans'", "'Noto Sans Devanagari'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(45, 80, 22, 0.08)",
        warm: "0 8px 30px -4px rgba(139, 105, 20, 0.14)",
      },
    },
  },
  plugins: [],
};
