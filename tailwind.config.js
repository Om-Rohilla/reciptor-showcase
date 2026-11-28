/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF3B30",
        gray: {
          DEFAULT: "#666666",
          900: "#333333",
          800: "#444444",
          700: "#555555",
          600: "#666666",
          500: "#777777",
          400: "#888888",
          300: "#999999",
          200: "#AAAAAA",
          100: "#BBBBBB",
        },
        "off-white": "#F8F9FB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
        display: ["var(--font-vt323)", "monospace"],
      },
      maxWidth: {
        container: "590px",
      },
      borderRadius: {
        DEFAULT: "10px",
        lg: "16px",
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      transitionDuration: {
        DEFAULT: "0.1s",
      },
      backgroundImage: {
        "grid-pattern": "radial-gradient(#666666 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-pattern": "20px 20px",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography")
  ],
} 