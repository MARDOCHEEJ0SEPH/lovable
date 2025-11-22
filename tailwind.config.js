/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4f3',
          100: '#fce8e6',
          200: '#f9d5d2',
          300: '#f4b5af',
          400: '#ec8b82',
          500: '#e06459',
          600: '#cc4538',
          700: '#ab372c',
          800: '#8e3128',
          900: '#762e27',
        },
        gold: {
          50: '#fdfbeb',
          100: '#faf5c7',
          200: '#f6ea91',
          300: '#f0d852',
          400: '#e9c424',
          500: '#d9ab12',
          600: '#bb840c',
          700: '#95600d',
          800: '#7b4c13',
          900: '#693e16',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
