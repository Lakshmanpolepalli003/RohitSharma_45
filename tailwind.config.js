/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060b18',
          900: '#0a0f1e',
          800: '#0d1427',
          700: '#111a32',
          600: '#16203d',
          500: '#1a2540',
          400: '#1e2b4a',
        },
        gold: {
          300: '#f0d060',
          400: '#e8c040',
          500: '#d4a017',
          600: '#c9a84c',
          700: '#b8960e',
        }
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-left': 'slideLeft 0.7s ease-out forwards',
        'slide-right': 'slideRight 0.7s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'count-up': 'countUp 2s ease-out forwards',
        'line-grow': 'lineGrow 1.5s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 160, 23, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(212, 160, 23, 0)' },
        },
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        lineGrow: {
          '0%': { height: '0%' },
          '100%': { height: '100%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4a017, #f0d060, #d4a017)',
        'navy-gradient': 'linear-gradient(135deg, #0a0f1e, #111a32)',
        'card-gradient': 'linear-gradient(135deg, #0d1427, #111a32)',
        'hero-gradient': 'linear-gradient(to right, #060b18 40%, transparent 100%)',
      },
    },
  },
  plugins: [],
};
