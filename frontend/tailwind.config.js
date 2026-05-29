/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        rose: {
          50:  '#fff0f3',
          100: '#fce8ed',
          400: '#f07090',
          500: '#e8476a',
          600: '#d03060',
          700: '#b5304f',
        }
      }
    },
  },
  plugins: [],
}
