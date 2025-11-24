/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1B5B3A',
          secondary: '#34D399',
          light: '#E7F8EE',
          dark: '#0F2E1B',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        smooth: '0 20px 45px rgba(16, 185, 129, 0.15)',
      },
    },
  },
  plugins: [],
}
