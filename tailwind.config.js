/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#ec745c',
        'accent-hover': '#dd654d',
        'surface-dark': '#1f2229',
        'surface-dark-2': '#262a33',
        'surface-light': '#f6f5f2',
        'surface-card': '#fdfcfb',
        'surface-muted': '#efeeea',
        ink: '#23262e',
        'ink-muted': '#585c65',
        'stage-bg': '#1f2229',
        'stage-bg-2': '#262a33',
        'stage-ink': '#f3f4f7',
        'stage-ink-muted': '#a4a9b3',
      },
      fontFamily: {
        sans: ['"Figtree"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Fragment Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
