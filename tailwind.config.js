const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: v('base'),
        surface: v('surface'),
        ink: v('ink'),
        onink: v('onink'),
        muted: v('muted'),
        lavender: v('lavender'),
        blush: v('blush'),
        mint: v('mint'),
        sky: v('sky'),
        accent: v('accent'),
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', '"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -14px rgb(var(--ink) / 0.18)',
        lift: '0 22px 50px -18px rgb(var(--ink) / 0.28)',
      },
    },
  },
  plugins: [],
};
