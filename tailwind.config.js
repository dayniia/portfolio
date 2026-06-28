/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['DM Serif Display', 'Georgia', 'serif'],
      },
      colors: {
        cream: '#faf8f3',
        ink: '#1c1a14',
        muted: '#7a7060',
        border: '#e0dbd0',
        skeleton: '#f0ece2',
        accent: '#7a9e7e',
      },
    },
  },
  plugins: [],
}
