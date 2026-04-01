/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        ink:    '#0a1628',
        ink2:   '#162236',
        gold:   '#c9a84c',
        gold2:  '#e8c97e',
        gold3:  '#b8923a',
        cream:  '#f0ebe0',
        sage:   '#5a8a6a',
        coral:  '#d96b4a',
        lavender: '#7b68b0',
      },
    },
  },
  plugins: [],
}
