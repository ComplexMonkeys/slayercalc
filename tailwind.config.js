const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        accent: '#4ade80',
        base: '#0d0d0d',
        surface: '#141414',
        line: '#2a2a2a',
        muted: '#8a8a8a',
      },
      fontFamily: {
        mono: ['"JetBrains Mono Variable"', ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
