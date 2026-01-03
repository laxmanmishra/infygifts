/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand blue and secondary green approximated from logo
        brand: {
          50: '#ebf3fb',
          100: '#d6e7f7',
          200: '#aecff0',
          300: '#86b7e8',
          400: '#5d9fe1',
          500: '#3487d9', // primary blue
          600: '#2f79c3',
          700: '#2765a2',
          800: '#1f5181',
          900: '#183d60',
        },
        accent: {
          50: '#e9f7ef',
          100: '#d2efdf',
          200: '#a6dfbf',
          300: '#79cf9f',
          400: '#4dbf7f',
          500: '#20af5f', // green accent
          600: '#1c9e54',
          700: '#178445',
          800: '#126b37',
          900: '#0d5229',
        },
      }
    }
  },
  plugins: []
}
