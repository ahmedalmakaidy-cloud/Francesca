/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1272D3',        // italianando cobalt (logo, posts, portrait ring)
        'primary-dark': '#0A4E9B',
        'primary-light': '#CFE3F8',
        accent: '#F6D33C',         // limone 🍋 from her bio
        'accent-dark': '#D9AF0B',
        leaf: '#3F7A3A',           // lemon leaf, used sparingly
        background: '#F7F4EC',     // carta
        surface: '#FFFDF7',
        ink: '#0F1B33',            // inchiostro blu-notte
        muted: '#5B6478',
        divider: '#E4DFD2',
        deep: '#071630',           // mare di notte
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      borderRadius: { '2.5xl': '1.25rem', '4xl': '2rem', '5xl': '2.5rem' },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 55s linear infinite',
        'spin-slow': 'spin 40s linear infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
