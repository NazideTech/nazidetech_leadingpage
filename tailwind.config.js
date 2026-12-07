/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        deep: { 950: '#0B2238', 900: '#0F2A43', 800: '#14324F' },
        brand: { DEFAULT: '#2E7FA1', dark: '#246985' },
        pink: { DEFAULT: '#C9207F' },
        cyan: { DEFAULT: '#7CC4DE' },
        mist: { 50: '#FFFFFF', 100: '#F2F5F8', 200: '#DDE3EA' },
        ink: { DEFAULT: '#1E2B38', soft: '#4A4A4A', muted: '#6C7785' },
      },
      fontFamily: {
        display: ['Lato', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
