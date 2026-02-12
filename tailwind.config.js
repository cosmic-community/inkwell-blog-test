/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#faf9f7',
          100: '#f3f1ed',
          200: '#e8e4dd',
          300: '#d4cec3',
          400: '#b5ac9e',
          500: '#9a8f7f',
          600: '#847868',
          700: '#6e6456',
          800: '#5c5349',
          900: '#4d463e',
          950: '#2a2520',
        },
        accent: {
          DEFAULT: '#c45d3e',
          light: '#e07a5c',
          dark: '#a04a30',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}