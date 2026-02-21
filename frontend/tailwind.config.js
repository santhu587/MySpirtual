/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ee',
          100: '#fdedd6',
          200: '#f9d7ac',
          300: '#f4ba77',
          400: '#ee9240',
          500: '#ea751a',
          600: '#db5b10',
          700: '#b54410',
          800: '#903615',
          900: '#742f14',
          950: '#3e1508',
        },
        sacred: {
          gold: '#c9a227',
          saffron: '#ff6b35',
          maroon: '#722f37',
          cream: '#faf6f0',
          deep: '#1a0a0a',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 24px -4px rgba(0,0,0,0.08), 0 8px 16px -6px rgba(0,0,0,0.04)',
        'card': '0 10px 40px -10px rgba(114, 47, 55, 0.15)',
      },
    },
  },
  plugins: [],
}
