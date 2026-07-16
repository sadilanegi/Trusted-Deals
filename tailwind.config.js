/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#022c22", // Emerald 950
        secondary: "#064E3B", // Emerald 900
        accent: "#D4AF37", // Gold
        background: "#F0FDF4", // Emerald 50 tint for background
        white: "#FFFFFF",
        textMain: "#022c22", // Emerald 950 for text
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
      },
    },
  },
  plugins: [],
}
