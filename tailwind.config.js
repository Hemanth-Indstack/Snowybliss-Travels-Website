/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#f1c50e",     // Nicepage yellow
        secondary: "#111111",   // dark text
      },
    },
  },
  plugins: [],
};
