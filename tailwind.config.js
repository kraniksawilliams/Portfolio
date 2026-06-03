/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
        serif: ["Fraunces", "serif"],
      },
      colors: {
        bg: {
          DEFAULT: "#0B0F1A",
          2: "#111827",
          3: "#1A2235",
          4: "#1F2A3C",
        },
        border: {
          DEFAULT: "#2A3548",
          2: "#3A4A62",
        },
        accent: {
          DEFAULT: "#4F8EF7",
          2: "#7BAAFF",
        },
        silver: "#CBD5E1",
      },
    },
  },
  plugins: [],
};
