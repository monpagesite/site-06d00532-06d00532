/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B6F5C',
        secondary: '#F9F5F0',
        accent: '#C17B68',
        background: '#FFFCF8',
        surface: '#F9F5F0',
        text: '#2D2520',
        'text-muted': '#6B5D54',
        border: '#E8DED2',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Nunito', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
      boxShadow: {
        'lg': '0 10px 40px rgba(139, 111, 92, 0.12)',
        'xl': '0 20px 50px rgba(139, 111, 92, 0.15)',
        '2xl': '0 30px 60px rgba(139, 111, 92, 0.2)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
