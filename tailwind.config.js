/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mandi: {
          primary: '#16a34a',
          secondary: '#15803d',
          dark: '#14532d',
          light: '#86efac'
        }
      }
    },
  },
  plugins: [],
}
