/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B4332',
        secondary: '#2D6A4F',
        accent: '#D4A574',
        background: '#FAF8F5',
        surface: '#FFFFFF',
        text: '#1A1A1A',
        muted: '#6B7280',
        border: '#E8E3DC',
        emergency: '#C1666B',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
}
