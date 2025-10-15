/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // siapkan dark-mode (opsional)
  theme: {
    extend: {
      animation: {
        pop: "pop 0.3s ease-out",
        fadeIn: "fadeIn 0.4s ease-in-out",
      },
      keyframes: {
        pop: {
          "0%": { transform: "scale(0.8)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
      },
    },
  },
  plugins: [],
};
