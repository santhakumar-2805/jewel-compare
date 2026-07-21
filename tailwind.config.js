/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffdf0',
          100: '#fffae0',
          200: '#fff3b8',
          300: '#ffe685',
          400: '#ffd247',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          950: '#422006',
          metallic: '#D4AF37',
          bright: '#FFD700',
          dark: '#996515',
          amber: '#FFBF00'
        },
        obsidian: {
          900: '#0b0f19',
          950: '#05070c'
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-[#BF953F], linear-[#FCF6BA], linear-[#B38728], linear-[#FBF5B7]',
        'gold-shimmer': 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 25%, #B38728 50%, #FBF5B7 75%, #AA771C 100%)',
        'dark-glass': 'linear-gradient(180deg, rgba(17, 24, 39, 0.85) 0%, rgba(10, 15, 26, 0.95) 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.35)',
        'gold-sm': '0 0 10px -2px rgba(212, 175, 55, 0.25)',
      }
    },
  },
  plugins: [],
}
