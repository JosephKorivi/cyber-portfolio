/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Lighter than Tailwind's default so small text is readable on the dark background.
        gray: { 500: '#858D9B' },
        base: {
          DEFAULT: '#090B0A',
          surface: '#0F1311',
          elevated: '#141A17',
          border: '#1E2622',
          'border-hover': '#2A3530',
        },
        brand: {
          DEFAULT: '#26890D',
          50: '#E8F5E3',
          100: '#C9E8BD',
          200: '#9DD088',
          300: '#6FB854',
          400: '#48A82E',
          500: '#26890D',
          600: '#1F720A',
          700: '#185A08',
          800: '#124306',
          900: '#0C2D04',
        },
        accent: {
          DEFAULT: '#A3E635',
          soft: '#D9F99D',
          muted: '#65A30D',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'Menlo', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'cursor-blink': 'cursorBlink 1s step-end infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
