/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Colori del brand Bitcoin USI Club
        brand: {
          DEFAULT: "#FB5E12",
          dark: "#E0500C", // solo per l'effetto hover dei pulsanti
          light: "#FDA67D", // arancione del brand schiarito, per testo sopra foto
        },
        black: "#111111",
        graphite: "#333333",
        page: "#F2F2F2",
        card: "#FFFFFF",
        accent: "#EBEBEB",
        ink: "#111111",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
