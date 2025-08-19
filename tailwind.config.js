/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': 'rgb(31 25 33)',
        'card': 'rgb(44 36 47)',
        'main-text': 'rgb(232 230 237)',
        'muted-text': 'rgb(168 162 178)',
        'gold': 'rgb(217 176 89)',
        'bordeaux': 'rgb(136 25 54)',
      },
      fontFamily: {
        'sans': ['"Noto Sans JP"', 'sans-serif'],
        'serif': ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}