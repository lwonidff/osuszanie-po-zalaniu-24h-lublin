/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0a',
          soft: '#111111',
          card: '#161616',
          line: '#242424',
        },
        blood: {
          DEFAULT: '#e11414',
          bright: '#ff2323',
          deep: '#a80d0d',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        600: '600',
        700: '700',
        800: '800',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(225,20,20,0.45)' },
          '70%': { boxShadow: '0 0 0 16px rgba(225,20,20,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(225,20,20,0)' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 2s infinite',
      },
    },
  },
  plugins: [],
}
