/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,js,ts,jsx,tsx,mdx}',
    './public/**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fdf9ee',
          100: '#f5f0d0',
          200: '#ede09f',
          300: '#e2ca6a',
          400: '#d4b23a',
          500: '#c8b861',
          600: '#af965b',
          700: '#8a7340',
          800: '#72672a',
          900: '#4a4218',
        }
      }
    },
  },
  plugins: [],
};
