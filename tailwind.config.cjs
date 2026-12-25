/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        hand: ['"Kalam"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderWidth: {
        3: '3px',
      },
      colors: {
        ink: '#221f1c',
        graphite: '#5c554d',
        paper: '#f6f0e4',
        'paper-warm': '#efe7d6',
        walnut: '#231914',
        mat: '#21332c',
        cork: '#b78850',
        terracotta: '#a63a2b',
        ochre: '#c48a2c',
        tealink: '#245e5b',
        denim: '#2d4b6b',
      },
      boxShadow: {
        paper:
          '0 1px 2px rgba(24, 16, 10, 0.14), 0 8px 20px -6px rgba(24, 16, 10, 0.24)',
        'paper-lg':
          '0 2px 4px rgba(18, 12, 8, 0.18), 0 18px 38px -10px rgba(18, 12, 8, 0.38)',
        book:
          '0 30px 70px -15px rgba(0, 0, 0, 0.72), 0 12px 24px -8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 232, 196, 0.12)',
        'obj-rest':
          '0 2px 4px rgba(0, 0, 0, 0.32), 0 12px 22px -6px rgba(0, 0, 0, 0.42)',
        'obj-lift':
          '0 8px 14px rgba(0, 0, 0, 0.32), 0 26px 40px -10px rgba(0, 0, 0, 0.5)',
        pin:
          '0 1px 2px rgba(0, 0, 0, 0.35), 2px 4px 6px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
