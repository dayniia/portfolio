/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        page: '#d4c4b0',
        bg: '#e8ddd0',
        bg2: '#ddd0c0',
        bg3: '#c8b89a',
        ink: '#2e2016',
        ink2: '#5c4030',
        ink3: '#9a7a60',
        copper: '#8B4513',
        copper2: '#a0522d',
        cream: '#f4ede0',
        sage: '#4a6e50',
        border: 'rgba(100,70,40,0.18)',
        skeleton: '#d8cbb8',
      },
    },
  },
  plugins: [],
}
