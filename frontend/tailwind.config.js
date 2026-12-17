/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#FDFBF7",
          100: "#F7F4EE",
          200: "#EFEAE0",
          300: "#E3DBCB",
          400: "#CFC3AE",
        },
        ink: {
          DEFAULT: "#15251F",
          soft: "#3B4A44",
          muted: "#5E6B65",
          faint: "#8A948F",
        },
        pine: {
          50: "#EEF4F0",
          100: "#DCE8E1",
          200: "#B9D1C3",
          300: "#8DB09E",
          400: "#4E7A68",
          500: "#2E5C4B",
          600: "#1F4739",
          700: "#183A2F",
          800: "#132E26",
          900: "#0E231D",
          950: "#0A1915",
        },
        clay: {
          50: "#FBF2EC",
          100: "#F5E1D4",
          200: "#EBC5AD",
          300: "#DFA480",
          400: "#D3875D",
          500: "#C16C42",
          600: "#A55532",
          700: "#854428",
        },
        danger: {
          50: "#FDF3F0",
          100: "#F9E1DA",
          200: "#F2C5B9",
          500: "#C24C34",
          600: "#A63D28",
          700: "#873221",
        },
      },
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          '"Instrument Serif"',
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 35, 29, 0.04), 0 12px 32px -12px rgba(15, 35, 29, 0.12)",
        btn: "0 1px 2px rgba(10, 25, 21, 0.22), 0 10px 22px -10px rgba(10, 25, 21, 0.45)",
        "btn-hover":
          "0 2px 4px rgba(10, 25, 21, 0.2), 0 16px 28px -10px rgba(10, 25, 21, 0.48)",
        book: "0 38px 64px -22px rgba(2, 10, 7, 0.7), 0 16px 28px -16px rgba(2, 10, 7, 0.55)",
        float: "0 22px 44px -18px rgba(2, 10, 7, 0.6)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.45s ease-out both",
        "fade-up-delayed":
          "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both",
        float: "float 7s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out 1.2s infinite",
      },
    },
  },
  plugins: [],
};
