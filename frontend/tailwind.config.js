/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B2C5D",   // Biru Navy
        secondary: "#1D4ED8", // Biru Terang
        accent: "#F4B400",    // Kuning Emas
        success: "#16A34A",   // Hijau
        background: "#F5F7FA", // Bg Abu terang
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}