/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0A1F6B',     // Deep Royal Blue
          gold: '#D4AF37',     // Rich Gold
          yellow: '#F5C400',   // Warm Yellow
          cream: '#FAF9F6',    // Soft Cream Background
          dark: '#050F33',     // Dark Navy Contrast
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}