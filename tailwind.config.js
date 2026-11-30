/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#20342d',
        leaf: '#34745b',
        lime: '#d8ed9d',
        paper: '#f7f7f2',
        muted: '#78827c',
      },
      boxShadow: { card: '0 12px 35px rgba(32, 52, 45, .07)' },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
